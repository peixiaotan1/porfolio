//B-Tree Implementation
//Xiaopei Tan
//4/06/2026
//cs494 lab 3: A realistic B-Tree Lab

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "b_tree.h"

//reference from writeup
typedef struct tnode {
    unsigned char bytes[JDISK_SECTOR_SIZE+256]; /* This holds the sector for reading and writing.  
                                                   It has extra room because your internal representation  
                                                   will hold an extra key. */
    unsigned char nkeys;                      /* Number of keys in the node */
    unsigned char flush;                      /* Should I flush this to disk at the end of b_tree_insert()? */
    unsigned char internal;                   /* Internal or external node */
    unsigned int lba;                         /* LBA when the node is flushed */
    unsigned char **keys;                     /* Pointers to the keys.  Size = MAXKEY+1 */
    unsigned int *lbas;                       /* Pointer to the array of LBA's.  Size = MAXKEY+2 */
    struct tnode *parent;                     /* Pointer to my parent -- useful for splitting */
    int parent_index;                         /* My index in my parent */
    struct tnode *ptr;                        /* Free list link */
  } Tree_Node;

typedef struct {
    int key_size;
    unsigned int root_lba;
    unsigned long first_free_block;

    void *disk;
    unsigned long size;
    unsigned long num_lbas;
    int keys_per_block;
    int lbas_per_block;
    Tree_Node *free_list;

    int flush;
} B_Tree;

//allocate a new node and point keys[i] to 
// bytes+2+i*keysize, since first 2 bytes are for internal and nkeys
static Tree_Node *alloc_node(B_Tree *bt)
{
    Tree_Node *tn;
    int i;

    if (bt->free_list != NULL) {
        tn = bt->free_list;
        bt->free_list = tn->ptr;
        tn->flush = 0;
        tn->parent = NULL;
        tn->parent_index = -1;
        return tn;
    }

    tn = (Tree_Node *)malloc(sizeof(Tree_Node));
    tn->keys = (unsigned char **)malloc(sizeof(unsigned char *) * (bt->keys_per_block + 1));
    tn->lbas = (unsigned int *)malloc(sizeof(unsigned int) * (bt->keys_per_block + 2));

    for (i = 0; i <= bt->keys_per_block; i++) {
        tn->keys[i] = tn->bytes + 2 + i * bt->key_size;
    }

    tn->flush = 0;
    tn->parent = NULL;
    tn->parent_index = -1;
    tn->ptr = NULL;
    return tn;
}

// return the node to head of free list, not free the entire block
// retain for reuse for next alloc_node
static void free_node(B_Tree *bt, Tree_Node *tn)
{
    tn->ptr = bt->free_list;
    bt->free_list = tn;
}

// copy lba table at the end of to tn->lbas[]
// ab extra slot can be used in momery
// but here only keys_per_block + 1 are copied
static Tree_Node *read_node(B_Tree *bt, unsigned int lba)
{
    Tree_Node *tn;
    int lba_off;

    tn = alloc_node(bt);
    jdisk_read(bt->disk, lba, tn->bytes);
    tn->internal = tn->bytes[0];
    tn->nkeys = tn->bytes[1];
    tn->lba = lba;
    tn->flush = 0;

    lba_off = JDISK_SECTOR_SIZE - (bt->keys_per_block + 1) * 4;
    memcpy(tn->lbas, tn->bytes + lba_off, (bt->keys_per_block + 1) * sizeof(unsigned int));

    return tn;
}

// write the values of internal and nkeys back to bytes[0]and [1],
// copy lbas back to the end of sector, then write the entire block to disk
static void write_node(B_Tree *bt, Tree_Node *tn)
{
    int lba_off;

    tn->bytes[0] = tn->internal;
    tn->bytes[1] = tn->nkeys;

    lba_off = JDISK_SECTOR_SIZE - (bt->keys_per_block + 1) * 4;
    memcpy(tn->bytes + lba_off, tn->lbas, (bt->keys_per_block + 1) * sizeof(unsigned int));

    jdisk_write(bt->disk, tn->lba, tn->bytes);
}

//write sector 0, first memset then entire sector to 0,
// then memcpy the 3 values to 0,4,8
static void write_sector0(B_Tree *bt)
{
    unsigned char buf[JDISK_SECTOR_SIZE];

    memset(buf, 0, JDISK_SECTOR_SIZE);
    memcpy(buf, &bt->key_size, sizeof(int));
    memcpy(buf + 4, &bt->root_lba, sizeof(unsigned int));
    memcpy(buf + 8, &bt->first_free_block, sizeof(unsigned long));

    jdisk_write(bt->disk, 0, buf);
}

static void flush_free_path(B_Tree *bt, Tree_Node *node)
{
    Tree_Node *p;

    while (node != NULL) {
        p = node->parent;
        if (node->flush) write_node(bt, node);
        free_node(bt, node);
        node = p;
    }
}


static void split_node(B_Tree *bt, Tree_Node *node)
{
    int mid, right_nkeys, i, pi;
    Tree_Node *right, *new_root, *par;
    unsigned char promoted[256];

    //mid raise to father node, right_nkeys raise to right node
    mid = node->nkeys / 2;
    right_nkeys = node->nkeys - mid - 1;

    if (bt->first_free_block >= bt->num_lbas) return;

    // allocate new lba 
    right = alloc_node(bt);
    memset(right->bytes, 0, JDISK_SECTOR_SIZE);
    right->internal = node->internal;
    right->lba = bt->first_free_block++;
    bt->flush = 1;
    right->flush = 1;
    right->nkeys = right_nkeys;

    for (i = 0; i < right_nkeys; i++)
        memcpy(right->keys[i], node->keys[mid + 1 + i], bt->key_size);
    for (i = 0; i <= right_nkeys; i++)
        right->lbas[i] = node->lbas[mid + 1 + i];

    memcpy(promoted, node->keys[mid], bt->key_size);

    node->nkeys = mid;
    node->flush = 1;

    //root split, allocate new sector as new root
    // internal=1, one for sperate key, two child lba
    if (node->parent == NULL) {
        if (bt->first_free_block >= bt->num_lbas) {
            write_node(bt, right);
            free_node(bt, right);
            return;
        }

        new_root = alloc_node(bt);
        memset(new_root->bytes, 0, JDISK_SECTOR_SIZE);
        new_root->internal = 1;
        new_root->lba = bt->first_free_block++;
        new_root->flush = 1; // need to write sector 0
        new_root->nkeys = 1;
        memcpy(new_root->keys[0], promoted, bt->key_size);
        new_root->lbas[0] = node->lba;
        new_root->lbas[1] = right->lba;
        new_root->parent = NULL;
        new_root->parent_index = -1;

        node->parent = new_root;
        node->parent_index = 0;

        bt->root_lba = new_root->lba;

        write_node(bt, right);
        free_node(bt, right);
    } else {
        //non root split, raise promoted key to parent node pi
    // if parent is also full then do recursion
        par = node->parent;
        pi = node->parent_index;
        //Shift keys and child pointers backward.
        for (i = par->nkeys; i > pi; i--) {
            memcpy(par->keys[i], par->keys[i - 1], bt->key_size);
            par->lbas[i + 1] = par->lbas[i];
        }
        //insert promoted key and child pointer
        memcpy(par->keys[pi], promoted, bt->key_size);
        par->lbas[pi + 1] = right->lba;
        par->nkeys++;
        par->flush = 1;

        write_node(bt, right);
        free_node(bt, right);

        if (par->nkeys > bt->keys_per_block) {
            split_node(bt, par);
        }
    }
}

void *b_tree_create(char *filename, long size, int key_size)
{
    B_Tree *bt;
    Tree_Node *root;
    void *disk;

    disk = jdisk_create(filename, size);
    if (disk == NULL) return NULL;

    bt = (B_Tree *)malloc(sizeof(B_Tree));
    bt->key_size = key_size;
    bt->disk = disk;
    bt->size = size;
    bt->num_lbas = size / JDISK_SECTOR_SIZE;
    bt->keys_per_block = (JDISK_SECTOR_SIZE - 6) / (key_size + 4); 
    bt->lbas_per_block = bt->keys_per_block + 1;
    bt->free_list = NULL;
    bt->flush = 0;
    bt->root_lba = 1; //root
    bt->first_free_block = 2; //0 and 1 are reserved for root and sector 0

    root = alloc_node(bt);
    memset(root->bytes, 0, JDISK_SECTOR_SIZE);
    root->internal = 0;
    root->nkeys = 0;
    root->lba = 1;
    root->flush = 1;
    memset(root->lbas, 0, (bt->keys_per_block + 2) * sizeof(unsigned int));
    write_node(bt, root);
    free_node(bt, root);

    write_sector0(bt);

    return (void *)bt;
}

//opens the given btree file
void *b_tree_attach(char *filename)
{
    B_Tree *bt;
    void *disk;
    unsigned char buf[JDISK_SECTOR_SIZE];

    disk = jdisk_attach(filename);
    if (disk == NULL) return NULL;

    bt = (B_Tree *)malloc(sizeof(B_Tree));
    bt->disk = disk;
    bt->size = jdisk_size(disk);
    bt->num_lbas = bt->size / JDISK_SECTOR_SIZE;
    bt->free_list = NULL;
    bt->flush = 0;

    jdisk_read(disk, 0, buf);
    memcpy(&bt->key_size, buf, sizeof(int));
    memcpy(&bt->root_lba, buf + 4, sizeof(unsigned int));
    memcpy(&bt->first_free_block, buf + 8, sizeof(unsigned long));

    bt->keys_per_block = (JDISK_SECTOR_SIZE - 6) / (bt->key_size + 4);
    bt->lbas_per_block = bt->keys_per_block + 1;

    return (void *)bt;
}

// This finds the given key, and returns the LBA of the val. If the key is not in the tree, this returns 0.
unsigned int b_tree_find(void *b_tree, void *key)
{
    B_Tree *bt;
    Tree_Node *node, *child, *pred, *next;
    int i, cmp;
    unsigned int val_lba;

    bt = (B_Tree *)b_tree;
    node = read_node(bt, bt->root_lba);
    node->parent = NULL;
    node->parent_index = -1;

    while (node->internal) {
        for (i = 0; i < node->nkeys; i++) {
            cmp = memcmp(key, node->keys[i], bt->key_size);
            // value is at the right most child of left subtree
            if (cmp == 0) {
                pred = read_node(bt, node->lbas[i]);
                while (pred->internal) {
                    next = read_node(bt, pred->lbas[pred->nkeys]);
                    free_node(bt, pred);
                    pred = next;
                }
                val_lba = pred->lbas[pred->nkeys];
                free_node(bt, pred);
                flush_free_path(bt, node);
                return val_lba;
            }
            // at this point i is the index of the subtree to traveresed 
            if (cmp < 0) break;
        }
        //i maybe nkeys(all key are less than target, go the right most child)
        child = read_node(bt, node->lbas[i]);
        child->parent = node; //keep going down the tree
        child->parent_index = i;
        node = child;
    }

    for (i = 0; i < node->nkeys; i++) {
        cmp = memcmp(key, node->keys[i], bt->key_size);
        if (cmp == 0) {
            val_lba = node->lbas[i];
            flush_free_path(bt, node);
            return val_lba;
        }
        if (cmp < 0) break;
    }

    flush_free_path(bt, node);
    return 0;
}


unsigned int b_tree_insert(void *b_tree, void *key, void *record)
{
    B_Tree *bt;
    Tree_Node *node, *child, *pred, *next;
    int i, cmp, pos;
    unsigned int val_lba;

    bt = (B_Tree *)b_tree;
    bt->flush = 0;

    node = read_node(bt, bt->root_lba);
    node->parent = NULL;
    node->parent_index = -1;

    while (node->internal) {
        for (i = 0; i < node->nkeys; i++) {
            cmp = memcmp(key, node->keys[i], bt->key_size);
            if (cmp == 0) {
                pred = read_node(bt, node->lbas[i]);
                while (pred->internal) {
                    next = read_node(bt, pred->lbas[pred->nkeys]);
                    free_node(bt, pred);
                    pred = next;
                }
                val_lba = pred->lbas[pred->nkeys];
                jdisk_write(bt->disk, val_lba, record);
                free_node(bt, pred);
                flush_free_path(bt, node);
                return val_lba;
            }
            if (cmp < 0) break;
        }
        child = read_node(bt, node->lbas[i]);
        child->parent = node;
        child->parent_index = i;
        node = child;
    }

    pos = node->nkeys;
    for (i = 0; i < node->nkeys; i++) {
        cmp = memcmp(key, node->keys[i], bt->key_size);
        if (cmp == 0) {
            jdisk_write(bt->disk, node->lbas[i], record);
            val_lba = node->lbas[i];
            flush_free_path(bt, node);
            return val_lba;
        }
        if (cmp < 0) { pos = i; break; }
    }

    if (bt->first_free_block >= bt->num_lbas) {
        flush_free_path(bt, node);
        return 0;
    }

    val_lba = bt->first_free_block++;
    bt->flush = 1;
    jdisk_write(bt->disk, val_lba, record);

    // save the right most child, and align the keys and lbas
    node->lbas[node->nkeys + 1] = node->lbas[node->nkeys];
    for (i = node->nkeys; i > pos; i--) {
        memcpy(node->keys[i], node->keys[i - 1], bt->key_size);
        node->lbas[i] = node->lbas[i - 1];
    }
    memcpy(node->keys[pos], key, bt->key_size);
    node->lbas[pos] = val_lba;
    node->nkeys++;
    node->flush = 1;

    if (node->nkeys > bt->keys_per_block) {
        split_node(bt, node);
    }

    flush_free_path(bt, node);

    if (bt->flush) {
        write_sector0(bt);
        bt->flush = 0;
    }

    return val_lba;
}

void *b_tree_disk(void *b_tree)
{
    return ((B_Tree *)b_tree)->disk;
}

int b_tree_key_size(void *b_tree)
{
    return ((B_Tree *)b_tree)->key_size;
}

// print using preorder DFS traversal
void b_tree_print_tree(void *b_tree)
{
    B_Tree *bt = (B_Tree *)b_tree;
    Tree_Node *node;
    int i, nk;
    char kstr[260];
    unsigned int *stack = (unsigned int *)malloc(sizeof(unsigned int) * bt->num_lbas);
    int top = 0;

    stack[top++] = bt->root_lba;

    while (top > 0) {
        //put child node onto stack from the right to left so that when poping
        // from stack, the left child node is processed first
        node = read_node(bt, stack[--top]);

        printf("LBA 0x%08x.  Internal: %d\n", node->lba, node->internal);
        for (i = 0; i <= node->nkeys; i++) {
            if (i < node->nkeys) {
                memcpy(kstr, node->keys[i], bt->key_size);
                kstr[bt->key_size] = '\0';
                printf("  Entry %d: Key: %-33s LBA: 0x%08x\n", i, kstr, node->lbas[i]);
            } else {
                printf("  Entry %d:                                       LBA: 0x%08x\n",
                       i, node->lbas[i]);
            }
        }
        printf("\n");

        if (node->internal) {
            nk = node->nkeys;
            for (i = nk; i >= 0; i--) stack[top++] = node->lbas[i];
        }
        free_node(bt, node);
    }

    free(stack);
}

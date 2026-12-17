import SourceListing from "@/components/SourceListing";

const title = "Disk-Based B-Tree";
export const metadata = { title: `${title} | Xiaopei Tan` };

export default function BTreeSource() {
  return (
    <SourceListing
      title={title}
      directory="btree"
      files={["b_tree.c", "b_tree.h", "jdisk.c", "jdisk.h"]}
    >
      <p>
        I wrote the B-tree on top of Jdisk, the disk simulator Dr. Plank
        provided for the assignment. Each node fits in one 1 KB sector.
      </p>
    </SourceListing>
  );
}

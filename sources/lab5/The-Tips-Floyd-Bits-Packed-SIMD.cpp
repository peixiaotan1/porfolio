// lab 5: SIMD
// Xiaopei Tan
// 5/06/2026
// Floyd-Warshall transitive closure with bit packing and SSE2 OR.

#include "The-Tips.h"
#include <emmintrin.h>
#include <stdint.h>
#include <string.h>

//right shift 2^3 (since 8 bits) and 1 to get the bit
static int get_bit(const uint8_t *matrix, int row_bytes, int row, int col)
{
  const uint8_t *r = matrix + row * row_bytes;
  return (r[col >> 3] >> (col & 7)) & 1;
}


static void set_bit(uint8_t *matrix, int row_bytes, int row, int col)
{
  uint8_t *r = matrix + row * row_bytes;
  r[col >> 3] |= (uint8_t) (1u << (col & 7));
}

static void print_bit_matrix(const uint8_t *matrix, int row_bytes, int n)
{
  int i, j;

  printf("    ");
  for (j = 0; j < n; j++) printf("%d", j % 10);
  printf("\n");

  printf("   ");
  for (j = 0; j <= n; j++) printf("-");
  printf("\n");

  for (i = 0; i < n; i++) {
    printf("%d | ", i);
    for (j = 0; j < n; j++) printf("%d", get_bit(matrix, row_bytes, i, j));
    printf("\n");
  }
}

double TheTips::solve(vector <string> clues, vector <int> probability, int print)
{
  int n, i, j, k, b;
  int blocks, row_bytes;
  uint8_t *bytes;
  __m128i *matrix;
  double answer;

  //block align to 128 bit
  n = clues.size();
  blocks = (n + 127) / 128;
  row_bytes = blocks * 16;

  if (posix_memalign((void **) &matrix, 16, (size_t) n * row_bytes) != 0) {
    perror("posix_memalign");
    exit(1);
  }
  bytes = (uint8_t *) matrix;
  memset(bytes, 0, (size_t) n * row_bytes);

  //init bit matrix
  for (i = 0; i < n; i++) {
    set_bit(bytes, row_bytes, i, i);
    for (j = 0; j < n; j++) {
      if (clues[i][j] == 'Y') set_bit(bytes, row_bytes, i, j);
    }
  }

 /* if (print) {
    printf("The Adjacency Matrix:\n\n");
    print_bit_matrix(bytes, row_bytes, n);
    printf("\nProbabilities:\n\n");
    for (i = 0; i < n; i++) printf("%4d", probability[i]);
    printf("\n\n");
  }*/

  for (k = 0; k < n; k++) {
    __m128i *row_k = matrix + k * blocks;

    for (i = 0; i < n; i++) {
      if (get_bit(bytes, row_bytes, i, k)) {
        __m128i *row_i = matrix + i * blocks;

        for (b = 0; b < blocks; b++) {
          row_i[b] = _mm_or_si128(row_i[b], row_k[b]);
        }
      }
    }
  }

  /*if (print) {
    printf("The Floyd-Warshall Matrix:\n\n");
    print_bit_matrix(bytes, row_bytes, n);
    printf("\n\nThe Expected Values\n\n");
  }*/

  answer = 0;
  for (j = 0; j < n; j++) {
    double fail = 1.0;
    double p;

    for (i = 0; i < n; i++) {
      if (get_bit(bytes, row_bytes, i, j)) {
        fail *= (100.0 - (double) probability[i]) / 100.0;
      }
    }

    p = 1.0 - fail;
    if (print) printf("I: %d    Prob: %.5lf\n", j, p);
    answer += p;
  }

  if (print) printf("\n");
  free(matrix);

  return answer;
}

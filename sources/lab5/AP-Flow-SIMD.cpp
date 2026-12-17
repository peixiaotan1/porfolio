// lab 5: SIMD
// Xiaopei Tan
// 5/06/2026
// Floyd-Warshall all-pairs bottleneck flow with SSE2 min/max.

#include "AP-Flow.h"
#include <emmintrin.h>
#include <string.h>

void APFlow::CalcFlow()
{
  int i, j, k;

  if (N % 16 != 0) {
    fprintf(stderr, "For SIMD, N must be a multiple of 16\n");
    exit(1);
  }

  memcpy(Flow, Adj, (size_t) N * N * sizeof(uint8_t));

  for (k = 0; k < N; k++) {
    uint8_t *row_k = Flow + k * N;

    for (i = 0; i < N; i++) {
      uint8_t *row_i = Flow + i * N;
      __m128i ik = _mm_set1_epi8((char) row_i[k]);

      for (j = 0; j < N; j += 16) {
        __m128i ij = _mm_loadu_si128((__m128i *) (row_i + j));
        __m128i kj = _mm_loadu_si128((__m128i *) (row_k + j));
        __m128i through_k = _mm_min_epu8(ik, kj);
        __m128i best = _mm_max_epu8(ij, through_k);

        _mm_storeu_si128((__m128i *) (row_i + j), best);
      }
    }
  }
}

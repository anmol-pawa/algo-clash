## Nudge
Suppose someone hands you two halves of the array that are already sorted. How quickly can you produce the whole array in order?

## Approach
Merge sort: sort the left half recursively, sort the right half recursively, then merge the two sorted halves by repeatedly taking the smaller front element into a buffer. A range with zero or one element is the base case.

## Key insight
Every level of the recursion merges `n` elements in total and there are about `log2 n` levels, so the cost is `O(n log n)` no matter how the input is ordered. That guarantee is why merge sort beats a naive quicksort here: a first-element pivot on sorted input is `O(n^2)`. Allocate one buffer once and reuse it in every merge.

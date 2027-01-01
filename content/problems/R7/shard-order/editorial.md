## Signals
"Sort it yourself" plus "O(n log n) on every input, including sorted, reversed or all-equal" is a request for a comparison sort with a worst-case guarantee: merge sort, heapsort, or a carefully pivoted quicksort. Merge sort is the canonical divide-and-conquer example: split in half, solve each half, combine.

## Brute force
Insertion sort or selection sort: O(n^2), about 2 * 10^10 element moves on 200000 reversed values. A textbook quicksort that always takes the first (or last) element as the pivot is O(n log n) on random data but O(n^2) on sorted or reversed input, and its recursion goes n levels deep, which can overflow the call stack.

## Key insight
If both halves are sorted, the smallest remaining element of the whole range is the smaller of the two fronts. So two sorted runs of total length `m` merge in O(m) with two indices. Recursion makes the halves sorted: by induction on the range length, a range of length 0 or 1 is sorted, and if the calls on both halves are correct, the merge is correct.

## Optimal
`mergeSort(a, buffer, lo, hi)` on the half-open range `[lo, hi)`:
1. If `hi - lo <= 1`, return.
2. `mid = lo + (hi - lo) / 2`; sort `[lo, mid)` and `[mid, hi)` recursively.
3. Merge the halves into `buffer[lo, hi)`, taking the left element on ties, then copy the range back.

The recurrence is `T(n) = 2T(n/2) + O(n)`. By the Master theorem (case 2, `a = b = 2`, `f(n) = n`) or by the recursion tree (each of the `log2 n` levels does `n` work), that is O(n log n) time on every input. Space is O(n) for the buffer plus O(log n) for the recursion stack.

## C++ walkthrough
Half-open ranges make the split clean: `[lo, mid)` and `[mid, hi)` never overlap and never lose an element, and `hi - lo` is the length. `lo + (hi - lo) / 2` is the overflow-safe midpoint habit. The buffer is allocated once in `shardOrder` and passed by reference; allocating a fresh vector in every call is correct but slow. `(a[j] < a[i]) ? a[j++] : a[i++]` takes the right element only when it is strictly smaller, which keeps equal values in their original order (stable). After the main loop exactly one half can have leftovers, and both tail loops are needed.

## Common bugs
Forgetting one of the two leftover loops. A base case of `hi - lo <= 2` (a two-element range is not sorted yet). Inclusive and half-open bounds mixed up (`mergeSort(lo, mid)` then `mergeSort(mid + 1, hi)` with a half-open `mid`), which skips or repeats an element. Allocating vectors inside the recursion. Quicksort with a fixed first-element pivot, or a two-way partition that is quadratic on all-equal input.

## Follow-ups
Quicksort with a random pivot and a three-way partition: expected O(n log n), O(log n) stack if you recurse into the smaller side first. Heapsort: O(n log n) worst case in O(1) extra space, but not stable. Bottom-up merge sort without recursion (merge runs of width 1, 2, 4, ...). Counting sort when the value range is small. Which one does `std::sort` use (introsort: quicksort that falls back to heapsort) and why is `std::stable_sort` a merge sort?

## Similar problems
Sort an Array (LeetCode 912) is this problem. Sort List (LeetCode 148, Chain Sort in R5) is merge sort on a linked list. Merge Sorted Array (LeetCode 88) is the merge step alone. Count of inversions and Reverse Pairs (LeetCode 493) hide a counting step inside this merge.

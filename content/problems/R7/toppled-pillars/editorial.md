## Signals
"Count pairs `i < j` with `a[i] > a[j]`" is the inversion count: how far an array is from sorted. With `n` up to `2 * 10^5`, any approach that looks at pairs one by one is too slow; you need to count many pairs at once. Sorting is the operation that "removes" inversions, so a sorting algorithm that sees pairs in bulk is the natural host. The constraint that the answer may exceed `2^31 - 1` is a hint to use `long long`.

## Brute force
Two nested loops over all pairs: O(n^2), about 2 * 10^10 comparisons for `n = 2 * 10^5`. Insertion sort with a shift counter is the same cost in disguise: each shift fixes exactly one inversion, so it does as many steps as the answer, up to `n(n-1)/2` on decreasing input.

## Key insight
Split at `mid`. Every inversion is left-left, right-right or cross (one end in each half). Recursion counts the first two kinds and, if each call also sorts its range, hands back two sorted halves. Sorting a half does not change which cross pairs are inversions, because a cross pair only depends on the two values, not on their positions within each half. With both halves sorted, a merge counts all cross pairs in linear time: when `a[j]` from the right is placed before the left front `a[i]`, it is smaller than all of `a[i..mid-1]`, which contributes `mid - i` pairs at once.

## Optimal
Merge sort that returns a count:
1. If the range has at most one element, return 0.
2. Recurse on `[lo, mid)` and `[mid, hi)` and add their counts.
3. Merge with indices `i` (left) and `j` (right). If `a[i] <= a[j]`, take `a[i]`. Otherwise take `a[j]` and add `mid - i`.
4. Copy the merged run back and return the total.

The recurrence is `T(n) = 2T(n/2) + O(n)`, so by the Master theorem the time is O(n log n). The merge buffer takes O(n) space, plus O(log n) for the recursion stack.

## C++ walkthrough
Allocate one buffer of size `n` up front and reuse it in every merge instead of creating vectors in each call. Use half-open ranges `[lo, hi)` and `mid = lo + (hi - lo) / 2`, so the base case is simply `hi - lo <= 1`. The comparison `a[i] <= a[j]` is the tie rule: equal heights leave from the left first and are never counted. The count is `long long` in every frame, because a strictly decreasing array of `2 * 10^5` pillars has 19,999,900,000 pairs. A Fenwick tree over compressed values (count how many earlier values are greater) is a valid O(n log n) alternative, but it needs coordinate compression first; the merge sort version needs nothing extra.

## Common bugs
Adding 1 instead of `mid - i` when a right element wins. Using `<` instead of `<=`, which counts equal heights as pairs. Keeping the count in `int`. Counting during the merge but forgetting to copy the merged run back, so the parent merges unsorted halves. Allocating a new vector in every call, which works but is slow. Recursing on `[lo, mid]` and `[mid, hi]` with inclusive ends and double-counting the middle.

## Follow-ups
Count pairs with `a[i] > 2 * a[j]` (the counting pass and the merge pass must be separate). For each element, report how many smaller elements lie to its right (carry original indices through the merge). Count inversions in a stream with a Fenwick tree. Kendall tau distance between two rankings is the inversion count after relabelling.

## Similar problems
Global and Local Inversions (LeetCode 775) asks about this same count. Count of Smaller Numbers After Self (LeetCode 315) and Reverse Pairs (LeetCode 493) extend the merge-sort counting idea. Shard Order (R7) is the merge sort this problem builds on.

## Signals
"Count pairs `i < j` with `a[i] > k * a[j]`" is an inversion count with a stretched comparison. The size (`n` up to `2 * 10^5`) rules out checking pairs one by one, so you need to count many pairs at once. Divide and conquer fits because every pair is either inside the left half, inside the right half, or crosses the middle, and the crossing pairs only depend on the two values, not on their exact positions. The ranges (`|a[i]|` up to `2^31`, `k` up to `10^9`) say that the product needs 64 bits.

## Brute force
Two nested loops over all pairs: O(n^2), about `2 * 10^10` checks for `n = 2 * 10^5`, far over the limit. A balanced search tree or Fenwick tree over compressed values also works (for each `j` from the left, count earlier values greater than `k * a[j]`), but it needs coordinate compression of both `a[i]` and `k * a[j]` and is harder to write correctly under interview time.

## Key insight
Sort each half recursively and count its internal pairs on the way back up. With both halves sorted ascending and `k >= 1`, `k * a[j]` is also ascending in the right half. For a fixed left value `a[i]`, the right elements with `k * a[j] < a[i]` form a prefix `[mid, j)`. As `a[i]` grows, that prefix can only grow, so one pointer `j` sweeps the right half once for the whole left half: the crossing count costs O(hi - lo). The merge that follows is an ordinary merge by value. Unlike Toppled Pillars, the count cannot be taken inside the merge, because the merge must compare `a[i]` with `a[j]`, while the count compares `a[i]` with `k * a[j]`.

## Optimal
Merge sort with a separate counting pass:
1. If the range has at most one element, return 0.
2. Recurse on `[lo, mid)` and `[mid, hi)` and add their counts.
3. Set `j = mid`. For each `i` in `[lo, mid)`, advance `j` while `j < hi` and `a[i] > k * a[j]`, then add `j - mid`.
4. Merge the two sorted halves by value into a buffer and copy the run back.

Each level of the recursion does O(n) work in the counting pass and O(n) in the merge, and there are about `log2 n` levels: `T(n) = 2T(n/2) + O(n)`, which is O(n log n) by the Master theorem. The buffer takes O(n) space, plus O(log n) for the recursion stack.

## C++ walkthrough
Store `k` in a `long long` member so `k_ * a[j]` is evaluated in 64 bits; the largest magnitude is `10^9 * 2^31`, about `2.1 * 10^18`, below `9.2 * 10^18`. Allocate the merge buffer once and reuse it. Half-open ranges `[lo, hi)` with `mid = lo + (hi - lo) / 2` keep the base case to `hi - lo <= 1`. The total and every partial count are `long long`: a strictly decreasing array with `k = 1` has `n(n-1)/2`, about `2 * 10^10`, pairs. The counting loop's `j` is declared outside the `for` so it keeps its position from one `i` to the next; that is what makes the pass linear.

## Common bugs
Counting inside the merge (copied from the inversion count), which merges by the wrong comparison and leaves the halves unsorted when `k > 1`. Writing `k * a[j]` with both factors `int`, which overflows. Replacing the product by `a[i] / k > a[j]`: integer division rounds toward zero, so `5 / 2 > 2` is false although `5 > 4`. Resetting `j` to `mid` for every `i`, which makes each level quadratic. Forgetting to copy the merged run back, so the parent counts on unsorted halves.

## Follow-ups
Count pairs with `a[i] > k * a[j] + c` (the same sweep works for any condition that is monotone in both values). What if `k` may be zero or negative? (A negative `k` reverses the order of `k * a[j]`; sweep the right half from the other end.) Report the count for every `i`, not the total (carry original indices through the merge, as in Shadow Census). Answer the question for a stream of arrivals with a Fenwick tree over compressed values.

## Similar problems
Reverse Pairs (LeetCode 493) is the case `k = 2`. Count of Range Sum (LeetCode 327) uses the same separate counting sweep on prefix sums. Toppled Pillars (R7) is the case `k = 1`, where counting inside the merge is safe. Shadow Census (R7) keeps per-element counts.

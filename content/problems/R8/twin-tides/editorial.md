## Signals
"The median of two sorted lists", asked again and again for different prefixes. Merging is the obvious move and costs O(i + j) per question; with `10^5` questions on prefixes of `10^5` readings that is about `10^10` steps. Two sorted inputs and a request for one order statistic is the signal for **binary search on a cut**: the cut in one list fixes the cut in the other.

## Brute force
For each query, merge the two prefixes (or merge only up to the middle) and read off the middle one or two values: O(i + j) time per query, O(1) extra space if you merge with two pointers. Copying and sorting is O((i + j) log(i + j)) per query. Both are correct and both are far too slow on the perf tests.

## Key insight
The left half of the pooled readings has `leftSize = (s + 1) / 2` values, where `s = i + j`. If `x` of them come from the east prefix, exactly `y = leftSize - x` come from the west prefix. The split is the true sorted split exactly when nothing on the left is bigger than anything on the right. Each prefix is already sorted, so only two cross checks are needed: `east[x-1] <= west[y]` and `west[y-1] <= east[x]`. If the first fails, `x` is too big; if the second fails, `x` is too small. Both failures move monotonically with `x`, so binary search finds the one good `x`. Searching over the shorter prefix keeps `y` between `0` and the longer prefix's length.

## Optimal
For each query `[i, j]`, swap the roles so the first prefix is the shorter (`m <= n`), then:
1. `leftSize = (m + n + 1) / 2`, `lo = 0`, `hi = m`.
2. While `lo <= hi`: `x = lo + (hi - lo) / 2`, `y = leftSize - x`. Read `aLeft, aRight, bLeft, bRight` next to the two cuts, using `INT_MIN` / `INT_MAX` for a missing neighbour.
3. If `aLeft > bRight`, set `hi = x - 1`; else if `bLeft > aRight`, set `lo = x + 1`; else the cut is right: return `max(aLeft, bLeft)` for an odd total, or the average of that and `min(aRight, bRight)` for an even total.

Each query takes O(log min(m, n)) steps. Reading the input is O(m + n + q), so the whole run is O(m + n + q log min(m, n)) time and O(1) extra space beyond the answer vector.

## C++ walkthrough
`prefixMedian` takes the arrays by `const` reference plus the prefix lengths, so nothing is copied per query, and recurses once with the arguments swapped when the first prefix is longer. `numeric_limits<int>::min()` and `max()` stand in for missing neighbours; they never reach the arithmetic because a correct cut always has at least one real value on each side of the median (`leftSize >= 1`, and for an even total the right half is non-empty). The average is computed as `(static_cast<double>(leftMax) + rightMin) / 2.0`: converting before adding avoids `int` overflow in general and, more importantly here, avoids integer division, which would turn `3.5` into `3`. Halves of integers are exact in `double`, so the printed answers are exact. The final `return 0.0` is unreachable and only satisfies the compiler.

## Common bugs
Dividing in `int`, which loses the `.5`. Using `0` (or any in-range value) as the "no neighbour" sentinel, which breaks on negative readings. Binary searching over the longer prefix, which makes `y` negative and reads out of bounds. Returning the left maximum for an even total. Choosing `leftSize = s / 2` but then treating the left maximum as the odd median (the extra value must live in the half you read). Merging per query, which is correct but times out.

## Follow-ups
The classic single-query version (one pair of whole arrays) is the same function with `i = m`, `j = n`. Generalise to the `k`-th smallest of two sorted arrays: drop `k/2` values from one array per step, O(log k). For `K` sorted arrays, binary search on the value and count with `upper_bound` in each array: O(K log m log R). If the logs grow while questions arrive, two heaps (a max-heap for the lower half, a min-heap for the upper half) keep a running median in O(log n) per insert.

## Similar problems
Median of Two Sorted Arrays (LeetCode 4) is the single-query version. Kth Smallest Element in a Sorted Matrix (LeetCode 378, Grid Rank) and Find K-th Smallest Pair Distance (LeetCode 719, Gap Rank) find order statistics by searching values instead of cuts. Find Median from Data Stream (LeetCode 295) is the streaming follow-up.

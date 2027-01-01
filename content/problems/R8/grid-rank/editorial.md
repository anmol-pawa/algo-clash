## Signals
"The `k`-th smallest" in a grid whose rows and columns are each sorted, but whose reading order is not (unlike Chart Grid). You cannot binary search positions because there is no single sorted order of cells. You can, however, count the cells `<= v` in O(n) for any `v`, and that count only grows with `v`. A monotone count over values is the signal for **binary search on the answer**, the same move as Ferry Ledger and Lantern Oil.

## Brute force
Copy all `n * n` levels, sort them and return index `k - 1`: O(n² log n) time and O(n²) extra memory, which the statement rules out. Merging the `n` sorted rows by scanning every row's front for the smallest, `k` times, needs no copy of the levels but costs O(k * n): with `n = 1200` and `k` close to `1.4 * 10^6` that is about `1.7 * 10^9` steps. A min-heap of row fronts brings the merge down to O(k log n) time with O(n) memory, a fine answer when `k` is small.

## Key insight
Let `count(v)` be the number of cells `<= v`. It is non-decreasing in `v`, `count(grid[0][0] - 1) = 0` and `count(grid[n-1][n-1]) = n * n >= k`. The answer is the smallest `v` with `count(v) >= k`. That `v` is a level in the grid: if no cell equalled `v`, `count(v - 1)` would equal `count(v)`, contradicting minimality. `count(v)` takes O(n) with a staircase: in each column, the cells `<= v` form a prefix from the top, and moving one column right can only shorten that prefix (columns are sorted, and so are rows), so one pointer `row` moves only upwards across the whole walk.

## Optimal
1. `lo = grid[0][0]`, `hi = grid[n-1][n-1]` as `long long`.
2. While `lo < hi`: `mid = lo + (hi - lo) / 2`. If `count(mid) >= k`, set `hi = mid`, otherwise `lo = mid + 1`.
3. Return `lo`.

`count` is O(n) because `row` only decreases and `col` only increases. The search runs O(log R) times for the value range `R = grid[n-1][n-1] - grid[0][0] + 1` (at most about 31 steps here), so the total is O(n log R) time and O(1) extra space.

## C++ walkthrough
`hi - lo` can be `2 * 10^9`, which overflows `int`, so the bounds and `mid` are `long long`, and the count is `long long` because it can reach `1.4 * 10^6` (that fits in `int`, but a bigger grid would not). `lo + (hi - lo) / 2` rounds down because `hi - lo >= 0`; the shorter `(lo + hi) / 2` rounds **toward zero** in C++, so with `lo = -3` and `hi = -2` it gives `mid = -2 = hi`, and `hi = mid` loops forever. The staircase is written as a `for` over columns with an inner `while` that only lowers `row`: the total work across all columns is O(n), not O(n²).

## Common bugs
Treating the grid as sorted in reading order and returning `grid[(k-1)/n][(k-1)%n]`: that is Chart Grid's guarantee, not this one. Counting `< mid` instead of `<= mid`, which finds one past the answer. `(lo + hi) / 2` with negative levels, which stalls. `int` bounds with a range wider than `2^31`. Returning `mid` from inside the loop when the count equals `k` exactly: `mid` may not be a level in the grid.

## Follow-ups
With `k` small (say `k <= n`), a min-heap seeded with the first column (or row) answers in O(k log n). Rectangular `m x n` grids work the same way with an O(m + n) count. A multiplication table (`cell = (r+1)(c+1)`) has no stored grid at all, and the value search is the only practical method; `count(v)` becomes `sum of min(v / row, n)`. If levels were real numbers, search until `hi - lo` is below a tolerance instead.

## Similar problems
Kth Smallest Element in a Sorted Matrix (LeetCode 378) is this problem. Kth Smallest Number in Multiplication Table (LeetCode 668) applies the same value search to an implicit grid. Find K-th Smallest Pair Distance (LeetCode 719, Gap Rank later in Bisect Bay) counts pairs with a sliding window inside the same search.

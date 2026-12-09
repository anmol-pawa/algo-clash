## Signals
"Each row is increasing **and** each row starts above where the previous one ended" means the row-major reading order is fully sorted. That is stronger than a grid sorted by rows and by columns, and it allows a single binary search. "Many queries" means each lookup must be logarithmic.

## Brute force
Scan every cell for each query: O(m * n) per query, O(q * m * n) in total. The staircase walk from the top-right corner (move left if the cell is too big, down if too small) is a smarter O(m + n) per query, but on a `1 x 100000` chart that is still about `10^10` steps for `10^5` queries.

## Key insight
Define a virtual array `a[k] = chart[k / n][k % n]` for `k` in `[0, m * n)`, with `n` the number of columns. Moving from `k` to `k + 1` either steps one column right in the same row or wraps from the end of one row to the start of the next. The statement guarantees both steps increase the value, so `a` is strictly increasing. Any binary search on a sorted array now works on the grid, without copying it.

## Optimal
1. For each query `d`: `lo = 0`, `hi = m * n` (half-open).
2. While `lo < hi`: `mid = lo + (hi - lo) / 2`; if `a[mid] < d` set `lo = mid + 1`, else `hi = mid`.
3. If `lo < m * n` and `a[lo] == d`, answer `[lo / n, lo % n]`, otherwise `[-1, -1]`.

Each query is one binary search over `m * n` cells: O(log(m * n)), so O(q log(m * n)) in total. The search itself uses O(1) extra space; the answers take O(q).

## C++ walkthrough
`chart[mid / cols][mid % cols]` reads the virtual array with no copy. `m * n <= 10^5`, so the flat index fits in `int`; with larger grids, use `long long` for `lo`, `hi` and `mid`. The search is the half-open lower-bound template from Tide Span: `hi` starts one past the end, `lo = mid + 1` when the cell is too small, `hi = mid` otherwise, and the result is checked for both "in range" and "equal" before use. `answers.push_back({r, c})` builds a two-element `vector<int>` from an initializer list.

## Common bugs
Dividing the flat index by the row count, which only works on square charts. Starting `hi` at `m * n - 1` with the half-open loop, which can never report the last cell. Two-step search (pick a row, then a column) written with an off-by-one that skips the last column or the last row. Using the staircase walk, which is correct but too slow on long, thin charts. Reading `chart[0].size()` on an empty chart (excluded here by the constraints, but worth guarding in an interview).

## Follow-ups
Do it as two binary searches instead: first the last row whose first value is `<= d`, then that row. Same complexity, more boundaries to get right. If only the rows and the columns are sorted separately (not the reading order), the staircase walk in O(m + n) is the standard answer. Count how many cells are less than `d`: that is just `lo`. Find the `k`-th smallest cell of a chart sorted only by rows and columns: binary search on the value instead (Grid Rank, later in Bisect Bay).

## Similar problems
Search a 2D Matrix (LeetCode 74) is this problem with a single query. Search a 2D Matrix II (LeetCode 240) is the weaker ordering where the staircase walk is the right answer. Kth Smallest Element in a Sorted Matrix (LeetCode 378) binary searches on values instead of positions.

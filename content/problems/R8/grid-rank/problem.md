# Grid Rank

The tide gauges of the bay sit in an `n x n` grid. Reading any row left to right, or any column top to bottom, the levels never go down. Rows are **not** joined end to end: the last level of a row can be higher than the first level of the next row.

Given the `grid` and an integer `k`, return the `k`-th smallest level in the grid, counting from `1` and counting repeated levels separately (so it is the value at index `k - 1` if all `n * n` levels were sorted).

Use `O(1)` extra memory: do not copy the grid.

## Examples

- `grid = [[1,4,9],[3,8,10],[5,11,15]], k = 5` gives `8`: sorted, the levels are `1,3,4,5,8,9,10,11,15`.
- `grid = [[1,4,9],[3,8,10],[5,11,15]], k = 9` gives `15`.
- `grid = [[2,2],[2,3]], k = 3` gives `2` (repeats count separately).
- `grid = [[-7,-2],[-5,0]], k = 2` gives `-5`.
- `grid = [[6]], k = 1` gives `6`.

## Constraints

- `1 <= n <= 1000`; the grid is `n x n`
- every row and every column is non-decreasing
- `-10^9 <= grid[r][c] <= 10^9`
- `1 <= k <= n * n`

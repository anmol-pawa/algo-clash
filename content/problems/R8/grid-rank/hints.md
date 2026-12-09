## Nudge
You cannot tell which cell holds the answer, but given any level `v`, can you count quickly how many cells are `<= v`? What happens to that count as `v` grows?

## Approach
Binary search on the **value** between `grid[0][0]` (the smallest level) and `grid[n-1][n-1]` (the largest). For each `mid`, count the cells `<= mid` with a staircase walk: start at the bottom-left, move up while the cell is too big, and add `row + 1` for each column. If the count is at least `k`, the answer is `<= mid`; otherwise it is above `mid`.

## Key insight
`count(v)` never decreases as `v` grows, so "count(v) >= k" flips from false to true exactly once, and the first `v` where it is true is the answer. That `v` is always a level in the grid: if it were not, `v - 1` would have the same count. Use `long long` for `lo`, `hi` and `mid` (the range can span `2 * 10^9`), and `lo + (hi - lo) / 2` so `mid` rounds down for negative values too.

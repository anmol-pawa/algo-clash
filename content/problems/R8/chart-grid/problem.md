# Chart Grid

The bay's sounding chart is a grid of depths with `m` rows and `n` columns. The surveyors filled it like a page of text: left to right along row `0`, then left to right along row `1`, and so on, and every depth they wrote was **strictly greater** than the one before it. So each row is strictly increasing, and the first depth of a row is greater than the last depth of the row above.

Given the `chart` and a list of `queries`, return an array whose entry `j` is `[row, col]` with `chart[row][col] == queries[j]`, or `[-1,-1]` if that depth is not on the chart.

There are many queries. Answer each one in `O(log(m * n))`.

## Examples

- `chart = [[2,5,8],[11,14,20],[23,30,41]], queries = [14,2,41,9]` gives `[[1,1],[0,0],[2,2],[-1,-1]]`.
- `chart = [[1,3,5,7,9,11]], queries = [7,8]` gives `[[0,3],[-1,-1]]` (a single row).
- `chart = [[4],[6],[9]], queries = [9,4,5]` gives `[[2,0],[0,0],[-1,-1]]` (a single column).
- `chart = [[-5,0],[3,12]], queries = [3]` gives `[[1,0]]`.

## Constraints

- `1 <= m, n` and `m * n <= 100000`; every row has `n` entries
- read row by row, the depths are strictly increasing
- `0 <= queries.size() <= 100000`
- `-10^9 <= chart[r][c], queries[j] <= 10^9`

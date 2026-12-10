# Twin Tides

Two gauges stand at the mouths of the bay. Each one logs its water readings in **non-decreasing** order: `east` from the eastern gauge and `west` from the western one. The harbourmaster keeps asking the same kind of question: "take the first `i` readings of the east log and the first `j` readings of the west log, pooled together; what is their **median**?"

The median of `s` values in sorted order is the middle value when `s` is odd, and the average of the two middle values when `s` is even.

Answer every query `queries[t] = [i, j]` and return the medians in query order.

## Examples

- `east = [1,3,8]`, `west = [2,4,9,10]`, `queries = [[3,4],[3,3],[1,1],[0,2],[2,0]]` gives `[4,3.5,1.5,3,2]`. The first query pools all seven readings `1,2,3,4,8,9,10`, whose middle value is `4`; the second drops the `10`, leaving `3` and `4` in the middle.
- `east = [-4,-1,6]`, `west = [0]`, `queries = [[3,1],[2,1],[1,0]]` gives `[-0.5,-1,-4]`.
- `east = [5,5,5]`, `west = [5,5]`, `queries = [[3,2],[1,1]]` gives `[5,5]`.

## Constraints

- `0 <= east.size(), west.size() <= 100000`
- `-10^6 <= east[k], west[k] <= 10^6`, each log sorted in non-decreasing order
- `1 <= queries.size() <= 100000`
- `0 <= i <= east.size()`, `0 <= j <= west.size()` and `i + j >= 1`
- Aim for O(log(min(i, j))) per query: merging the two prefixes for every question is too slow.

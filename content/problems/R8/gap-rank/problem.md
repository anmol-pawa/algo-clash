# Gap Rank

Survey stakes line the shore of the bay, and `marks[i]` is the position of stake `i` along the shoreline. The surveyors measure the **gap** between every pair of different stakes, `|marks[i] - marks[j]|` for `i < j`, and sort all of those gaps from smallest to largest (equal gaps are listed as many times as they occur).

Return the `k`-th gap in that list, counting from `1`.

## Examples

- `marks = [1,6,3], k = 2` gives `3`: the gaps are `5, 2, 3`, which sort to `2, 3, 5`.
- `marks = [4,4,9], k = 1` gives `0`: two stakes stand at the same spot.
- `marks = [10,2,7,5], k = 4` gives `5`: the sorted gaps are `2, 3, 3, 5, 5, 8`.

## Constraints

- `2 <= marks.size() <= 100000`
- `0 <= marks[i] <= 10^9`
- `1 <= k <= marks.size() * (marks.size() - 1) / 2` (so `k` can be about `5 * 10^9`)

# Tide Span

The harbour master logs the tide gauge every hour and keeps the log sorted from the lowest reading to the highest, so equal readings sit next to each other. Captains ask the same kind of question again and again: "for which stretch of the log did the gauge read exactly `h`?"

Given the sorted `readings` and a list of `queries`, return one pair per query. For query `h`, the pair is `[first, last]`: the smallest and the largest index `i` with `readings[i] == h`. If `h` never appears, the pair is `[-1, -1]`.

The log is long and the questions are many, and a single reading can repeat for most of the log. Answer each query in `O(log n)`.

## Examples

- `readings = [2,4,4,4,7,9], queries = [4,7,5]` gives `[[1,3],[4,4],[-1,-1]]`.
- `readings = [3,3,3], queries = [3,1,8]` gives `[[0,2],[-1,-1],[-1,-1]]`.
- `readings = [], queries = [6]` gives `[[-1,-1]]`.

## Constraints

- `0 <= readings.size() <= 100000`, sorted in non-decreasing order
- `0 <= queries.size() <= 100000`
- `-10^9 <= readings[i], queries[j] <= 10^9`

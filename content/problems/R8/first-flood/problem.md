# First Flood

The Bisect Sage keeps `n` sea charts in a sealed chest, numbered `1` to `n` in the order they were drawn. One stormy night the chest took on water: every chart from some number onwards is flooded, and every chart before it is still dry. Chart `n`, at the bottom, is always flooded.

You cannot open the chest. Instead, the judge gives you a function

```cpp
bool isFlooded(int chart);  // true if chart number `chart` is flooded
```

Write `int firstFlooded(int n)` that returns the number of the first flooded chart.

The Sage counts your questions. For each test you may call `isFlooded` **at most `ceil(log2 n)` times** (zero times when `n == 1`), and only with `1 <= chart <= n`. One question too many, or a chart number outside the chest, and the judge stops the round and rejects your answer.

This is an *interactive* problem: there is no array to read. The judge's report shows the most probes any test used against that test's budget.

## Examples

- `n = 8`, and charts `5` to `8` are flooded: return `5`. The budget is `3` probes; for example ask chart `4` (dry), then `6` (flooded), then `5` (flooded).
- `n = 10`, and every chart is flooded: return `1`. The budget is `4` probes.
- `n = 1`: return `1` without asking anything. The budget is `0` probes.

## Constraints

- `1 <= n <= 2^31 - 1`
- `1 <=` first flooded chart `<= n`
- at most `ceil(log2 n)` calls to `isFlooded` per test

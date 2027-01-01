## Signals
"At least `r` items that are each at least `r`" ties a **count** to a **value**. Questions of that shape become easy once the items are in order, because in descending order the position already is a count. The second clue is the range of the answer: it can never exceed the number of caravans, however large the sizes get.

## Brute force
For every candidate rank from 1 to n, count the caravans with at least that many wagons. That is n passes over n values, O(n^2), or 4 * 10^10 steps for 200000 caravans.

## Key insight
Sort in descending order and number the positions from 1. Position `r` holds the `r`-th largest caravan, so rank `r` holds exactly when that caravan has at least `r` wagons. Going down the line, sizes never rise while `r` always does, so the test passes for a while, fails once, and fails from then on. The last position that passes is the answer.

That solves it in O(n log n). To drop the logarithm, notice that a caravan larger than `n` helps every possible rank equally, so it can be recorded as `n`. The values now fit in `0..n`, which is the ideal case for **counting** in place of comparison sorting.

## Optimal
1. Build `countOfSize[0..n]`, putting every size above `n` into the last cell.
2. Walk `rank` from `n` down to 1, keeping `atLeast`, the number of caravans with at least `rank` wagons. Each step adds `countOfSize[rank]`.
3. Return the first `rank` with `atLeast >= rank`, or 0 if there is none.

Invariant: after adding `countOfSize[rank]`, `atLeast` counts exactly the caravans with `rank` or more wagons. Ranks are tried from highest to lowest, so the first success is the maximum.

One pass over the input and one over the counts give O(n) time. The count array takes O(n) space.

## C++ walkthrough
`min(w, n)` needs both arguments to have the same type, which is why `n` is an `int` made with `static_cast<int>(wagons.size())`; `min(w, wagons.size())` does not compile. The array has `n + 1` cells because both 0 and `n` are valid indices. The loop stops before `rank == 0`, and the final `return 0` covers a guide with only empty caravans.

The sorting version is short and worth knowing too: sort a copy with `sort(v.rbegin(), v.rend())`, then advance `rank` while `rank < n && v[rank] >= rank + 1`. The `+ 1` turns a 0-based index into a count.

## Common bugs
Comparing with the 0-based index (`v[rank] >= rank`), which reports 1 for `[0]`. Using `>` where the statement says "at least", which reports 0 for `[1]`. Looking only at ranks that occur as a caravan size: `[50]` has rank 1 although no caravan had one wagon. Indexing the count array with the raw size, which writes far out of bounds for a caravan of 10^9 wagons.

## Follow-ups
What if the sizes are already sorted? (Binary search for the last position that passes the test, O(log n), since the test goes from true to false once.) What if caravans arrive one at a time and the rank is needed after each? (The rank never drops and grows by at most 1 per caravan. Keep a min-heap of the sizes above the current rank: push the new size if it is larger than the rank, and if the heap then holds more than `rank` sizes, raise the rank by 1 and pop every size equal to the new rank.) Which would you ship, sorting or counting? (Sorting is less code and fast enough at this size; counting wins when n is large and extra memory is available.)

## Similar problems
H-Index (LeetCode 274) is this problem, and H-Index II (LeetCode 275) is the sorted, binary-search version. Top K Frequent Elements (LeetCode 347) uses the same trick of bucketing by a value that is bounded by n.

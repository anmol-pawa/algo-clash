## Signals
A **sorted** array with **repeats**, a question about the **first and last** position of a value, and up to `10^5` queries. Sorted plus "where does this value start or end" is a boundary search: the answer is the point where a yes/no test flips from no to yes. The note that one reading can fill most of the log is a warning that anything linear in the length of a run is too slow.

## Brute force
Scan the whole log for every query and remember the first and last match: O(n * q), about `2 * 10^10` steps at the limits. A smarter-looking version finds one match with binary search and then walks left and right to the ends of the run. It is fast on random data, but when the log is one long run of `h` every query walks O(n), so it is still O(n * q) in the worst case. Interviewers ask this problem largely to see whether you spot that trap.

## Key insight
"First index with `readings[i] >= h`" is a monotone predicate over the indices: false, false, ..., true, true. Binary search finds where it flips in O(log n), no matter how many equal values there are, because it never stops on a match. The last index of the run is one before the flip of a second predicate, `readings[i] > h`. Two boundary searches answer each query.

## Optimal
For each query:
1. `first` = smallest index with `readings[i] >= h` (or `n`).
2. If `first == n` or `readings[first] != h`, answer `[-1, -1]`.
3. Otherwise `last` = (smallest index with `readings[i] > h`) − 1.

Each search halves a half-open range `[lo, hi)` until it is empty, so a query costs two searches of O(log n). Over `q` queries the time is O(q log n), plus nothing for preprocessing because the log is already sorted. The output holds `q` pairs, which is the O(q) space; the searches themselves use O(1) extra space.

## C++ walkthrough
Both helpers use the same template: `lo = 0`, `hi = n`, loop while `lo < hi`, `mid = lo + (hi - lo) / 2`, and move `lo = mid + 1` when `a[mid]` still fails the test, otherwise `hi = mid`. The invariant is that every index below `lo` fails and every index at or above `hi` passes, so when the range is empty `lo` is the first passing index. `mid` is always strictly less than `hi`, so `a[mid]` is in bounds and the range always shrinks. Writing `lo + (hi - lo) / 2` instead of `(lo + hi) / 2` is the overflow-safe habit; it matters when the range is a value range near `2^31`, not just indices. The readings are taken by `const&`, so nothing is copied per query. In production code, `std::equal_range(readings.begin(), readings.end(), h)` returns both boundaries at once, and you should say so once you have shown you can write the search.

## Common bugs
Stopping at the first match and expanding outwards (correct, but O(n) per query on long runs). Reporting `upper_bound` itself as the last index instead of one before it. Checking only that `first` is inside the array and not that it holds `h`, which reports a span for an absent value. Mixing templates: `while (lo <= hi)` with `hi = mid` can loop forever. Reading `readings[first]` before checking `first < n`.

## Follow-ups
Count how many readings equal `h` (`last − first + 1`, or `upper_bound − lower_bound`). Count readings in a range `[a, b]` with two searches. If readings arrive online in random order, what structure keeps these answers fast? (A balanced tree such as `std::multiset`, or an order-statistics tree.) If the log were rotated, how would you still find the run?

## Similar problems
Find First and Last Position of Element in Sorted Array (LeetCode 34) is the single-query version. Search Insert Position (LeetCode 35) is the first helper on its own, as in Shelf Rank (R0). Count of Range Sum questions reuse the same two-boundary trick.

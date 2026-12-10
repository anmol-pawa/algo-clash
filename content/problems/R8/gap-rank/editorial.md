## Signals
"The `k`-th smallest" of a quantity defined over **all pairs**: there are about `n^2 / 2` of them, roughly `5 * 10^9` here, far too many to list or to push through a heap. Counting "how many pairs are within `d`" is easy on sorted input and only grows with `d`. A monotone count over values is the signal for **binary search on the answer**, as in Grid Rank, with a sliding window as the counter.

## Brute force
List every gap, sort, and return index `k - 1`: O(n^2 log n) time and O(n^2) memory. A min-heap over sorted marks that pops the next smallest gap `k` times is O((n + k) log n), still about `10^11` steps when `k` is near `5 * 10^9`. Binary searching the value but counting pairs with a double loop is O(n^2 log W): correct, and about `10^11` steps on the perf tests.

## Key insight
Let `count(d)` be the number of pairs whose gap is at most `d`. It is non-decreasing, `count(spread) = n(n-1)/2 >= k`, and the answer is the smallest `d` with `count(d) >= k`. That `d` is an actual gap: if no pair were exactly `d` apart, `count(d - 1)` would equal `count(d)`. After sorting, the pairs within `d` that end at position `right` are exactly the positions in a window `[left, right)`, and as `right` moves forward `left` never moves back. So `count(d)` is a single O(n) two-pointer pass.

## Optimal
1. Copy and sort the marks.
2. `lo = 0`, `hi = sorted.back() - sorted.front()`. While `lo < hi`: `mid = lo + (hi - lo) / 2`; if `pairsWithin(mid) >= k`, `hi = mid`, else `lo = mid + 1`.
3. Return `lo`.

`pairsWithin(d)` slides `left` forward while `sorted[right] - sorted[left] > d` and adds `right - left`. Sorting is O(n log n), and each of the O(log W) search steps (`W` is the spread, at most `10^9`, so about 30 steps) costs O(n). Total O(n log n + n log W) time and O(n) space for the sorted copy (O(1) more if you may sort the input in place).

## C++ walkthrough
`k` is `long long` because it can exceed `2^31`, and so is `pairs`: with `10^5` marks the count reaches about `5 * 10^9`. Gaps themselves fit in `int` (at most `10^9`), so `lo`, `hi`, `mid` and the subtraction `sorted[right] - sorted[left]` are safe as `int`. The inner `while` needs no `left < right` guard: at `left == right` the gap is `0 <= d`. The marks are taken by `const` reference and copied once, so the caller's order is untouched.

## Common bugs
Counting pairs in `int`, which wraps on large inputs and sends the search the wrong way. Counting gaps `< d` instead of `<= d`, which returns one more than the answer. Sliding the window over unsorted marks. Returning `mid` as soon as the count equals `k`: that `mid` need not be a real gap. Listing all pairs "because `n` looks small", then running out of memory at `10^5`.

## Follow-ups
Count with `upper_bound` per mark instead of a window: O(n log n log W), simpler to get right. With small `k`, a heap of adjacent-in-sorted-order pairs answers in O((n + k) log n). The `k`-th smallest pair **sum** of two sorted arrays uses the same value search with a two-pointer count. If marks arrive online, a Fenwick tree over compressed positions keeps `count(d)` queries cheap.

## Similar problems
Find K-th Smallest Pair Distance (LeetCode 719) is this problem. Kth Smallest Element in a Sorted Matrix (LeetCode 378, Grid Rank) and Kth Smallest Number in Multiplication Table (LeetCode 668) use the same "search the value, count what is below it" move. Find K Pairs with Smallest Sums (LeetCode 373) is the heap-based cousin for small `k`.

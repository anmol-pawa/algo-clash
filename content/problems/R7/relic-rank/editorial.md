## Signals
"The k-th largest" of an unsorted array is a single order statistic. Sorting answers a bigger question than the one asked. When only one position matters, partitioning around a pivot (quicksort's divide step) tells you which side the answer is on, and you never have to look at the other side again. The statement's "equal values occupy separate positions" settles what duplicates mean.

## Brute force
Pull out the maximum `k` times: O(n * k), about 1.5 * 10^10 steps when `n` is 200000 and `k` is `n / 2`. Sorting a copy and indexing is O(n log n) and passes; it is a fine first answer to say out loud. A min-heap of size `k` is O(n log k) and is the right tool when the data streams in.

## Key insight
Partition around a pivot `p` so that the array reads `[< p][== p][> p]`. If the block of `p`s covers positions `lt..gt` and the target index `t = n - k` falls inside it, the answer is `p`. Otherwise only one of the two outer parts can contain position `t`, so recurse into that part alone. Quicksort recurses into both sides; quickselect into one, which turns `T(n) = 2T(n/2) + n` (n log n) into `T(n) = T(n/2) + n` (linear).

## Optimal
Quickselect with a random pivot and a three-way (Dutch national flag) partition:
1. `t = n - k`, `lo = 0`, `hi = n - 1`.
2. Pick a random pivot value from `[lo, hi]` and three-way partition that range into `[lo, lt)`, `[lt, gt]`, `(gt, hi]`.
3. If `t < lt`, set `hi = lt - 1`; if `t > gt`, set `lo = gt + 1`; otherwise return the pivot.

A random pivot lands in the middle half with probability 1/2, so the expected work is `n + 3n/4 + (3/4)^2 n + ...`, which is O(n) expected time. The worst case is O(n^2) with vanishing probability (median-of-medians makes it worst-case linear, at a large constant). The loop uses O(1) extra space.

## C++ walkthrough
The partition keeps four regions with three indices: `[lo, lt)` smaller, `[lt, i)` equal, `[i, gt]` unseen and `(gt, hi]` larger. A smaller value swaps to `lt` and both indices advance; a larger value swaps to `gt` and only `gt` moves, because the value swapped in from `gt` has not been looked at yet. The `while (true)` loop always terminates: the pivot is in the range, so the equal block is never empty and the range strictly shrinks. A fixed seed for `mt19937` keeps runs reproducible; the tests were not built against that seed. In real code `std::nth_element(a.begin(), a.begin() + (n - k), a.end())` does all of this in one line, and interviewers usually accept it once you have explained the algorithm.

## Common bugs
Returning index `k - 1` of the ascending order (that is the k-th smallest). Ranking distinct values with a `set`. A two-way partition that sends equal values to one side, which is quadratic on an array of equal values. Always taking the first or last element as the pivot, which is quadratic on sorted input. Recursing into both sides (that is quicksort). Off-by-one ranges such as `hi = lt` that never shrink.

## Follow-ups
Make it worst-case O(n) with median-of-medians, and explain why it is rarely used. Stream version: keep a min-heap of size `k` (O(n log k), O(k) memory). Top-k values rather than one: partition once around the k-th largest and take everything to its right. What changes if `k` refers to distinct values?

## Similar problems
Kth Largest Element in an Array (LeetCode 215) is this problem. K Closest Points to Origin (LeetCode 973) and Top K Frequent Elements (LeetCode 347) use the same partition on a different key. Sort Colors (LeetCode 75) is the three-way partition on its own. Shard Order (R7) is the full sort this problem avoids.

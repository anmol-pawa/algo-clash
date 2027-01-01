## Signals
"Sorted, then cut and moved" with **distinct** values, and an `O(log n)` target, is a rotated sorted array. The array is not sorted, but it is two sorted runs, and binary search still works as long as each step can tell which side of `mid` is the sorted one, or where the drop is. Many queries on the same array suggest doing the expensive bit (finding the drop) only once.

## Brute force
Scan the array for each query: O(n * q), up to `4 * 10^10` steps. Copying and sorting the array with original indices, then binary searching, is O(n log n + q log n) and passes; it is a reasonable fallback to mention, but it ignores the structure and uses O(n) extra memory.

## Key insight
The minimum marker sits where the drop is. With `lo = 0`, `hi = n - 1`, compare `marks[mid]` against `marks[hi]`: if `marks[mid] > marks[hi]`, a drop lies strictly between them, so the minimum is in `(mid, hi]`; otherwise `[mid, hi]` is increasing and the minimum is in `[lo, mid]`. Once the rotation point `p` is known, `[0, p)` and `[p, n)` are both sorted, and every value in the first run is larger than every value in the second, so `marks[0]` decides which run to search.

## Optimal
1. `p = rotationPoint(marks)` by the comparison above (O(log n), done once).
2. For each query `h`: if `p > 0` and `h >= marks[0]`, search `[0, p)`; otherwise search `[p, n)`.
3. In that run, find the first index with a value `>= h`; report it if it holds `h`, else `-1`.

Finding the rotation point is one search, and each query is one more, so the time is O((q + 1) log n). The output array is the O(q) space; the searches use O(1) extra.

## C++ walkthrough
`rotationPoint` uses the closed range `[lo, hi]` with `while (lo < hi)`: `mid < hi` always, so `marks[hi]` is a different element, and both branches shrink the range. Comparing with `marks[lo]` instead does not work on its own, because "`marks[lo] < marks[mid]`" is true both for an unrotated array (minimum at `lo`) and for a rotated one (minimum right of `mid`). In the per-query step, the guard `pivot > 0` matters: with no rotation the front run is empty and every value lives in `[0, n)`. `firstAtLeast` is the same half-open lower-bound template as Tide Span, applied to a sub-range; `std::lower_bound(marks.begin() + lo, marks.begin() + hi, h)` would do the same.

## Common bugs
The classic one-pass search with `if (marks[lo] < marks[mid])` instead of `<=`: when `lo == mid` the single-element left half is sorted, but `<` sends the search to the wrong side (try `[9, 2]` and look for `2`). Ignoring the rotation and running a plain binary search. Sending `h == marks[0]` to the back run. Comparing `marks[mid]` with `marks[lo]` to find the minimum, which fails when the array is not rotated. Forgetting the `pivot > 0` case.

## Follow-ups
Write the one-pass version that decides at each step which half is sorted (it is what most interviewers expect for a single query). Allow duplicates: the worst case becomes O(n), because `marks[mid] == marks[hi]` gives no information (shrink `hi` by one). Return the rotation amount (it is `p`). Find the maximum instead (it is at `p - 1`, wrapping).

## Similar problems
Search in Rotated Sorted Array (LeetCode 33) is the single-query version. Find Minimum in Rotated Sorted Array (LeetCode 153) is `rotationPoint` on its own, and its follow-up with duplicates is LeetCode 154. Search in Rotated Sorted Array II (LeetCode 81) allows duplicates. Tide Span (R8) uses the same lower-bound template.

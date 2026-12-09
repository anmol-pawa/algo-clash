## Signals
"Make the **smallest** distance as **large** as possible" is a maximise-the-minimum question. Checking one candidate gap is a simple greedy pass, and feasibility is monotone: if every pair can be at least `g` apart, they can be at least `g - 1` apart too. That is binary search on the answer, this time looking for the last value that works. Positions arrive unsorted, so sorting comes first.

## Brute force
Try every set of `buoys` moorings and take the best smallest gap: exponential. A gentler brute force scans gaps from the full span downwards and returns the first that fits, which is O(n * D) with `D` the span, about `10^9` in the worst case.

## Key insight
Fix a gap `g` and sort the moorings. Placing each buoy at the earliest mooring that is at least `g` past the previous buoy is optimal: in any valid placement, the `k`-th buoy sits at or after the greedy's `k`-th buoy (induction on `k`), so if any placement fits, the greedy fits. The check `canPlace(g)` is monotone (true for small gaps, false for large ones), and the answer is its last true value.

## Optimal
1. Sort `moorings`.
2. `lo = 1` (distinct positions always allow gap 1), `hi = moorings.back() - moorings.front()`.
3. While `lo < hi`: `mid = lo + (hi - lo + 1) / 2`. If `canPlace(mid)`, set `lo = mid`; otherwise `hi = mid - 1`.
4. Return `lo`.

Sorting costs O(n log n). With `D` the span, the search takes O(log D) steps, each an O(n) pass, so the total is O(n log n + n log D). The function takes `moorings` by value and sorts it in place, so the extra space is O(1) beyond that copy (and the sort's own stack).

## C++ walkthrough
The parameter is `vector<int> moorings` by value, so sorting it does not touch the caller's data; that is a deliberate copy, worth saying out loud in an interview. `mid = lo + (hi - lo + 1) / 2` rounds up: with `lo = 4, hi = 5` it gives `5`, so either branch shrinks the range. In `canPlace`, the loop starts at the first mooring itself (gap `0` from `last`), which never counts because `gap >= 1`. The early `return true` once all buoys are placed is a small speed-up, not a correctness requirement. All positions are at most `10^9`, so differences fit in `int`.

## Common bugs
Forgetting to sort. Using the rounded-down `mid` with `lo = mid`, which loops forever once `hi = lo + 1`. Searching for the first gap that fails and returning it without subtracting one. Starting `lo` at `0` and then dividing or treating `0` as a valid gap. Checking feasibility with `placed > buoys` instead of `placed >= buoys`.

## Follow-ups
Return which moorings were used. Positions are real numbers: binary search for a fixed number of iterations (or until `hi - lo < eps`) instead of `lo < hi`. Place buoys on a circular channel. What if some moorings are mandatory? Then the check must place those first and the greedy fills the gaps between them.

## Similar problems
Magnetic Force Between Two Balls (LeetCode 1552) is this problem. Aggressive-cows style questions are the same idea. Ferry Ledger (LeetCode 1011) and Lantern Oil (LeetCode 875) search for the first value that works; this one searches for the last.

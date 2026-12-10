## Signals
"Cut into exactly `k` consecutive groups" and "make the heaviest group as light as possible": a min-max over contiguous splits. The cost of a cut is a single number, and checking "can the heaviest group stay within `L`?" is a one-pass greedy whose answer only gets easier as `L` grows. That is **binary search on the answer**, Ferry Ledger's move. The twist is the output: the cut itself, under a tie-break, with exactly `k` non-empty groups.

## Brute force
Try every placement of the `k - 1` cuts: C(n - 1, k - 1) splits, exponential. The textbook DP `best[i][g]` (first `i` wagons in `g` groups) is O(k n^2) time and O(k n) space, and reconstructing the tie-break from it is fiddly. Scanning limits upwards from the heaviest wagon (`L, L + 1, ...`) with the greedy check is O(n * S) for a total load `S` near `10^14`: correct and hopeless.

## Key insight
Two facts carry the whole solution. First, feasibility is "at most `k` groups": a cut into fewer groups can be split further (the convoy has `n >= k` wagons) without raising any group's load, because loads are non-negative. So the smallest `L` with `groupsNeeded(L) <= k` is the best heaviest load. Second, the tie-break is greedy: a shorter tail never needs more groups than a longer one, so making the current group as long as the limit allows never hurts the rest, as long as at least one wagon stays behind for each group still to come.

## Optimal
1. `lo = max(loads)`, `hi = sum(loads)`, both `long long`. While `lo < hi`: `mid = lo + (hi - lo) / 2`; if `groupsNeeded(mid) <= k`, `hi = mid`, else `lo = mid + 1`. Now `best = lo`.
2. Rebuild with `start = 0`. For group `g = 0 .. k-1`, let `groupsAfter = k - g - 1` and extend `end` from `start` while `end < n - groupsAfter` and the group's load plus `loads[end]` stays `<= best`. Record `end - start`.

`groupsNeeded` is O(n) and runs O(log S) times, the rebuild is O(n), so the total is O(n log S) time and O(1) extra space beyond the `k` sizes returned.

## C++ walkthrough
`smallestHeaviest` keeps the invariant "`hi` works, everything below `lo` fails", the same half-open search as Ferry Ledger. `groupsNeeded` assumes `limit >= max(loads)`, which the lower bound guarantees, so a single wagon always fits in a fresh group. In the rebuild, the condition `end < n - groupsAfter` is what reserves one wagon per later group; every group is non-empty because the first wagon of a group weighs at most `best` and at least `groupsAfter + 1` wagons remain. The last group (`groupsAfter = 0`) runs to the end: the greedy argument above guarantees it fits within `best`. All loads and limits are `long long`; the wagon loads themselves fit in `int`.

## Common bugs
Rebuilding with the plain greedy (cut only when the load would exceed the limit): when fewer than `k` groups suffice, it returns fewer than `k` sizes. Filling from the back, which gives a valid best cut but not the requested one. Summing in `int`. Starting the search at `0` or `1` instead of the heaviest wagon, so `groupsNeeded` meets a wagon heavier than the limit. Requiring exactly `k` groups in the feasibility check, which is not monotone in the limit.

## Follow-ups
Return only the best heaviest load: that is Split Array Largest Sum, step 1 alone. Return the cut with the *last* group longest instead: run the rebuild from the back with the reserve on the front. Minimise the sum of squares of the group loads instead: binary search no longer applies, and a DP (with convex-hull or divide-and-conquer optimisation for large inputs) takes over. With negative loads the greedy check breaks, because a longer group can get lighter.

## Similar problems
Split Array Largest Sum (LeetCode 410) is the cost-only version. Capacity To Ship Packages Within D Days (LeetCode 1011, Ferry Ledger) uses the same check with "at most `D` days" in the statement. Divide Chocolate (LeetCode 1231) is the max-min mirror image.

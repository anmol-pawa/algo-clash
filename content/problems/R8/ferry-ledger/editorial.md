## Signals
"Return the **smallest** capacity such that the job is **possible**" is a minimise-the-maximum question: the capacity is the largest load on any crossing. Two facts make it a binary search on the answer. First, checking one candidate is easy (a greedy pass). Second, feasibility is **monotone**: if capacity `c` works, every capacity above `c` works too. The order constraint (crates are never reordered) rules out sorting and bin-packing ideas.

## Brute force
Try capacities `max, max + 1, max + 2, ...` and return the first that fits in `days` crossings. Each try is O(n), but the gap between the heaviest crate and the answer can be around `5 * 10^13`, so this never finishes on large inputs. Trying every way to cut the line into `days` pieces is exponential.

## Key insight
For a fixed capacity, the greedy "load as much as fits, then sail" uses the fewest crossings: delaying a crate to a later crossing never frees up room later on (an exchange argument). So `crossingsNeeded(c)` is exact, and it never increases as `c` grows. The predicate `crossingsNeeded(c) <= days` reads no, no, ..., yes, yes along the capacity axis, and binary search finds the first yes.

## Optimal
1. `lo = max(crates)`, `hi = sum(crates)`. `hi` always works; nothing below `lo` can work.
2. While `lo < hi`: `mid = lo + (hi - lo) / 2`. If `crossingsNeeded(mid) <= days`, set `hi = mid` (it works; maybe something smaller does too). Otherwise set `lo = mid + 1`.
3. Return `lo`.

With `S` the total weight, the search takes O(log S) steps (about 47 for `S = 10^14`), and each step is an O(n) greedy pass, so the time is O(n log S). Only a few counters are kept, so the extra space is O(1).

## C++ walkthrough
`accumulate(crates.begin(), crates.end(), 0LL)` sums in `long long` because the initial value `0LL` fixes the accumulator type; `accumulate(..., 0)` would sum in `int` and overflow. `lo`, `hi`, `mid` and `load` are all `long long` for the same reason. In the greedy pass, `if (load + w > capacity)` starts a new crossing *before* adding `w`. That is only correct because the search never tries a capacity below the heaviest crate, so a crate always fits on an empty ferry. `hi = mid` (not `mid - 1`) keeps the invariant that `hi` works; `lo = mid + 1` is safe because `mid` failed.

## Common bugs
Starting the search at `1` (or `0`) without handling a crate heavier than the capacity: the greedy pass then lets that crate sail alone and reports a capacity that cannot actually carry it. Summing into an `int`. Using `hi = mid - 1` after a success, which can skip the answer. Writing the predicate the wrong way round (searching for the last "no" instead of the first "yes"). Sorting the crates, which breaks the order constraint.

## Follow-ups
Return the actual cut points as well as the capacity. Minimise the number of crossings for a fixed capacity (that is just the greedy pass). What if the ferry may take crates from either end of the line? If `days` is tiny and `n` small, a DP over cut points also works: O(n^2 * days). Compare it with the binary search.

## Similar problems
Capacity To Ship Packages Within D Days (LeetCode 1011) is this problem. Split Array Largest Sum (LeetCode 410) is the same search with a stricter story. Koko Eating Bananas (LeetCode 875) and Minimum Number of Days to Make m Bouquets (LeetCode 1482) are binary search on the answer with a different check.

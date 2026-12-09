## Signals
"Return the **smallest** rate that finishes **within** a deadline" plus a cost that only falls as the rate rises. That is a monotone yes/no question over an ordered range of candidate answers, which is the shape of binary search on the answer. The fact that a partly used hour still counts as a whole hour is the rounding-up detail interviewers watch for.

## Brute force
Try `k = 1, 2, 3, ...` and return the first rate whose total fits. Each try is O(n), but the answer can be close to `10^9`, so this is O(n * answer) and far too slow when the lanterns are large and `hours` is close to `n`.

## Key insight
For a fixed rate `k`, lantern `i` takes `ceil(lanterns[i] / k)` hours, and the keeper cannot do better because hours cannot be shared. Each term can only shrink as `k` grows, so the total `hoursNeeded(k)` never increases. The predicate `hoursNeeded(k) <= hours` reads no, ..., no, yes, ..., yes along the rate axis, and the answer is the first yes. Several rates can give the same total, so "stop when the total equals `hours`" is not the same as "smallest rate that fits".

## Optimal
1. `lo = 1`, `hi = max(lanterns)`. `hi` always fits: one hour per lantern and `hours >= n`.
2. While `lo < hi`: `mid = lo + (hi - lo) / 2`. If `hoursNeeded(mid) <= hours`, set `hi = mid`; otherwise set `lo = mid + 1`.
3. Return `lo`.

With `M` the largest lantern, there are O(log M) steps (about 30 for `M = 10^9`), each an O(n) pass, so the time is O(n log M). The extra space is O(1).

## C++ walkthrough
`(oil + static_cast<long long>(rate) - 1) / rate` is integer ceiling division for positive values. The cast keeps `oil + rate - 1` from overflowing `int` when both are near `10^9`. The total is a `long long`: at rate 1 it is the sum of all the oil, up to `10^14`. With `hours <= 10^9` a halving search never actually visits such a rate on a big input, but relying on that argument in an interview is fragile; the `long long` costs nothing. `mid = lo + (hi - lo) / 2` avoids `lo + hi` overflowing, and `hi = mid` keeps the invariant that `hi` fits.

## Common bugs
Rounding down with `oil / k`, which treats a partial last hour as free and reports a rate that is too small. Returning the first rate whose total equals `hours` exactly: a slower rate can have the same total. Starting `lo` at `0`, which divides by zero. Setting `hi = sum(lanterns)`: still correct but a wider range, and it needs a `long long` bound. Using `double` and `ceil`, which can round wrongly on large values.

## Follow-ups
Allow the keeper to split an hour between lanterns: the answer becomes `ceil(sum / hours)` with no search at all. Give each lantern its own pouring speed multiplier. Report how many hours the best rate leaves spare. What if `hours` can be up to `10^14`? Then `hours` and the bound checks must all be `long long`, and the total can genuinely exceed `int`.

## Similar problems
Koko Eating Bananas (LeetCode 875) is this problem. Ferry Ledger (Capacity To Ship Packages Within D Days, LeetCode 1011) uses the same search with a greedy check. Minimum Speed to Arrive on Time (LeetCode 1870) and Minimized Maximum of Products Distributed to Any Store (LeetCode 2064) are close relatives.

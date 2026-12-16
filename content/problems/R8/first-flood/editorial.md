## Signals
You cannot see the data; you can only ask a **yes/no question** about position `i`, and the answers are **monotone**: no, no, ..., yes, yes. The task is to find where they flip, under a **strict question budget** of `ceil(log2 n)`, with `n` up to `2^31 - 1`. A monotone predicate plus a log-sized budget is binary search for a boundary, and the size of `n` is a hint that the midpoint arithmetic will be tested.

## Brute force
Ask about chart `1`, then `2`, and so on until one is flooded. It is correct and uses up to `n - 1` probes: billions for the largest chests, where the budget is `31`. The judge stops it at probe `ceil(log2 n) + 1`, so the brute force is rejected on almost every test, not just the big ones.

## Key insight
Every question splits the candidate charts into "the answer is at most `mid`" and "the answer is after `mid`". To fit the budget, each split must leave at most half the candidates, rounded up, and no question may be wasted. Chart `n` is known to be flooded before you start, so the search keeps it as the `hi` end of the range and never asks about it. That single saved question is what separates `floor(log2 n) + 1` probes from `ceil(log2 n)` when `n` is a power of two.

## Optimal
Keep the invariant "every chart below `lo` is dry, and chart `hi` is flooded", starting with `lo = 1`, `hi = n`. While `lo < hi`, probe `mid = lo + (hi - lo) / 2`. If `mid` is flooded, set `hi = mid`; otherwise set `lo = mid + 1`. When `lo == hi` the invariant says it is the first flooded chart.

With `s = hi - lo + 1` candidates, a flooded `mid` leaves `ceil(s / 2)` and a dry one leaves `floor(s / 2)`, so after `k` probes at most `ceil(n / 2^k)` remain and `ceil(log2 n)` probes reach one. Time is O(log n) probes with O(1) work each, and space is O(1).

## C++ walkthrough
`lo` and `hi` are `int`, and `n` can be `2^31 - 1`, so `(lo + hi) / 2` overflows once both ends pass `2^30`: signed overflow is undefined behaviour, and in practice `mid` turns negative and the judge rejects the probe. `lo + (hi - lo) / 2` never exceeds `hi`. Rounding down also guarantees `mid < hi`, so `hi = mid` always shrinks the range; rounding up (`lo + (hi - lo + 1) / 2`) can make `mid == hi` and loop forever on the same flooded chart. Nothing else is stored: no arrays, no recursion.

## Common bugs
The closed-range template (`while (lo <= hi)`, remember `answer = mid`, `hi = mid - 1`) is correct and passes the usual version of this problem, but it eventually probes the known-flooded chart and spends `floor(log2 n) + 1` probes: one too many when `n` is a power of two, and one too many for `n == 1`, where the budget is zero. Computing `(lo + hi) / 2` with `int`. Rounding `mid` up while keeping `hi = mid`. Returning `lo - 1` or `hi + 1` from a mixed template. Probing chart `0` or `n + 1` as a sentinel.

## Follow-ups
If the budget were `floor(log2 n) + 1`, which templates pass? (Both, which is why the tight budget is the interview-level twist.) If each probe cost a different amount, or if `isFlooded` were noisy and could lie once, how would the strategy change? Guess a number with "higher / lower / correct" replies: the third outcome lets you stop early. In an interview, say out loud why `mid < hi` and why the loop terminates.

## Similar problems
First Bad Version (LeetCode 278) is the same boundary search with a looser call limit. Guess Number Higher or Lower (LeetCode 374) uses a three-way reply. Shelf Rank (R0) and Tide Span (R8) apply the same half-open template to an array you can read.

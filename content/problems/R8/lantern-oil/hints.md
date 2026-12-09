## Nudge
Fix a pour rate `k`. How many hours does one lantern take, and how many does the whole wall take? If `k` is enough, is `k + 1` also enough?

## Approach
Write `hoursNeeded(k)`: the sum over lanterns of `ceil(oil / k)`. A faster rate never needs more hours, so "fits in `hours`" flips from no to yes exactly once as `k` grows. Binary search for the first yes between `1` and the largest lantern.

## Key insight
This is binary search on the **answer**. The upper bound is the largest lantern, because at that rate every lantern takes exactly one hour and `hours >= n`. Round up with integers: `(oil + k - 1) / k`, never `oil / k` and never floating point. Keep the total in a `long long`.

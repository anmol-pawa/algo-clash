## Nudge
The turned catalogue is two sorted runs glued together: a run of large values, then a run of small values. If you knew where the second run starts, how would you look a value up?

## Approach
Find the index of the smallest marker with binary search: compare `marks[mid]` with `marks[hi]`. If `marks[mid] > marks[hi]`, the drop is to the right of `mid`; otherwise the minimum is at `mid` or to its left. Do this once. For each query, `marks[0]` tells you which run could hold it, and an ordinary lower-bound search inside that run finishes the job.

## Key insight
Compare against the **right** end, `marks[hi]`, not the left: the rightmost value is always in the run that contains the minimum, so `marks[mid] > marks[hi]` means exactly "mid is in the front run". That keeps the invariant "the minimum is in `[lo, hi]`" true and works when there is no rotation at all. Values `>= marks[0]` live in the front run `[0, pivot)`; everything else lives in `[pivot, n)`.

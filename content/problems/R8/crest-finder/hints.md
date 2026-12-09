## Nudge
Pick any index `i`. By comparing `wave[i]` with `wave[i + 1]` alone, can you tell which side of the crest you are on? Once you know where the crest is, what do the two halves look like?

## Approach
Binary search for the crest: if `wave[mid] < wave[mid + 1]` the crest is to the right, otherwise it is at `mid` or to its left. Then each query is two ordinary binary searches: one on the rising slope `[0, crest]` (increasing), and, only if that misses, one on the falling slope `(crest, n)` (decreasing).

## Key insight
The slope test needs no target value: the neighbour comparison alone tells you which way is uphill. Search the rising slope **first**, because every index there is smaller than every index on the falling slope, so a hit there is the leftmost. On the falling slope use `lower_bound` with `greater<int>()`, since the data is sorted in decreasing order.

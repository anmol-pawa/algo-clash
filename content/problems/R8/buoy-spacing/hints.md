## Nudge
Instead of choosing the moorings, guess the answer. If someone says "keep every pair at least `g` apart", can you check in one left-to-right pass whether `buoys` buoys fit? What happens to that check as `g` grows?

## Approach
Sort the moorings. For a gap `g`, place the first buoy at the leftmost mooring and each next one at the first mooring at least `g` past the last buoy. Larger gaps never let you place more buoys, so "fits" goes yes, yes, ..., no as `g` grows. Binary search for the **last** yes between `1` and the full span.

## Key insight
Searching for the last yes needs `lo = mid` on success, and then `mid` must round **up** (`lo + (hi - lo + 1) / 2`), or the loop stalls when `hi = lo + 1`. The greedy check is exact because taking the earliest possible mooring leaves the most room for every later buoy.

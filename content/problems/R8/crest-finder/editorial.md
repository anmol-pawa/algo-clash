## Signals
"Strictly rises, then strictly falls" means the array is two sorted runs glued at one crest. "Smallest index" plus "a height can appear once on each slope" says the two runs must be searched in a fixed order. "Many queries" rules out a scan per query and says to find the crest once.

## Brute force
For each query, scan the readings from the left and return the first match. That is O(n) per query and O(n * q) in total, about `4 * 10^10` steps at the limits.

## Key insight
At any `mid < n - 1`, compare `wave[mid]` with `wave[mid + 1]`. If the next reading is higher, `mid` is on the rising slope and the crest is strictly to its right. Otherwise `mid` is on the falling slope or is the crest itself. That comparison is monotone along the array (true, ..., true, false, ..., false), so a binary search finds the first false, which is the crest. The same neighbour test is why Find Peak Element works on any array: walking uphill always reaches *some* peak. Here there is exactly one, so the answer is unique. After that, both slopes are sorted (one up, one down) and each query is a standard lower-bound search.

## Optimal
1. Find the crest: `lo = 0, hi = n - 1`; while `lo < hi`, `mid = lo + (hi - lo) / 2`; if `wave[mid] < wave[mid + 1]` set `lo = mid + 1`, else `hi = mid`. Then `crest = lo`.
2. For each query `h`: `lower_bound` on `[0, crest]`. If it lands on `h`, that index is the answer.
3. Otherwise `lower_bound` with `greater<int>()` on `[crest + 1, n)`. If it lands on `h`, return that index, else `-1`.

Finding the crest is O(log n) and each query is two O(log n) searches, so the time is O((q + 1) log n). Apart from the `q` answers the extra space is O(1), so O(q) in total.

## C++ walkthrough
`mid + 1` is always a valid index inside the crest search because `mid < hi <= n - 1`. `lower_bound(first, last, h)` returns the first position whose value is not less than `h`; after it, always check both "not at `last`" and "equals `h`" before reading the result. On the falling slope, `lower_bound(first, last, h, greater<int>())` treats the range as sorted by `greater`, so it returns the first position whose value is not greater than `h`. Iterator arithmetic `it - wave.begin()` turns an iterator back into an index. If the crest is the last reading, the falling range `[crest + 1, n)` is empty and `lower_bound` just returns `wave.end()`.

## Common bugs
Searching only the rising slope. Searching the falling slope first, which returns the larger of two matching indices. Running an ascending `lower_bound` on the decreasing slope, which breaks its precondition and misses values. Comparing `wave[mid]` with `wave[mid - 1]` without guarding `mid = 0`. Writing `hi = mid - 1` when `wave[mid] > wave[mid + 1]`, which can skip a crest that sits at `mid`.

## Follow-ups
Return the largest matching index instead (search the falling slope first). Find Peak Element on an arbitrary array with no adjacent equal values: the same neighbour test finds *a* peak in O(log n), but not a specific one. What if the slopes may be flat in places? Then the neighbour test cannot tell which way is uphill and the worst case becomes O(n). What if you can only read the array through an API with a call budget? Find in Mountain Array asks exactly that, and this solution uses about `3 log n` reads per query.

## Similar problems
Find Peak Element (LeetCode 162) uses the same neighbour test. Peak Index in a Mountain Array (LeetCode 852) is step 1 alone. Find in Mountain Array (LeetCode 1095) is one query of this problem behind a read-only interface.

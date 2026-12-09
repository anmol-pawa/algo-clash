# Crest Finder

A tide gauge recorded the height of a single great wave at evenly spaced points: the heights **strictly rise** to one crest and then **strictly fall**. Either slope may be empty, so the crest can be the first or the last reading. Because the wave rises and falls, the same height can appear twice, once on each slope.

Given the readings `wave` and a list of `queries`, return an array whose entry `j` is the **smallest index** `i` with `wave[i] == queries[j]`, or `-1` if that height never appears.

There are many queries. Answer each one in `O(log n)`.

## Examples

- `wave = [1,4,8,9,6,4,2], queries = [4,9,2,5]` gives `[1,3,6,-1]` (height `4` appears at indices `1` and `5`; the smaller one wins).
- `wave = [3,5,7], queries = [7,3]` gives `[2,0]` (no falling slope).
- `wave = [9,4,1], queries = [1,9,4]` gives `[2,0,1]` (no rising slope).
- `wave = [6], queries = [6,7]` gives `[0,-1]`.

## Constraints

- `1 <= wave.size() <= 100000`; there is an index `p` with `wave[0] < ... < wave[p] > ... > wave[n-1]`
- `0 <= queries.size() <= 100000`
- `-10^9 <= wave[i], queries[j] <= 10^9`

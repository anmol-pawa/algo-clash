# Toppled Pillars

A row of stone pillars stands in the ruins, numbered left to right. An earthquake topples a pillar onto any shorter pillar to its right, and the archivists record one **toppled pair** for every pair of positions `i < j` where `heights[i] > heights[j]`. Pillars of equal height do not form a pair.

Given the array `heights`, return the number of toppled pairs. You may rearrange `heights` in place.

## Examples

- `heights = [5,1,4,2]` gives `4`: the pairs are (5,1), (5,4), (5,2) and (4,2).
- `heights = [1,2,3]` gives `0`.
- `heights = [3,3,1]` gives `2`: each 3 falls onto the 1, and the two 3s do not count.
- `heights = [2,9,4,4,1]` gives `6`.

## Constraints

- `1 <= heights.length <= 200000`
- `-10^9 <= heights[i] <= 10^9`
- The answer can exceed `2^31 - 1`; return it as a 64-bit integer.

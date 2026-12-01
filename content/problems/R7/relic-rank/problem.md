# Relic Rank

The ruins' vault keeps a list of relic values. The curator wants only one number: the value that would sit in position `k` if the relics were lined up from the most valuable to the least valuable. Equal values occupy separate positions, so the answer is the `k`-th largest **in sorted order**, not the `k`-th largest distinct value.

Given the array `relics` and the integer `k`, return that value. You may rearrange `relics` in place.

Sorting everything works, but you only need one position. Aim for expected `O(n)` time.

## Examples

- `relics = [4,9,1,7,3], k = 2` gives `7`.
- `relics = [5,5,5,2], k = 3` gives `5` (the three 5s fill positions 1 to 3).
- `relics = [6,2,8,2,8,1], k = 4` gives `2`.
- `relics = [-3], k = 1` gives `-3`.

## Constraints

- `1 <= k <= relics.length <= 100000`
- `-10^9 <= relics[i] <= 10^9`

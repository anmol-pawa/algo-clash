# Shattered Mirrors

The Mirror Wraith has hung a row of enchanted mirrors along the ruined hall. Mirror `i` holds a charge `shards[i]`, which can be negative. When a mirror's charge is more than `k` times the charge of a mirror somewhere to its right, the weaker reflection cannot hold and the pair **shatters**: the pair of positions `i < j` shatters when `shards[i] > k * shards[j]`.

Given `shards` and the multiplier `k`, return the number of pairs that shatter. You may rearrange `shards` in place.

## Examples

- `shards = [5,1,4,2]`, `k = 2` gives `2`: the pairs are (5,1) and (5,2). The pair (5,4) does not shatter because 5 is not more than 8, and (4,2) does not because 4 is not more than 2 * 2 = 4.
- `shards = [3,2,1]`, `k = 1` gives `3`: with `k = 1` every strictly decreasing pair shatters.
- `shards = [-4,-3]`, `k = 2` gives `1`: -4 is more than 2 * (-3) = -6.
- `shards = [7]`, `k = 3` gives `0`.

## Constraints

- `1 <= shards.length <= 100000`
- `-2^31 <= shards[i] <= 2^31 - 1`
- `1 <= k <= 10^9`
- `k * shards[j]` can be far outside the 32-bit range, and the answer can exceed `2^31 - 1`; return it as a 64-bit integer.

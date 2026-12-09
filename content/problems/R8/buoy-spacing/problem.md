# Buoy Spacing

The harbour master has a row of fixed moorings along a straight channel, at the distinct positions in `moorings` (listed in no particular order). Exactly `buoys` warning buoys must be tied to `buoys` different moorings. Buoys that sit too close together confuse the pilots, so the master wants the **closest pair of buoys to be as far apart as possible**.

Return the largest possible value of the smallest distance between any two of the placed buoys.

## Examples

- `moorings = [1,2,3,4,7], buoys = 3` gives `3` (use positions `1`, `4` and `7`).
- `moorings = [5,4,3,2,1,1000000000], buoys = 2` gives `999999999`.
- `moorings = [10,1,6], buoys = 3` gives `4` (all three are used; the closest pair is `6` and `10`).
- `moorings = [1,3,6,10,15], buoys = 4` gives `4` (for example `1`, `6`, `10` and `15`).

## Constraints

- `2 <= buoys <= moorings.size() <= 100000`
- `1 <= moorings[i] <= 10^9`, all distinct

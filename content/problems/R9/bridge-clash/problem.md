# Bridge Clash

A single rope bridge crosses the canyon in the Sorting Steppes, and it holds one caravan at a time. Each booking `[start, end]` means a caravan steps onto the bridge at time `start` and is off it again at time `end`. One caravan may step on at the very moment another steps off.

The bookings in `crossings` were written down in no particular order. Return the **earliest time** at which two caravans would be on the bridge together, or `-1` if the bookings never clash.

## Examples

- `crossings = [[9,12],[2,5],[4,7]]` gives `4` (the second caravan is on the bridge until 5).
- `crossings = [[6,8],[1,3],[3,6]]` gives `-1` (they only touch).
- `crossings = [[1,10],[2,3],[4,5]]` gives `2`.
- `crossings = [[3,7],[3,4]]` gives `3`.

## Constraints

- `1 <= crossings.size() <= 100000`
- `0 <= start < end <= 10^9`

# Dry Stretch

A single straight road crosses the steppe, and `wells[i]` is the distance in paces from its start to the `i`-th well. The surveyor wrote the wells down in the order they were found, not in the order they stand along the road. Several wells may share the same spot.

A caravan walks the road from the first well to the last. Return the length of the **longest stretch without water**: the largest distance between two wells that are next to each other along the road. If there are fewer than two wells, return `0`.

Sorting the list solves this in O(n log n). Aim for **O(n)** time and O(n) extra space.

## Examples

- `wells = [12,3,25,7]` gives `13` (along the road: 3, 7, 12, 25; the longest stretch is from 12 to 25).
- `wells = [40,10]` gives `30`.
- `wells = [6,6,6]` gives `0`.
- `wells = [9]` gives `0`.

## Constraints

- `1 <= wells.size() <= 100000`
- `0 <= wells[i] <= 10^9`

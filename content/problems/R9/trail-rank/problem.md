# Trail Rank

Guides on the Sorting Steppes are ranked by the caravans they have led. A guide holds **trail rank** `r` when at least `r` of their caravans had at least `r` wagons each. Leading one gigantic caravan is not enough for a high rank, and neither is leading a hundred tiny ones.

`wagons[i]` is the number of wagons in the guide's `i`-th caravan, in no particular order. Return the **highest** trail rank the guide holds. Every guide holds rank `0`.

## Examples

- `wagons = [6,2,5,1,4]` gives `3` (the caravans of 6, 5 and 4 wagons all have at least 3; only three caravans have 4 or more, so rank 4 fails).
- `wagons = [50]` gives `1`.
- `wagons = [2,2,2,2]` gives `2`.
- `wagons = [0,0]` gives `0`.

## Constraints

- `1 <= wagons.size() <= 100000`
- `0 <= wagons[i] <= 10^9`

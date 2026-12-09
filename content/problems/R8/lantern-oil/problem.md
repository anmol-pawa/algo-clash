# Lantern Oil

Before the fog rolls in, the harbour keeper must fill every lantern on the sea wall. Lantern `i` needs `lanterns[i]` units of oil. The keeper carries one ladle that pours a fixed number of units per hour, the **pour rate** `k`. Each hour the keeper stands at one lantern and pours up to `k` units into it. If that lantern needs less than `k`, it is topped up and the rest of the hour is lost: the keeper never splits an hour between two lanterns.

Given `lanterns` and the number of `hours` before the fog arrives, return the **smallest whole pour rate** `k` that fills every lantern within `hours` hours.

## Examples

- `lanterns = [3,6,7,11], hours = 8` gives `4` (the lanterns take 1, 2, 2 and 3 hours; rate 3 would need 10 hours).
- `lanterns = [30,11,23,4,20], hours = 5` gives `30` (one hour per lantern, so the biggest one sets the rate).
- `lanterns = [30,11,23,4,20], hours = 6` gives `23`.
- `lanterns = [1000000000], hours = 2` gives `500000000`.

## Constraints

- `1 <= lanterns.size() <= 100000`
- `lanterns.size() <= hours <= 10^9`
- `1 <= lanterns[i] <= 10^9`

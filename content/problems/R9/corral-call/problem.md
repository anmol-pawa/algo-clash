# Corral Call

At dusk the herders bring their animals back into one long corral. `brands[i]` is the brand number on the `i`-th animal, and animals of the same herd share a brand. The gatekeeper holds a list `called` of distinct brands to let in first.

The animals enter in this order:

1. Herds on the `called` list, in the order of the list.
2. Then the remaining herds, **largest herd first**. If two of them have the same number of animals, the one with the **smaller brand** goes first.

A herd always enters together. Return the brand numbers in the order the animals enter. Some brands on the `called` list may have no animals here; skip them.

## Examples

- `brands = [7,3,9,3,5,9,3,2]`, `called = [5,9]` gives `[5,9,9,3,3,3,2,7]` (after the called herds, brand 3 has three animals; brands 2 and 7 have one each, so 2 goes first).
- `brands = [4,8,4,8]`, `called = [6]` gives `[4,4,8,8]`.
- `brands = [1,2,3]`, `called = [3,1,2]` gives `[3,1,2]`.

## Constraints

- `1 <= brands.size() <= 100000`
- `1 <= called.size() <= 100000`
- `0 <= brands[i], called[i] <= 10^9`
- the values in `called` are distinct

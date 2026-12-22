# Banner Number

The herders of the Sorting Steppes paint numbers on wooden plates and hang them side by side on one long pole. Read from left to right, the plates form a single huge number. Plates can be hung in any order, but a plate is never split or turned round, and every plate must be used.

Given the plate numbers `plates`, return the **largest number** the pole can show, as a string (it can be far too long for any integer type). The result must not have extra leading zeros: if every plate is `0`, return `"0"`.

## Examples

- `plates = [4,45,9]` gives `"9454"` (`9`, `45`, `4`).
- `plates = [12,121]` gives `"12121"` (`12` then `121`; the other order gives `12112`).
- `plates = [31,3,30,5]` gives `"533130"`.
- `plates = [0,0,0]` gives `"0"`.

## Constraints

- `1 <= plates.size() <= 20000`
- `0 <= plates[i] <= 10^9`

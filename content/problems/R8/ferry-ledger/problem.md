# Ferry Ledger

A single ferry must carry a line of crates across the bay, and the dock ledger fixes their order: crate `0` goes first, then crate `1`, and so on. Each day the ferry makes one crossing. It loads crates from the front of the line, in order, for as long as the total weight on board stays within its **capacity**, then sails. Crates are never split or reordered.

Given the crate weights `crates` and the number of `days` available, return the **smallest capacity** that gets every crate across within `days` crossings.

## Examples

- `crates = [3,1,4,1,5,9,2,6], days = 3` gives `14` (`[3,1,4,1,5]`, `[9,2]`, `[6]`; capacity 13 would need four crossings).
- `crates = [7,2,5,10,8], days = 2` gives `18` (`[7,2,5]`, `[10,8]`).
- `crates = [4,4,4], days = 3` gives `4` (one crate per crossing).
- `crates = [1000000000,1000000000], days = 1` gives `2000000000`.

## Constraints

- `1 <= crates.size() <= 100000`
- `1 <= days <= crates.size()`
- `1 <= crates[i] <= 10^9`

# Shard Order

A mirror in the ruins shattered into numbered shards. To rebuild it, the shards must be laid out in **non-decreasing** order of their numbers.

Given the array `shards`, return it sorted in non-decreasing order. Write the sort yourself: do not call `std::sort`, `std::stable_sort` or another library sort. Your sort must take `O(n log n)` time on **every** input, including inputs that are already sorted, reversed or full of equal values.

## Examples

- `shards = [5,2,9,1]` gives `[1,2,5,9]`.
- `shards = [3,3,1,3]` gives `[1,3,3,3]`.
- `shards = [-4,0,-4]` gives `[-4,-4,0]`.
- `shards = [8]` gives `[8]`.

## Constraints

- `1 <= shards.length <= 100000`
- `-10^9 <= shards[i] <= 10^9`

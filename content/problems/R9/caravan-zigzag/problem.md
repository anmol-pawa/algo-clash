# Caravan Zigzag

A caravan of camels is about to set off, and `loads[i]` is the height of the load on the `i`-th camel. For good balance on the ropes, the heights must go up and down in turn along the whole line:

`loads[0] < loads[1] > loads[2] < loads[3] > ...`

Every step must be **strict**: two camels next to each other may never carry loads of the same height.

Rearrange `loads` **in place** into such an order. The method returns nothing: the judge looks at `loads` after your call. Many orders can be correct, and **any valid one is accepted**. The input is always chosen so that at least one exists.

## Examples

- `loads = [1,2,3,4]` can become `[2,4,1,3]`. `[1,3,2,4]` is also accepted.
- `loads = [4,5,5,6]` can become `[5,6,4,5]`.
- `loads = [2,1,1]` becomes `[1,2,1]`, the only valid order.
- `loads = [7]` stays `[7]`.

## Constraints

- `1 <= loads.size() <= 100000`
- `0 <= loads[i] <= 10^9`
- at least one valid order exists

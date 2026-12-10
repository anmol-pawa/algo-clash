# Convoy Split

A convoy of `n` wagons waits on the quay in a fixed order, and wagon `i` carries `loads[i]` tonnes. Exactly `k` engines are available. Each engine pulls one **non-empty run of consecutive wagons**, and together the engines take every wagon, so the convoy is cut into exactly `k` groups without reordering anything.

An engine strains with the total load of its group. Cut the convoy so that the **heaviest group is as light as possible**. Several cuts can reach that best heaviest load; return the one whose first group has the most wagons, then, among those, whose second group has the most wagons, and so on.

Return the number of wagons in each group, in convoy order.

## Examples

- `loads = [7,2,5,10,8], k = 2` gives `[3,2]`: groups `[7,2,5]` and `[10,8]`, heaviest `18`. No cut does better.
- `loads = [4,1,1,4], k = 3` gives `[1,2,1]`: the heaviest group cannot go below `4`, and the first group cannot grow past one wagon without reaching `5`.
- `loads = [1,1,1,1,9], k = 4` gives `[2,1,1,1]`: the `9` alone sets the best load, the first group takes two wagons, and the later groups still need one wagon each.
- `loads = [0,0,0,0], k = 2` gives `[3,1]`.

## Constraints

- `1 <= k <= loads.size() <= 100000`
- `0 <= loads[i] <= 10^9`

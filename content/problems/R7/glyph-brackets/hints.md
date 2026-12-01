## Nudge
Whatever the bracketing, one operator is applied last. If you fix which one, what are the two smaller problems on either side of it?

## Approach
Split at every operator `k`: the left part is numbers `i..k`, the right part is numbers `k+1..j`. Solve both parts recursively and combine. There are only `n * (n + 1) / 2` contiguous ranges of numbers, so memoise the answer for each range `(i, j)`.

## Key insight
Keep the **minimum and the maximum** for every range, not a list of values. For `+` the extremes add, for `-` the new minimum is the left minimum minus the right maximum, and for `*` the extremes are among the four corner products, because a large negative times a large negative can be the largest product.

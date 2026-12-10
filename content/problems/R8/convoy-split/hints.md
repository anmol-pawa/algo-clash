## Nudge
First find the best heaviest load and forget the cut itself. If someone names a limit, can you check in one pass whether `k` engines are enough? Have you met that check before?

## Approach
Binary search on the limit between the heaviest wagon and the total load, with Ferry Ledger's greedy count of groups. Then build the cut with that limit: grow each group from the front while its load stays within the limit, **but stop early if the wagons left would be fewer than the groups still to fill**.

## Key insight
Any cut into fewer than `k` groups can be split further without raising the heaviest load, so "at most `k` groups" is the right feasibility test. When rebuilding, a longer front group never makes the rest harder (a shorter suffix never needs more groups), so taking each group as long as possible is both valid and exactly the requested tie-break. All sums are `long long`: the total reaches `10^14`.

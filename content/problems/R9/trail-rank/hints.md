## Nudge
How high could the rank possibly go for a guide with 5 caravans? Does it matter whether one of them had 5 wagons or 5 million?

## Approach
Line the caravans up from largest to smallest. If the caravan in position `r` (counting from 1) has at least `r` wagons, so do all the ones before it. How far down the line does that stay true? Once this works, ask whether you need a full sort.

## Key insight
The rank is at most `n`, so any caravan larger than `n` can be treated as exactly `n`. Now every size lies in `0..n`: count how many caravans have each size, then walk `r` down from `n`, adding `count[r]` to a running total. The first `r` whose total reaches `r` is the answer.

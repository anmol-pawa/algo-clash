## Nudge
Scanning to the right of every statue is about `5 * 10^9` comparisons at the largest size. Toppled Pillars counted all the pairs `heights[i] > heights[j]` with `i < j` in one merge sort. Here you need the same pairs, but grouped by the left element `i`. What would the merge have to remember so it can credit each pair to the right statue?

## Approach
Merge sort an array of **positions** (indices) ordered by height, rather than the heights themselves. Then, however far the sorting moves an element, you still know where it started. During each merge, whenever a left element is placed, add to its census the number of right elements that were placed before it.

## Key insight
When a left element `L` is placed, the right elements already placed, `order[mid, r)`, are exactly the right-half heights strictly below `L`'s height, because the right half is sorted and ties are taken from the left first. So `covered[order[l]] += r - mid`. Do not forget the left elements still waiting after the right half runs out: each of them gets `hi - mid`. Every pair `(i, j)` crosses the middle at exactly one level of the recursion, so it is counted exactly once.

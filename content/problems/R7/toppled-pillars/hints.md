## Nudge
Checking every pair is about `2 * 10^10` comparisons at the largest size. Split the array in half: every toppled pair lies entirely in the left half, entirely in the right half, or crosses the middle. Which of the three can you count without recursion?

## Approach
Count the pairs inside each half recursively, and sort each half on the way back up (merge sort). With both halves sorted, count the crossing pairs while you merge them: one pass with two pointers.

## Key insight
During the merge, when the right half's front element is strictly smaller than the left half's front element, it is also smaller than **every** element still waiting in the left half, because the left half is sorted. Add `mid - i` in one step, not 1. On a tie take the left element first, so equal heights are never counted. Keep the total in `long long`.

## Nudge
Checking every pair is about `2 * 10^10` comparisons at the largest size. As in Toppled Pillars, split the array in half: a shattering pair lies in the left half, in the right half, or crosses the middle. Recursion handles the first two. How fast can you count the crossing pairs if both halves are already sorted?

## Approach
Merge sort that returns a count. Before merging two sorted halves, walk them with two pointers: for each left value `a[i]` (in increasing order), move `j` forward through the right half while `a[i] > k * a[j]`. The pairs for `a[i]` are exactly `j - mid`, and `j` never has to move back. Then merge the halves by value as usual.

## Key insight
Count and merge in **two separate passes**. The inversion-count trick of counting inside the merge only works when the counting condition is the same as the sorting comparison; here it is `a[i] > k * a[j]`, so merging by that condition breaks the sort for `k > 1`. Compute `k * a[j]` in `long long`: `2^31 * 10^9` is about `2 * 10^18`, which fits in 64 bits but not 32. Do not divide `a[i]` by `k` instead: integer division drops the remainder.

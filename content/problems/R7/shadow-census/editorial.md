## Signals
"For each element, count the strictly smaller elements to its right" is the inversion count split up by left element: the total of the answer array is the inversion count. With `n` up to `10^5`, a scan per element is too slow, so pairs must be counted in bulk. The twist compared with a single total is bookkeeping: a sorting-based method moves elements around, but each count belongs to an original position.

## Brute force
For each `i`, scan `j > i`: O(n^2), about `5 * 10^9` checks. A plain binary search tree built from the right, where each node stores the size of its left subtree, answers each insertion in O(depth). It looks O(n log n), but on sorted or reverse-sorted input the tree becomes a path of depth `n`, so it is O(n^2). Inserting into a sorted `vector` with `insert` has the same quadratic shifting cost. A Fenwick tree over compressed heights or a self-balancing order-statistic tree are correct O(n log n) alternatives.

## Key insight
Merge sort sees every pair `i < j` exactly once, at the level where `i` and `j` are first split into the left and right half. In that merge both halves are sorted, so when a left element is placed, every right element that was placed before it is strictly smaller (equal ones wait, because ties go left), and every right element still waiting is not smaller. The number of right elements already placed, `r - mid`, is therefore exactly the number of crossing pairs for that left element at this level. To credit it to the right statue, sort an array of original positions keyed by height instead of the heights themselves.

## Optimal
Merge sort over positions:
1. `order = [0, 1, ..., n - 1]`, `covered` all zeros.
2. Sort `order[lo, hi)` recursively by `heights[order[x]]`.
3. Merge with pointers `l` (left) and `r` (right). If `heights[order[l]] <= heights[order[r]]`, add `r - mid` to `covered[order[l]]` and place `order[l]`; otherwise place `order[r]`.
4. Every left element still waiting after the right half is used up gets `hi - mid` (the same formula, since `r == hi`).
5. Copy the merged run back into `order`.

The recurrence is `T(n) = 2T(n/2) + O(n)`, so the time is O(n log n) by the Master theorem. The `order`, `covered` and buffer arrays take O(n) space, plus O(log n) for the recursion stack.

## C++ walkthrough
Keep `heights` read-only (`const vector<int>&` in the helper) and move only indices; that one decision is the difference between this and a plain inversion count. One shared buffer is allocated up front. The tie rule lives in a single character: `<=` in the merge comparison sends equal heights to the left first, so they are never counted. Counts stay in `int`: one statue covers at most `n - 1 < 2^31` others. `std::iota(order.begin(), order.end(), 0)` is an idiomatic way to fill the positions; a plain loop is equally clear.

## Common bugs
Sorting the heights and adding the count to slot `l`, which after the inner sorts no longer holds the statue that started there. Using `<` in the merge, which counts equal heights. Forgetting the left tail after the right half runs out (those elements are larger than the whole right half). Adding 1 per right element taken instead of crediting the left element. Building an unbalanced BST and assuming O(log n) depth; sorted inputs are exactly what interviewers try first.

## Follow-ups
Count larger elements to the left instead (mirror the array or flip the comparison). Count smaller elements to the right within distance `d` (a Fenwick tree over positions with a sliding window). Do it with a Fenwick tree over compressed values and compare the two approaches: which one extends to online updates? What changes if heights can be updated between queries?

## Similar problems
Count of Smaller Numbers After Self (LeetCode 315) is this problem. Count of Range Sum (LeetCode 327) and Create Sorted Array through Instructions (LeetCode 1649) use the same merge-sort or Fenwick counting. Toppled Pillars (R7) is the total of this census. Shattered Mirrors (R7) changes the pair condition.

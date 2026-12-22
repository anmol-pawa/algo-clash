## Signals
"Only three distinct values", "in place" and "one pass" together point to a **three-way partition**, often called the Dutch national flag. The same step sits inside quicksort: split an array into less than, equal to and greater than a pivot. Here the pivot is `1`.

## Brute force
Any comparison sort works, and a hand-written bubble or insertion sort is O(n^2): around 10^10 steps in the worst case for 100000 animals. `std::sort` would fit the time limit, but it ignores the one fact that makes the problem easy, that there are only three values, and it dodges what the interviewer is asking.

Counting is a real alternative: count the tags in one pass, then overwrite the array in a second. It is O(n) time and O(1) space. It needs two passes, and it only works because an animal *is* its tag. If each element carried other data, overwriting would destroy it, while swapping would not.

## Key insight
Keep an invariant with three borders. `[0, low)` is all `0`, `[low, mid)` is all `1`, `(high, end]` is all `2`, and `[mid, high]` is unknown. At the start everything is unknown; when `mid` passes `high` nothing is unknown and the array is sorted. Every step shrinks the unknown zone by exactly one.

## Optimal
Start with `low = mid = 0` and `high = n - 1`. While `mid <= high`, look at `line[mid]`:

1. `0`: swap it with `line[low]` and advance both `low` and `mid`.
2. `1`: it is already in the right zone, so advance `mid`.
3. `2`: swap it with `line[high]` and decrease `high`. Do not advance `mid`.

Each step removes one element from the unknown zone, so there are exactly n steps: O(n) time. Three indices are the only extra memory: O(1) space.

## C++ walkthrough
The parameter is `vector<int>&`, so changes reach the caller; a plain `vector<int>` would sort a copy and lose it. `swap(line[low++], line[mid++])` handles case 1: `line[low]` is either a `1` that has been checked, or the same element as `line[mid]` when there are no sheep yet, so advancing `mid` is safe. `high` is a signed `int` because it can reach `-1` (a line of only yaks); with `size_t` it would wrap round to a huge value.

## Common bugs
Advancing `mid` after swapping with the back: `[1,2,0]` then ends as `[1,0,2]`, because the `0` that arrived is never examined. Looping while `mid < high`, which leaves the last unknown element unchecked and fails on `[1,0]`. Using an unsigned `high`. Swapping with `line[high]` and forgetting to decrease `high`, which loops forever.

## Follow-ups
Is this partition stable? No: a swap can carry an animal past others with the same tag. How would you handle four herds in one pass? (A fourth border works, but one insertion then takes several swaps; counting sort scales better with the number of values.) Use the same loop with an arbitrary pivot to make quicksort fast on arrays full of equal values.

## Similar problems
Sort Colors (LeetCode 75) is the classic form. Kth Largest Element in an Array (LeetCode 215) uses the same three-way partition inside quickselect. Move Zeroes (LeetCode 283) is the two-zone version.

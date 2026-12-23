## Signals
"Up and down in turn" splits the positions into two groups: even indices are low and odd indices are high. Dividing values into a low group and a high group is a job for **sorting** or for finding the median. The word "strict" is the trap: with equal values, *which* low sits next to *which* high suddenly matters.

## Brute force
Trying every order takes O(n * n!) time. Picking the next largest load by scanning the line each time is correct but O(n^2), about 10^10 steps for 100000 camels.

## Key insight
Sort, give the smaller half to the even indices and the larger half to the odd ones, and deal out **both halves from the top down**. Every pair of neighbours then comes from places at least `n / 2` apart in the sorted order, too far for one value to reach.

## Optimal
Let `S` be the sorted loads.

1. The smaller half is `S[0..(n-1)/2]`; it has one more value than the larger half when `n` is odd.
2. Fill indices 0, 1, 2, ... in turn from the end of the smaller half and the end of the larger half, moving down each time.

Why every step is strict: write `m = n / 2`, rounded down. In this deal a high load `S[k + m]` has the low load `S[k]` on its left and `S[k - 1]` on its right. So each step compares two values at least `m` places apart in `S`, with the high one never smaller. Suppose some `S[k]` and `S[k + m]` were equal. Then one value `v` would fill at least `m + 1` places in `S`.

- In a valid order, no two equal loads are neighbours, so a value appears at most `n / 2` times, rounded up. For even `n` that is `m`: a contradiction.
- For odd `n` it is exactly `m + 1`, and `v` must then hold every even index. All other loads are higher, so `v` fills `S[0..m]` and nothing else. But the left-hand pairs start at `k = 1`, and `S[1 + m]` is not `v`: a contradiction again.

The right-hand pairs are `m + 1` places apart. Equality there would need `m + 2` copies, which is never possible. So whenever a valid order exists, this method finds one.

Sorting dominates: O(n log n) time. The sorted copy uses O(n) space.

## C++ walkthrough
The method is `void` and takes `vector<int>&`, so the answer is written into `loads` itself; the values are read from the sorted copy. `(n - 1) / 2` is the last index of the smaller half for both even and odd `n`. `low--` and `high--` use the current index and then move down. After the final step an index can be `-1`, which is fine for a signed `int` that is not used again.

## Common bugs
Dealing the halves from the bottom up: `[4,5,5,6]` becomes `[4,5,5,6]`, with the two 5s side by side. Using the one-pass neighbour swap, which solves the easier version where equal neighbours are allowed. Starting with a high load. Giving the extra value to the larger half when `n` is odd. Writing into `loads` while still reading from it.

## Follow-ups
Can the sort go? (Yes. `nth_element` finds the median in O(n) on average. A three-way partition around it, as in Three Herds, then groups the larger, equal and smaller loads, and the same deal works, because the order inside the larger and smaller groups does not matter.) And O(1) extra space? (Run that partition through an index mapping that visits the odd positions first and then the even ones. It is short but hard to get right, so explain it before writing it.) What if equal neighbours were allowed? (One pass, swapping each neighbouring pair that goes the wrong way, is enough.)

## Similar problems
Wiggle Sort II (LeetCode 324) is the classic form. Sort Colors (LeetCode 75), Three Herds in this region, supplies the partition for the linear version. Reorganize String (LeetCode 767) also keeps equal items apart, by placing the most frequent one first.

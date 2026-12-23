## Signals
"Next to each other along the road" means neighbours in **sorted order**, so sorting is the obvious first idea. Two details push further: the statement asks for linear time, and the positions go up to 10^9, so an array with one slot per position is far too large. Asking for one number about the sorted order, rather than the order itself, is the hint that a full sort does more work than needed. That is the setting for **buckets**.

## Brute force
For each well, scan all the others for the nearest one further along: O(n^2), about 10^10 steps for 100000 wells. Sorting and comparing neighbours takes O(n log n) and passes comfortably. Say so in an interview, write it if time is short, and then offer the linear version.

## Key insight
The average gap gives a floor for the largest one. If buckets are no longer than that floor, the answer can never hide inside a bucket, so the order of the wells within a bucket does not matter.

## Optimal
Let `first` and `last` be the smallest and largest positions.

1. The `n - 1` gaps between neighbours add up to `last - first`. Their maximum is at least the average, and it is a whole number, so it is at least `width = ceil((last - first) / (n - 1))`.
2. Cut the road into sections of length `width` starting at `first`. A well belongs to section `(well - first) / width`. For each section keep only its lowest and highest well.
3. Two wells in one section differ by at most `width - 1`, which is less than the answer. So the longest stretch starts at the highest well of some section and ends at the lowest well of the next **non-empty** section.
4. Walk over the sections once, remembering the highest well so far, and take the largest difference.

There are at most `n` sections, because `width * (n - 1) >= last - first`. Finding the ends, filling the sections and walking over them are one pass each, so the time is O(n). The two arrays use O(n) space.

This does not contradict the O(n log n) lower bound for sorting. That bound covers algorithms that only compare elements; dividing a position to get an index is not a comparison, and the wells inside a section are never put in order.

## C++ walkthrough
`minmax_element` returns a pair of iterators, and the structured binding names both. The early return for `first == last` also prevents a division by zero, since `width` would be `0`. `(a + b - 1) / b` is the integer way to round `a / b` up; here `b` is `n - 1`, which gives the `+ n - 2`. The sum stays near 10^9 + 10^5, inside `int`; if positions could reach `INT_MAX` it would need `long long`. `INT_MAX` in `lowest` marks an empty section, which is safe because no position can be that large.

## Common bugs
Comparing neighbours in the given list instead of along the road. Comparing each section only with the one directly after it: a long stretch usually crosses empty sections, so carry the last highest well over them. Rounding `width` down: the last well can then fall outside the array, and forcing it into the final section can bury the answer inside that section. Forgetting that all wells may share one spot, which divides by zero.

## Follow-ups
Could radix sort do it? (Yes. Positions fit in 30 bits, so three stable counting passes of 10 bits each sort them in linear time, and neighbours can then be compared directly. It is a good second answer.) What if the interviewer wants the two wells, not the distance? (Store the pair whenever the maximum improves.) What about the *smallest* gap? (Buckets of this length do not help, because the smallest gap can sit inside one. Sorting is the usual answer.)

## Similar problems
Maximum Gap (LeetCode 164) is the classic form. Trail Rank in this region also swaps a sort for counting, by capping the values instead of grouping them. Top K Frequent Elements (LeetCode 347) uses buckets indexed by frequency.

## Signals
Three ordering rules are stacked on top of each other: a given list, then a frequency, then a value to break ties. That is a **multi-level sort key**. "How many animals share a brand" means counting first, and values up to 10^9 mean counting in a hash map, not in an array.

## Brute force
For each called brand, scan all the animals and copy the matches. Then repeatedly recount the remaining herds to find the next largest. With up to 100000 called brands and 200000 animals, the first part alone is quadratic, about 2 * 10^10 steps.

## Key insight
Order **herds**, not animals. A herd is fully described by its brand and its size, so once the sizes are counted, the called herds need no sorting at all: the list already gives their order. Only the uncalled herds are sorted, by size descending and then brand ascending.

## Optimal
Let `n` be the total length of the two input arrays.

1. Count the animals of each brand in a hash map.
2. Walk through `called`. If a brand is in the map, write it out as many times as its count and erase it.
3. What remains in the map is exactly the uncalled herds. Copy them into a vector and sort by larger size, then smaller brand.
4. Write each of those herds out.

No two herds share a brand, so the two sort rules never leave a tie: the answer is unique and stability does not matter.

Counting and writing take O(n) expected time, and sorting at most `n` herds makes the total O(n log n). The map, the vector and the result use O(n) space.

## C++ walkthrough
`find` is used in place of `herdSize[brand]` when walking through `called`: `operator[]` would insert a zero-sized herd for every brand that has no animals here. `entry.insert(entry.end(), count, value)` appends `count` copies. `vector<pair<int, int>> rest(herdSize.begin(), herdSize.end())` copies the map's entries directly, since a `pair<const int, int>` converts to a `pair<int, int>`; the entries cannot be sorted inside the map, which has no order of its own.

The comparator follows the usual shape for several levels: if the first key differs, decide by it; otherwise move to the next key. Every line uses a strict `<` or `>`, so two equal items never each claim to come first.

## Common bugs
Sorting the remaining herds by brand alone, which is what the well-known version of this problem asks for. Sorting `(size, brand)` pairs in descending order, which reverses the tie-break too (storing the size negated and sorting ascending fixes that). Sorting the animals by size only, so two herds of equal size end up interleaved. Subtracting in a comparator (`return a.second - b.second`), a habit from other languages: in C++ any non-zero result converts to `true`, so the comparator is not a valid order.

## Follow-ups
Can the logarithm go? (Partly. Herd sizes are at most `n`, so herds can be bucketed by size in O(n), but each bucket still needs its brands in order; a radix sort on the brands first, followed by a stable counting sort on size, makes the whole thing linear.) Only the first `k` uncalled herds are needed? (Use `partial_sort`, or a heap of size `k`, for O(m log k) over `m` herds.) What if the list changes often but the animals do not? (Keep the herds sorted once, and for each new list write the called herds, then walk the sorted herds and skip the called ones.)

## Similar problems
Relative Sort Array (LeetCode 1122) has the same first rule but sorts the rest by value, within a small range that suits counting sort. Sort Array by Increasing Frequency (LeetCode 1636) and Top K Frequent Words (LeetCode 692) practise the frequency-then-value comparator. Parade Order in this region is the letter version.

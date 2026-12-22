## Signals
A list that dictates the order is a **custom sort key**: a letter's rank is its place in `order`, not its place in the alphabet. Two more phrases matter. "Not listed follow at the back" says what rank a missing letter gets, and "same relative order" is the definition of a **stable** sort.

## Brute force
Swap neighbours that are in the wrong order until nothing moves. It is correct, and stable as well, but it takes O(n^2) steps: about 5 * 10^9 comparisons for 100000 marchers.

## Key insight
There are only 26 different letters, and two marchers from the same clan are interchangeable. So the listed part of the answer is fully described by a tally, with nothing to compare. The unlisted part is not interchangeable, but it needs no sorting: it is `parade` with the listed letters removed.

## Optimal
1. Tally the letters of `parade`.
2. For each clan in `order`, append its letter as many times as the tally says, and mark the clan as listed.
3. Scan `parade` again and append every letter that is not marked.

Each marcher is appended exactly once: in step 2 if the clan is listed, in step 3 if it is not. Step 3 reads from left to right, so the arrival order survives.

The two scans and the 26-letter tally take O(n) time. The result takes O(n) space; beyond it, only two fixed arrays of 26 are used.

## C++ walkthrough
`array<int, 26> marchers{}` needs the braces: without them the counts start out as garbage. `result.append(count, letter)` appends `count` copies, and a count of 0 is fine, which covers listed clans with no marchers. Mind the argument order, count first; swapped, it still compiles, because `char` and integer types convert into each other. `reserve` avoids regrowing the string.

The comparator version is also O(n log n) and perfectly acceptable: fill a `place` table with 26, set the listed letters to their index, and call `stable_sort` comparing `place[a - 'a'] < place[b - 'a']`.

## Common bugs
Calling `std::sort` in that comparator version. Unlisted letters all compare as equal, and `std::sort` is free to shuffle equal elements. Small tests often hide this, because common library implementations switch to insertion sort, which is stable, for short ranges. Leaving missing letters at rank 0, so that they mix with the first listed clan. Emitting the unlisted letters from the tally, which puts them in alphabetical order. Calling `order.find` inside the comparator is not wrong, but it repeats a scan for each comparison that a table answers at once.

## Follow-ups
What if the alphabet were all of Unicode, or arbitrary strings? (Replace the arrays with an `unordered_map` from key to rank; the method stays the same.) What if `parade` is too long for memory? (The listed part needs only the tally. Write the unlisted letters straight to a temporary file while counting, then output the listed part followed by that file.) How would you make an unstable sort stable? (Attach the original index to each item and use it as the last tie-break.)

## Similar problems
Custom Sort String (LeetCode 791) accepts any order for the unlisted letters; here the rule makes the answer unique. Relative Sort Array (LeetCode 1122) does the same with numbers, and Corral Call in this region adds a frequency rule. Verifying an Alien Dictionary (LeetCode 953) uses the same rank table to check an order.

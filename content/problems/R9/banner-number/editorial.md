## Signals
"Arrange the pieces to get the largest result" is a sorting problem in disguise, and the question is *what order*. The clue is that neither numeric order nor text order is right on its own: whether `a` should precede `b` depends on both of them together. That calls for a **custom comparator**.

## Brute force
Try all n! orders and keep the best string. That is hopeless beyond about ten plates. Using the right comparison in a double loop is correct but still O(n^2): around 2 * 10^8 string comparisons for 20000 plates.

## Key insight
Take any arrangement and look at two neighbours `a`, `b`. Swapping them leaves everything before and after unchanged, so the whole number improves exactly when `ba > ab`. An arrangement with no improving neighbour swap is one sorted by the rule "`a` before `b` if `ab > ba`".

That argument needs the rule to be a consistent order. Let `|a|` be the number of digits of `a`. As numbers, `ab > ba` means `a * 10^|b| + b > b * 10^|a| + a`, which rearranges to `a / (10^|a| - 1) > b / (10^|b| - 1)`. So every plate has a single fixed score, and the rule compares scores. Comparing scores is transitive, so sorting is safe, and plates with equal scores (such as `8` and `88`) can hang in either order without changing the result.

## Optimal
1. Convert each number to a string.
2. Sort with the comparator `a + b > b + a`.
3. If the first string is `"0"`, return `"0"`. Otherwise join the strings.

A plate has at most 10 digits, so one comparison costs a constant amount of work and the sort takes O(n log n) time. (With plates of up to L digits it would be O(n L log n).) The strings take O(n) space.

## C++ walkthrough
The lambda takes `const string&` so that comparisons do not copy the plates; `a + b` still builds a temporary string, which is fine at this size. It uses `>`, not `>=`. `std::sort` requires a **strict weak ordering**: `comp(x, x)` must be false. With `>=`, equal plates each claim to come first, which is undefined behaviour and can read past the ends of the array. `parts.front() == "0"` is enough for the zero check, because `0` has the lowest score of all: if it comes first, nothing else is there.

## Common bugs
Sorting by value (`45` before `9`). Sorting the strings in plain descending order, which puts `30` before `3` and gives `303` instead of `330`. Returning `"000"` when every plate is zero. Writing the comparator with `>=`. Converting the joined result back to an integer, which overflows after a couple of plates.

## Follow-ups
Return the *smallest* number instead. (Reverse the comparator, then take care of leading zeros: the smallest non-zero lead has to come first if the result may not start with `0`.) Can you compare two plates without building strings? (Yes, compare the two concatenated values as 64-bit unsigned integers, or `__int128`; two 10-digit plates overflow a signed `long long`.) Prove the comparator is transitive: interviewers do ask, and the score above is the short proof.

## Similar problems
Largest Number (LeetCode 179) is this problem. Reorder Data in Log Files (LeetCode 937) and Custom Sort String (LeetCode 791) are gentler comparator exercises. Queue Reconstruction by Height (LeetCode 406) also turns on choosing the right sort key.

## Signals
"Every way to place parentheses" means: pick the operator that runs last, solve the left and right sides, and combine. That is divide and conquer over split points. The sides are always contiguous ranges of numbers, so there are only O(n^2) distinct subproblems even though there are Catalan-many bracketings. And the question asks for two numbers, the smallest and the largest, not for the whole list of values.

## Brute force
Recursively list every value: for each operator, combine every left value with every right value. With 18 numbers that is Catalan(17) = 129,644,790 values for the full expression alone, and the lists for the large sub-ranges are just as long. A memo keyed on the substring removes repeated recursion but not the list sizes, so this still runs out of time and memory. It is the right answer to the list version of this problem (where the output itself is that large), and it makes a good stress-test oracle for small inputs.

## Key insight
To know the extremes of `A op B` you only need the extremes of `A` and of `B`. For `+`, `min = minA + minB` and `max = maxA + maxB`. For `-`, `min = minA - maxB` and `max = maxA - minB`. For `*`, fix `b`: `a * b` is linear in `a`, so its extremes over `A` are at `minA` or `maxA`; the same holds for `b`. So the extremes of the product are among the four corners `minA*minB`, `minA*maxB`, `maxA*minB`, `maxA*maxB`. All four are achievable values, so nothing outside the true range sneaks in.

## Optimal
Memoised recursion (interval DP) on ranges of numbers:
1. Tokenise into `nums[0..n-1]` and `ops[0..n-2]`, where `ops[k]` sits between `nums[k]` and `nums[k+1]`.
2. `solve(i, j)`: if `i == j`, both extremes are `nums[i]`. Otherwise, for every split `k` in `[i, j)`, combine the extremes of `(i, k)` and `(k+1, j)` with `ops[k]` and keep the overall minimum and maximum.
3. Store both extremes for `(i, j)` so each range is solved once. Return the pair for `(0, n-1)`.

There are O(n^2) ranges and each tries O(n) splits with O(1) work, so the time is O(n^3) and the memo takes O(n^2) space. With 18 numbers that is under a thousand range-split steps instead of 129 million values.

## C++ walkthrough
Parse multi-digit numbers with an inner `while (isdigit(...))` loop, building `value = value * 10 + digit`. The two tables `low_` and `high_` plus a `done_` flag hold the memo; a member function keeps the recursion readable. Use `long long` for every value: nine 99s multiplied together already pass 10^17. The bound in the constraints, `prod(x + 1) <= 10^18`, guarantees every achievable value fits, because `|value| <= prod(x + 1) - 1` holds for one number and is preserved by `+`, `-` and `*`. The four-corner products are themselves achievable values, so they are covered by the same bound. The recursion depth is at most `n`, which is tiny here. The same tables can be filled bottom-up by range length if you prefer loops.

## Common bugs
Keeping only the maximum per range and assuming the largest product is largest times largest: in `0-7*0-7` the maximum, 49, is `(0-7)*(0-7)`, the product of two minimums. Forgetting that `-` swaps which extreme of the right side you need. Reading one character per number, so `12` becomes `1`. Storing values in `int`. Dropping the memo: without it, the same ranges are re-solved an exponential number of times. Returning the whole list of values when only the extremes are asked for.

## Follow-ups
Return the full sorted list of values (now the output itself is Catalan-sized, so plain divide and conquer with memoised lists is optimal for the output). Count how many bracketings reach each value. Add division: the corner argument breaks when the divisor range contains 0. Fill the table bottom-up by interval length and compare with Burst Balloons, which has the same "last operation splits the range" shape.

## Similar problems
Different Ways to Add Parentheses (LeetCode 241) lists every value of every bracketing. Burst Balloons (LeetCode 312) and Minimum Score Triangulation of Polygon (LeetCode 1039) use the same interval DP over split points. Maximum Product Subarray (LeetCode 152) is the other classic where you must carry the minimum to get the maximum.

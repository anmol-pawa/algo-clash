## Nudge
Try just two plates, `3` and `30`. Which order is better, and how did you decide? You did not compare 3 with 30.

## Approach
Turn the numbers into strings and sort them with a custom comparator, then join them. The comparator should answer one question about two plates `a` and `b`: which should hang first?

## Key insight
Put `a` before `b` exactly when `a + b > b + a` as strings. Both sides have the same length, so text order is the same as numeric order. Finish with the special case: if the first plate after sorting is `"0"`, every plate is `0`, so return `"0"`.

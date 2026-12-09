## Nudge
Read the chart the way the surveyors wrote it: row 0 left to right, then row 1, and so on. What kind of list do you get? Could you search that list without ever building it?

## Approach
Number the cells `0` to `m * n - 1` in reading order. Cell `k` is `chart[k / n][k % n]`, where `n` is the number of **columns**. Run one ordinary lower-bound binary search over `[0, m * n)` and convert the final index back to `[row, col]`.

## Key insight
Because each row starts above where the previous one ended, the whole grid is a single sorted array in disguise, so one binary search over `m * n` cells costs `O(log(m * n))`. Divide and take the remainder by the column count, never the row count. The top-right staircase walk is the right tool only when rows and columns are sorted separately; here it costs `O(m + n)` per query.

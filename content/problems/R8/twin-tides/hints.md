## Nudge
Split the pooled readings into a left half and a right half of the right sizes. If you decide how many of the left-half readings come from `east`, how many must come from `west`? What has to be true at the two cuts for the split to be the real sorted split?

## Approach
Let `leftSize = (i + j + 1) / 2`. Choose `x` readings from the east prefix and `leftSize - x` from the west prefix for the left half. The split is correct when `east[x-1] <= west[y]` and `west[y-1] <= east[x]` (with `y = leftSize - x`). If the east value just left of its cut is too big, `x` is too large; if the west value is too big, `x` is too small. That is a binary search on `x`. Search the shorter prefix so `y` never leaves its range.

## Key insight
Once the cut is right, the median needs only four values next to the cuts: the larger of the two left values (odd total) or its average with the smaller of the two right values (even total). Use the smallest and largest `int` for a side that has no value next to its cut, and average in `double`.

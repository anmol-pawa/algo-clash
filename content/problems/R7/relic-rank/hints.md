## Nudge
After sorting, the answer is just one index. Do you need the elements on either side of that index to be in order, or only on the correct side?

## Approach
Pick a pivot and partition: smaller values to the left, larger to the right. Now you know exactly which positions the pivot occupies. If the target index (`n - k` in ascending order) is to the left, repeat on the left part only; if it is to the right, repeat on the right part only. Choose the pivot at random.

## Key insight
Use a **three-way** partition (`< pivot`, `== pivot`, `> pivot`). With a plain two-way partition, an array of equal values only shrinks by one element per round and quickselect becomes quadratic. Recursing into one side is a tail call, so a `while` loop with `lo` and `hi` does it in O(1) extra space.

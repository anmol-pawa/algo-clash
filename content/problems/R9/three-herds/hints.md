## Nudge
There are only three possible values. Where must every `0` end up, and where must every `2` end up? You can settle both ends of the line at the same time.

## Approach
Keep four zones in the array: goats at the front, then sheep, then animals you have not looked at, then yaks at the back. Three indices mark the borders. Look at the first unknown animal and move it into the right zone with at most one swap.

## Key insight
Swapping a `0` to the front brings back an animal you have already checked, so you can move on. Swapping a `2` to the back brings in an animal you have **never seen**, so `mid` must not advance. The loop runs while `mid <= high`, because `high` itself is still unknown.

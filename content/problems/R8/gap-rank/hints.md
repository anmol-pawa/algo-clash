## Nudge
There can be about five billion pairs, so you cannot list the gaps. Turn the question around: given a distance `d`, how many pairs are at most `d` apart? What does that count do as `d` grows?

## Approach
Sort the marks. Binary search on `d` from `0` to the full spread for the smallest `d` with at least `k` pairs within `d`. Count those pairs with a sliding window: for each right end, move the left end forward while the window is wider than `d`; every mark inside the window pairs with the right end.

## Key insight
The count is non-decreasing in `d`, and the smallest `d` that reaches `k` is a real gap (if no pair were exactly `d` apart, `d - 1` would reach `k` too). On sorted marks the left end of the window only moves forward, so each count is O(n). The count can exceed `2^31`, so keep it in `long long`.

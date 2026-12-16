## Nudge
Each answer from `isFlooded` is yes or no, and the answers along the chest run no, no, ..., yes, yes. How many charts can still be the first flooded one after one question? After `k` questions?

## Approach
Keep a range `[lo, hi]` that must contain the answer, starting at `[1, n]`. Ask about a chart in the middle: if it is flooded, the answer is that chart or earlier; if it is dry, the answer is later. Stop when the range is a single chart.

## Key insight
You already know chart `hi` is flooded, so never ask about it. Use `while (lo < hi)`, `mid = lo + (hi - lo) / 2` (which is always below `hi`), then `hi = mid` on yes and `lo = mid + 1` on no. Each question at least halves the range (rounding up), so `ceil(log2 n)` questions are enough, and the `lo + (hi - lo) / 2` form never overflows near `2^31`.

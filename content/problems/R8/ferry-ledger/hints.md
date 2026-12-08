## Nudge
Forget the minimum for a moment. If someone hands you a capacity, can you tell in one pass over the crates whether `days` crossings are enough? What happens to the answer of that check when the capacity grows?

## Approach
Write `crossingsNeeded(capacity)`: load each crate onto the current crossing if it fits, otherwise start a new crossing. Bigger capacities never need more crossings, so the yes/no answer flips from "no" to "yes" exactly once as the capacity grows. Binary search for the flip between the heaviest crate and the total weight.

## Key insight
Binary search on the **answer**, not on the array. The search range is `[max crate, sum of crates]`: below the heaviest crate nothing works, and at the total one crossing is enough. The total reaches about `10^14`, so the bounds, `mid` and the running load must all be `long long`.

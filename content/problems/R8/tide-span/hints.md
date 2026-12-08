## Nudge
A plain binary search stops at *some* index that holds `h`. If the whole log is one long run of `h`, how far might you have to walk from there to reach the ends of the run, and how many queries are there?

## Approach
Run two separate binary searches per query. The first finds the smallest index whose reading is `>= h`. If that index is past the end or does not hold `h`, the answer is `[-1, -1]`. Otherwise the second finds the smallest index whose reading is `> h`, and the run ends one step before it.

## Key insight
Do not stop when `readings[mid] == h`. Keep searching with the half-open template `while (lo < hi)`: everything left of `lo` fails the test, everything from `hi` on passes it, and `lo == hi` is the boundary. Changing `<` to `<=` in the test moves the boundary from "first `>= h`" to "first `> h`". These are `std::lower_bound` and `std::upper_bound`.

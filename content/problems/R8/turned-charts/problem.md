# Turned Charts

The bay's depth markers were catalogued in strictly increasing order. Then a clumsy clerk cut the catalogue at some point and moved the front part to the back, so it now reads, for example, `[40,55,70,5,12,31]` instead of `[5,12,31,40,55,70]`. The cut may also have been at position zero, leaving the catalogue unchanged. All marker values are distinct.

Given the turned catalogue `marks` and a list of `queries`, return an array whose entry `j` is the index of `queries[j]` in `marks`, or `-1` if that value is not in the catalogue.

There are many queries. Answer each one in `O(log n)`.

## Examples

- `marks = [40,55,70,5,12,31], queries = [12,40,6]` gives `[4,0,-1]`.
- `marks = [5,12,31], queries = [31,5]` gives `[2,0]` (no rotation).
- `marks = [9,2], queries = [2,9,3]` gives `[1,0,-1]`.
- `marks = [8], queries = [8,7]` gives `[0,-1]`.

## Constraints

- `1 <= marks.size() <= 100000`; the values are distinct and form a rotation of a strictly increasing array
- `0 <= queries.size() <= 100000`
- `-10^9 <= marks[i], queries[j] <= 10^9`

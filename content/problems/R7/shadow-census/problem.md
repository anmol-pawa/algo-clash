# Shadow Census

At sunset each statue in the ruined avenue casts its shadow eastward, and the shadow covers every statue to its east that is strictly shorter than it. The Mirror Wraith wants a census: for every statue, how many statues does its shadow cover?

Given `heights`, where `heights[i]` is the height of the statue at position `i` (positions run west to east), return an array `covered` of the same length where `covered[i]` is the number of positions `j > i` with `heights[j] < heights[i]`. Statues of equal height do not cover each other.

## Examples

- `heights = [5,2,6,1]` gives `[2,1,1,0]`: the 5 covers 2 and 1, the 2 covers 1, the 6 covers 1.
- `heights = [1,2,3]` gives `[0,0,0]`.
- `heights = [4,4,1]` gives `[1,1,0]`: the two 4s do not cover each other.
- `heights = [-3]` gives `[0]`.

## Constraints

- `1 <= heights.length <= 100000`
- `-10^9 <= heights[i] <= 10^9`

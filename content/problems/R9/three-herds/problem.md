# Three Herds

On the Sorting Steppes, three herds have wandered into one long line. Every animal wears a tag: `0` for a goat, `1` for a sheep and `2` for a yak. The gate at the front of the line needs all the goats first, then all the sheep, then all the yaks.

Given the array `line` of tags, rearrange it **in place** into that order. The method returns nothing: the judge looks at `line` after your call. Do not call a library sort. Aim for a **single pass** over the line with only a constant amount of extra memory.

## Examples

- `line = [2,0,1]` becomes `[0,1,2]`.
- `line = [1,2,0,2,1,0]` becomes `[0,0,1,1,2,2]`.
- `line = [1,0]` becomes `[0,1]`.
- `line = [2,2,2,2]` stays `[2,2,2,2]`.

## Constraints

- `1 <= line.size() <= 100000`
- `line[i]` is `0`, `1` or `2`

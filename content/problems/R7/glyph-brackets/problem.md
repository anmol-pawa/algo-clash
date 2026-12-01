# Glyph Brackets

A sealed door in the ruins shows a row of number glyphs joined by `+`, `-` and `*`, with no brackets. The door opens for whoever names the full range of values the row can take: you may insert parentheses any way you like (every bracketing that fully groups the expression into binary operations counts), and each bracketing gives one value.

Given the string `expression`, return a two-element array `[smallest, largest]`: the smallest and the largest value over all bracketings. Normal precedence does not apply; only the brackets decide the order.

## Examples

- `expression = "2*3-4"` gives `[-2,2]`: `(2*3)-4 = 2` and `2*(3-4) = -2`.
- `expression = "5-1-1"` gives `[3,5]`: `(5-1)-1 = 3` and `5-(1-1) = 5`.
- `expression = "3-2*4+1"` gives `[-7,5]`: for example `3-(2*(4+1)) = -7` and `(3-2)*(4+1) = 5`.
- `expression = "12+7"` gives `[19,19]`.
- `expression = "7"` gives `[7,7]`: a single number has one bracketing.

## Constraints

- `expression` consists of digits and the characters `+`, `-` and `*`, with no spaces.
- It holds between 1 and 18 numbers, each a non-negative integer from `0` to `99` written without leading zeros, with exactly one operator between neighbours (no unary minus).
- If the numbers are `x1, ..., xn`, then `(x1 + 1) * ... * (xn + 1) <= 10^18`. This guarantees that every value of every sub-expression fits in a signed 64-bit integer.

## Nudge
Multiplying `|n|` times is about two billion steps. If you already knew `base^(n/2)`, how many more multiplications would you need for `base^n`?

## Approach
Recurse on the exponent: `x^e = (x^(e/2))^2` when `e` is even, and the same times `x` when `e` is odd, with `x^0 = 1`. Compute `x^(e/2)` **once** and square it. For a negative `n`, first replace the base by its inverse `base^(P-2)` and use `|n|`.

## Key insight
`|n|` does not fit in an `int` when `n = -2^31`, so copy `n` into a `long long` before you negate it. Normalise a negative base with `(base % P + P) % P`, because C++ `%` keeps the sign. The recursion depth is about 31, so the call stack is never a concern.

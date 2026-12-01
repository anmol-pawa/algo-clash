## Signals
An exponent that can reach `2^31` in size rules out one multiplication per step: you need roughly `log2 |n|` steps, which is the halving recursion of fast exponentiation. A negative exponent means division, and division modulo a prime means multiplying by an inverse. A 32-bit `int` exponent whose range includes `-2^31` is the classic trap: its absolute value does not fit.

## Brute force
Multiply `|n|` times (after inverting the base when `n < 0`): O(|n|) time, about 2 * 10^9 modular multiplications in the worst case, several seconds. Computing the inverse by multiplying `P - 2` times is another 10^9 steps. Both are fine for small exponents and are what the stress test compares against (with the inverse taken by the extended Euclidean algorithm instead).

## Key insight
`x^e` splits in half: `x^e = (x^(e/2))^2` for even `e` and `x * (x^(e/2))^2` for odd `e`. Each level halves the exponent, so there are about `log2 e + 1` levels, and each level does at most two multiplications. The recursion is an induction on `e`: if the call for `e/2` is correct, squaring (and one extra factor for odd `e`) is correct for `e`, and `e = 0` is the base case.

For negative `n`: `x^n = (x^-1)^|n|`, and Fermat's little theorem gives `x^-1 = x^(P-2) mod P` for prime `P` when `x` is not a multiple of `P`. That inverse is itself one fast power.

## Optimal
1. `b = (base % P + P) % P`, so `b` is in `[0, P)`.
2. `e = (long long)n`. If `e < 0`, set `b = power(b, P - 2)` and `e = -e`.
3. `power(b, e)`: return 1 when `e == 0`; otherwise `half = power(b, e / 2)`, `sq = half * half % P`, and return `sq * b % P` if `e` is odd, else `sq`.

Time O(log |n|) (about 31 levels for the answer plus about 30 for the inverse), space O(log |n|) for the recursion stack. An iterative square-and-multiply loop over the bits of `e` does the same work in O(1) space.

## C++ walkthrough
`power` takes and returns `long long`. Both factors of every product are below `P ≈ 10^9`, so the product is below `10^18 < 2^63`, and `% P` after each multiplication keeps it there. The single call `power(b, e / 2)` stored in `half` is the whole trick: writing `power(b, e / 2) * power(b, e / 2)` looks the same but makes two calls per level, `2^31` calls in total. The widening `const long long e = n;` happens **before** the negation, so `-e` is computed in 64 bits.

## Common bugs
Negating `n` while it is still an `int` (`-INT_MIN` overflows and stays negative); `abs(n)` has the same problem. Leaving a negative base negative (`-7 % P` is `-7` in C++), which produces negative answers. Treating an ebb like a surge (ignoring the sign). Two recursive calls per level, which is linear, not logarithmic. Multiplying in `int`, which overflows long before `% P`.

## Follow-ups
Do it iteratively: square the base and halve the exponent each step, multiplying the result in when the low bit is set. Why must `P` be prime for `b^(P-2)` to be the inverse, and what do you use for a non-prime modulus (the extended Euclidean algorithm, when `gcd(b, m) = 1`)? With real numbers instead of a modulus (LeetCode's version), the same recursion works on `double`, and negative `n` becomes `1 / x^|n|`. Fast exponentiation also powers matrices: Fibonacci in O(log n).

## Similar problems
Pow(x, n) (LeetCode 50) is the floating-point version of this problem. Super Pow (LeetCode 372) applies the same halving to a huge exponent given as digits. Echo Chamber (R0) is the warm-up with a non-negative exponent.

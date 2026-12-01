# Rune Surge

A ruin rune holds a power of `1`. Each **surge** multiplies its power by `base`; each **ebb** divides its power by `base`. You are given `base` and a signed count `n`: a positive `n` means `n` surges, a negative `n` means `-n` ebbs, and `n = 0` leaves the power at `1`. In other words, the final power is `base` raised to the integer power `n`.

The numbers get huge, so report the power modulo the prime `P = 1000000007`, as a value in `0..P-1`. Dividing by `base` modulo `P` means multiplying by its **modular inverse**: the unique `v` in `1..P-1` with `base * v ≡ 1 (mod P)`. Because `P` is prime and `base` is not a multiple of `P`, that inverse is `base^(P-2) mod P`.

`n` can be as large as `2^31 - 1` in size, so repeating one multiplication per surge is far too slow. Aim for `O(log |n|)` multiplications.

## Examples

- `base = 3, n = 4` gives `81`.
- `base = 2, n = 10` gives `1024`.
- `base = 2, n = -1` gives `500000004`, because `2 * 500000004 = 1000000008 ≡ 1 (mod P)`.
- `base = -2, n = 3` gives `999999999`, which is `-8` taken into `0..P-1`.
- `base = 0, n = 0` gives `1` (zero surges leave the power untouched).

## Constraints

- `-10^9 <= base <= 10^9`
- `-2^31 <= n <= 2^31 - 1` (`n` is a 32-bit `int`)
- If `n < 0` then `base != 0`

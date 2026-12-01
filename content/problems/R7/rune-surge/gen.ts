import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const INT_MIN = -2147483648;
const INT_MAX = 2147483647;
const pair = (base: number, n: number) => [String(base), String(n)];
const nonZero = (r: Rng, lo: number, hi: number) => {
  const v = r.int(lo, hi);
  return v === 0 ? 1 : v;
};

export const gen: GenModule = {
  // Small exponents (the brute force multiplies |n| times), both signs, bases of both signs.
  small: (r) => {
    const n = r.int(-40, 40);
    const base = n < 0 ? nonZero(r, -1000, 1000) : r.int(-1000, 1000);
    return pair(r.pick([base, nonZero(r, -1e9, 1e9)]), n);
  },
  groups: {
    basic: [pair(3, 4), pair(2, 10), pair(2, -1), pair(-2, 3), pair(7, 0), (r) => pair(r.int(2, 50), r.int(5, 30))],
    edge: [
      pair(0, 0),
      pair(0, 5),
      pair(1, INT_MIN),
      pair(-1, INT_MIN),
      pair(-1, INT_MAX),
      pair(2, INT_MIN),
      pair(1000000000, INT_MIN),
      pair(-1000000000, -1),
      pair(5, 1),
      pair(5, -1),
    ],
    adversarial: [
      // Negative bases with odd exponents: the sign must be normalised.
      pair(-3, 5),
      pair(-1000000000, 3),
      (r) => pair(-r.int(2, 1e9), 2 * r.int(1, 1e6) + 1),
      // Negative exponents: an ebb divides.
      (r) => pair(nonZero(r, -1e9, 1e9), -r.int(1, 1e6)),
      (r) => pair(r.int(2, 1e9), -r.int(1, 30)),
      pair(999999999, -2),
    ],
    perf: [
      pair(2, INT_MAX),
      pair(3, INT_MIN),
      pair(-999999937, INT_MIN + 1),
      (r) => pair(nonZero(r, -1e9, 1e9), r.int(INT_MAX - 1e6, INT_MAX)),
      (r) => pair(nonZero(r, -1e9, 1e9), r.int(INT_MIN, INT_MIN + 1e6)),
    ],
  },
};

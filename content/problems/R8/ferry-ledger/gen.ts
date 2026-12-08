import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const arr = (xs: number[]) => `[${xs.join(",")}]`;
const t = (crates: number[], days: number): string[] => [arr(crates), String(days)];
const BIG = 1000000000;

export const gen: GenModule = {
  small: (r) => {
    const n = r.int(1, 8);
    return t(r.ints(n, 1, 9), r.int(1, n));
  },
  groups: {
    basic: [
      t([3, 1, 4, 1, 5, 9, 2, 6], 3),
      t([7, 2, 5, 10, 8], 2),
      t([4, 4, 4], 3),
      t([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5),
      (r: Rng) => t(r.ints(12, 1, 20), r.int(1, 12)),
    ],
    edge: [
      t([9], 1),
      t([1, 1], 2),
      t([1, 1], 1),
      t([BIG, BIG], 1),
      t([BIG, BIG], 2),
      // Spare days: the answer is the heaviest crate, not something smaller.
      t([5, 1], 2),
      t([1, 1, 1, 1, 8], 5),
    ],
    adversarial: [
      // One heavy crate among light ones, with plenty of days.
      t([1, 1, 1, 50, 1, 1, 1], 7),
      t([2, 2, 2, 2, 2, 2, 2, 2, 2, 100], 4),
      (r: Rng) => t(r.ints(300, 1, BIG), r.int(1, 10)),
      (r: Rng) => t(r.ints(300, 1, 5), r.int(1, 300)),
    ],
    perf: [
      // Totals near 10^14: int overflows and a one-by-one capacity scan never finishes.
      (r: Rng) => t(r.ints(100000, BIG - 1000, BIG), 2),
      (r: Rng) => t(r.ints(100000, 1, BIG), r.int(10, 100)),
      (r: Rng) => t(r.ints(100000, 1, BIG), 99999),
      (r: Rng) => t(r.ints(100000, 1, 1000), r.int(1, 50)),
    ],
  },
};

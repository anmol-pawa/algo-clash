import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const arr = (xs: number[]) => `[${xs.join(",")}]`;
const t = (loads: number[], k: number): string[] => [arr(loads), String(k)];
const BIG = 1000000000;

export const gen: GenModule = {
  small: (r) => {
    const n = r.int(1, 8);
    return t(r.ints(n, 0, 9), r.int(1, n));
  },
  groups: {
    basic: [
      t([7, 2, 5, 10, 8], 2),
      t([1, 2, 3, 4, 5], 2),
      t([4, 1, 1, 4], 3),
      t([2, 2, 2, 2, 2, 2], 3),
      (r: Rng) => t(r.ints(12, 0, 20), r.int(1, 12)),
    ],
    edge: [
      t([6], 1),
      t([0], 1),
      t([0, 0, 0, 0], 2),
      t([3, 1, 2], 3),
      t([3, 1, 2], 1),
      t([BIG, BIG, BIG], 1),
      t([BIG, BIG, BIG], 2),
      // Spare groups: the heaviest wagon alone sets the limit, and the extra groups must still be used.
      t([1, 1, 1, 1, 9], 4),
      t([9, 0, 0, 1], 3),
    ],
    adversarial: [
      // Plenty of groups for few heavy wagons: the plain greedy rebuild comes up short.
      t([5, 1, 1, 1, 1, 1, 5], 6),
      t([1, 1, 1, 1, 1, 1, 1, 1, 1, 50], 5),
      (r: Rng) => t(r.ints(300, 0, 3), r.int(100, 300)),
      (r: Rng) => t(r.ints(300, 1, BIG), r.int(1, 10)),
      (r: Rng) => t(Array.from({ length: 300 }, () => (r.int(0, 4) === 0 ? r.int(1, 100) : 0)), r.int(2, 40)),
    ],
    perf: [
      // Totals near 10^14: int overflows and a one-step limit scan never finishes.
      (r: Rng) => t(r.ints(100000, BIG - 1000, BIG), 2),
      (r: Rng) => t(r.ints(100000, 0, BIG), r.int(10, 100)),
      (r: Rng) => t(r.ints(100000, 0, BIG), 99999),
      (r: Rng) => t(r.ints(100000, 0, 1000), 100000),
    ],
  },
};

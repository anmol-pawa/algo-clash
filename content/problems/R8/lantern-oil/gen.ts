import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const arr = (xs: number[]) => `[${xs.join(",")}]`;
const t = (lanterns: number[], hours: number): string[] => [arr(lanterns), String(hours)];
const BIG = 1000000000;

// hours is drawn between n and a bit more than the total oil, so every regime appears.
function randomCase(r: Rng, n: number, maxOil: number, maxHours: number): string[] {
  const lanterns = r.ints(n, 1, maxOil);
  const total = lanterns.reduce((a, b) => a + b, 0);
  return t(lanterns, r.int(n, Math.min(maxHours, Math.max(n, total + 2))));
}

export const gen: GenModule = {
  small: (r) => randomCase(r, r.int(1, 7), 12, 60),
  groups: {
    basic: [
      t([3, 6, 7, 11], 8),
      t([30, 11, 23, 4, 20], 5),
      t([30, 11, 23, 4, 20], 6),
      t([BIG], 2),
      (r: Rng) => randomCase(r, 10, 50, 200),
    ],
    edge: [
      t([1], 1),
      t([7], 1),
      t([7], 7),
      t([7], BIG),
      t([BIG], BIG),
      t([BIG], 1),
      t([5, 5, 5], 3),
      t([1, 1, 1, 1], 4),
    ],
    adversarial: [
      // Several rates need exactly `hours` hours: only the smallest is right.
      t([9, 9, 9, 9], 8),
      t([10, 10, 10], 6),
      t([100, 1, 1], 26),
      // Remainders matter: rounding down would allow a smaller rate.
      t([5, 5, 5, 5, 5], 9),
      (r: Rng) => randomCase(r, 300, 1000, 5000),
      (r: Rng) => randomCase(r, 300, BIG, BIG),
    ],
    perf: [
      // Answers near 10^9: trying every rate from 1 never finishes.
      (r: Rng) => t(r.ints(100000, BIG - 1000, BIG), 100000),
      (r: Rng) => t(r.ints(100000, 1, BIG), r.int(100000, 300000)),
      (r: Rng) => t(r.ints(100000, 1, BIG), BIG),
      (r: Rng) => t(r.ints(100000, 1, 1000), r.int(100000, 5000000)),
    ],
  },
};

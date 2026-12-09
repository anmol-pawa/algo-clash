import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const arr = (xs: number[]) => `[${xs.join(",")}]`;
const t = (moorings: number[], buoys: number): string[] => [arr(moorings), String(buoys)];
const BIG = 1000000000;

/** `n` distinct values in [lo, hi], in random order. */
function distinct(r: Rng, n: number, lo: number, hi: number): number[] {
  const seen = new Set<number>();
  while (seen.size < n) seen.add(r.int(lo, hi));
  return r.shuffle([...seen]);
}

export const gen: GenModule = {
  small: (r) => {
    const n = r.int(2, 9);
    return t(distinct(r, n, 1, 30), r.int(2, n));
  },
  groups: {
    basic: [
      t([1, 2, 3, 4, 7], 3),
      t([5, 4, 3, 2, 1, BIG], 2),
      t([10, 1, 6], 3),
      t([1, 3, 6, 10, 15], 4),
      (r: Rng) => t(distinct(r, 12, 1, 100), r.int(2, 12)),
    ],
    edge: [
      t([1, 2], 2),
      t([BIG, 1], 2),
      t([3, 1, 2], 3),
      t([1, 2, 3, 4, 5, 6, 7, 8], 8),
      t([7, 100, 3], 2),
    ],
    adversarial: [
      // Unsorted input where the given order hides the best spacing.
      t([9, 1, 5, 3, 7], 3),
      t([100, 1, 50, 2, 99], 3),
      // Answer exactly one below a gap that almost fits.
      t([1, 4, 7, 9, 10], 3),
      (r: Rng) => t(distinct(r, 300, 1, BIG), r.int(2, 300)),
      (r: Rng) => t(distinct(r, 300, 1, 1000), r.int(2, 300)),
    ],
    perf: [
      // Span near 10^9 with a small answer: scanning gaps downwards never finishes.
      (r: Rng) => t(r.shuffle([...distinct(r, 99998, 2, 200000), 1, BIG]), 99000),
      (r: Rng) => t(distinct(r, 100000, 1, BIG), r.int(2, 100)),
      (r: Rng) => t(distinct(r, 100000, 1, BIG), 100000),
      (r: Rng) => t(distinct(r, 100000, 1, BIG), r.int(1000, 50000)),
    ],
  },
};

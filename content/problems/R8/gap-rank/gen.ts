import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const arr = (xs: number[]) => `[${xs.join(",")}]`;
const t = (marks: number[], k: number): string[] => [arr(marks), String(k)];
const pairCount = (n: number) => (n * (n - 1)) / 2;
const BIG = 1000000000;

export const gen: GenModule = {
  small: (r) => {
    const n = r.int(2, 8);
    return t(r.ints(n, 0, 9), r.int(1, pairCount(n)));
  },
  groups: {
    basic: [
      t([1, 6, 3], 2),
      t([4, 4, 9], 1),
      t([10, 2, 7, 5], 4),
      t([1, 2, 3, 4, 5], 10),
      (r: Rng) => t(r.ints(12, 0, 30), r.int(1, pairCount(12))),
    ],
    edge: [
      t([0, 0], 1),
      t([5, 0], 1),
      t([0, BIG], 1),
      t([BIG, BIG, 0], 3),
      t([BIG, BIG, 0], 1),
      t([7, 7, 7, 7], 6),
      // The largest k always gives the full spread.
      t([3, 9, 1, 6], 6),
    ],
    adversarial: [
      // Many duplicates: lots of pairs at distance 0, and k just past them.
      t([2, 2, 2, 8, 8], 4),
      t([2, 2, 2, 8, 8], 5),
      (r: Rng) => t(r.ints(400, 0, 3), r.int(1, pairCount(400))),
      (r: Rng) => t(r.ints(400, 0, BIG), r.int(1, pairCount(400))),
      (r: Rng) => t(r.ints(400, 0, BIG), r.int(1, 400)),
    ],
    perf: [
      // About 5 * 10^9 pairs: listing them is impossible and an int pair count wraps.
      (r: Rng) => t(r.ints(100000, 0, BIG), r.int(2500000000, 4500000000)),
      (r: Rng) => t(r.ints(100000, 0, BIG), r.int(1, 100000)),
      (r: Rng) => t(r.ints(100000, 0, 1000), r.int(1, pairCount(100000))),
      (r: Rng) => t(r.ints(100000, 0, BIG), pairCount(100000)),
    ],
  },
};

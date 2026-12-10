import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const arr = (xs: number[]) => `[${xs.join(",")}]`;
const pairs = (qs: number[][]) => `[${qs.map(arr).join(",")}]`;
const t = (east: number[], west: number[], queries: number[][]): string[] => [arr(east), arr(west), pairs(queries)];
const sorted = (xs: number[]) => [...xs].sort((a, b) => a - b);
const LIM = 1000000;

/** `count` prefix pairs (i, j) with 0 <= i <= m, 0 <= j <= n and i + j >= 1. */
function prefixQueries(r: Rng, m: number, n: number, count: number): number[][] {
  const out: number[][] = [];
  while (out.length < count) {
    const i = r.int(0, m), j = r.int(0, n);
    if (i + j >= 1) out.push([i, j]);
  }
  return out;
}

/** Long questions only: both prefixes near full length, so a per-query merge does real work. */
function longQueries(r: Rng, m: number, n: number, count: number): number[][] {
  return Array.from({ length: count }, () => [r.int(Math.floor(m * 0.9), m), r.int(Math.floor(n * 0.9), n)]);
}

export const gen: GenModule = {
  small: (r) => {
    const m = r.int(0, 6), n = r.int(m === 0 ? 1 : 0, 6);
    const east = sorted(r.ints(m, -5, 5)), west = sorted(r.ints(n, -5, 5));
    return t(east, west, prefixQueries(r, m, n, r.int(1, 6)));
  },
  groups: {
    basic: [
      t([1, 3, 8], [2, 4, 9, 10], [[3, 4], [3, 3], [1, 1], [0, 2], [2, 0]]),
      t([1, 2], [3, 4], [[2, 2], [2, 1], [1, 2]]),
      t([-4, -1, 6], [0], [[3, 1], [2, 1], [1, 0]]),
      t([5, 5, 5], [5, 5], [[3, 2], [1, 1]]),
      (r: Rng) => { const e = sorted(r.ints(10, -20, 20)), w = sorted(r.ints(9, -20, 20)); return t(e, w, prefixQueries(r, 10, 9, 8)); },
    ],
    edge: [
      t([7], [], [[1, 0]]),
      t([], [-3], [[0, 1]]),
      t([], [1, 2, 3, 4], [[0, 4], [0, 1], [0, 2]]),
      t([-LIM, LIM], [-LIM, LIM], [[2, 2], [1, 1], [2, 1], [1, 2]]),
      t([LIM - 1, LIM], [LIM - 1, LIM], [[1, 1], [2, 2], [2, 0]]),
      t([-3, -2], [-9, -8], [[1, 1], [2, 2], [2, 1], [1, 2]]),
      // Every east reading is below every west reading, and the reverse.
      t([1, 2, 3, 4, 5], [10, 20], [[5, 2], [5, 1], [4, 2]]),
      t([10, 20], [1, 2, 3, 4, 5], [[2, 5], [1, 5], [2, 4]]),
    ],
    adversarial: [
      // Heavy duplicates: equal values straddle the cut.
      (r: Rng) => { const e = sorted(r.ints(300, 0, 2)), w = sorted(r.ints(200, 0, 2)); return t(e, w, prefixQueries(r, 300, 200, 300)); },
      // One side much longer than the other, and all-negative readings.
      (r: Rng) => { const e = sorted(r.ints(3, -LIM, -1)), w = sorted(r.ints(400, -LIM, -1)); return t(e, w, prefixQueries(r, 3, 400, 300)); },
      (r: Rng) => { const e = sorted(r.ints(400, -LIM, LIM)), w = sorted(r.ints(2, -LIM, LIM)); return t(e, w, prefixQueries(r, 400, 2, 300)); },
      (r: Rng) => { const e = sorted(r.ints(500, -LIM, LIM)), w = sorted(r.ints(500, -LIM, LIM)); return t(e, w, prefixQueries(r, 500, 500, 500)); },
    ],
    perf: [
      // About 10^5 questions on full-length prefixes: merging per question is about 10^10 steps.
      (r: Rng) => { const e = sorted(r.ints(100000, -LIM, LIM)), w = sorted(r.ints(100000, -LIM, LIM)); return t(e, w, longQueries(r, 100000, 100000, 100000)); },
      (r: Rng) => { const e = sorted(r.ints(100000, -LIM, LIM)), w = sorted(r.ints(100000, -LIM, LIM)); return t(e, w, prefixQueries(r, 100000, 100000, 100000)); },
      (r: Rng) => { const e = sorted(r.ints(100000, 0, 50)), w = sorted(r.ints(50, 0, 50)); return t(e, w, longQueries(r, 100000, 50, 100000)); },
    ],
  },
};

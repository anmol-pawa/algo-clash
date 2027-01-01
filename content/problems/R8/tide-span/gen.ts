import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const arr = (xs: number[]) => `[${xs.join(",")}]`;
const t = (readings: number[], queries: number[]): string[] => [arr(readings), arr(queries)];
const sorted = (xs: number[]) => [...xs].sort((a, b) => a - b);
const BIG = 1000000000;

// Half the queries hit a logged reading (so runs matter), the rest are random and mostly absent.
function mixedQueries(r: Rng, readings: number[], m: number, lo: number, hi: number): number[] {
  return Array.from({ length: m }, () => (readings.length > 0 && r.int(0, 1) === 0 ? r.pick(readings) : r.int(lo, hi)));
}

export const gen: GenModule = {
  small: (r) => {
    const readings = sorted(r.ints(r.int(0, 10), -5, 5));
    return t(readings, mixedQueries(r, readings, r.int(0, 8), -7, 7));
  },
  groups: {
    basic: [
      t([2, 4, 4, 4, 7, 9], [4, 7, 5]),
      t([3, 3, 3], [3, 1, 8]),
      t([], [6]),
      t([1, 2, 3, 4, 5], [1, 5, 3, 0, 6]),
      (r) => { const s = sorted(r.ints(15, 0, 6)); return t(s, mixedQueries(r, s, 10, -1, 7)); },
    ],
    edge: [
      t([], []),
      t([5], [5, 4, 6]),
      t([-BIG, -BIG, BIG, BIG], [-BIG, BIG, 0]),
      t([0, 0], [0]),
      t([1, 2], [2, 1]),
      t([1, 1, 2, 2], [1, 2]),
    ],
    adversarial: [
      // Runs at both ends and one in the middle; queries just outside each run.
      t([1, 1, 1, 5, 5, 9, 9, 9, 9], [1, 5, 9, 0, 2, 4, 6, 8, 10]),
      (r) => { const s = sorted(r.ints(400, -3, 3)); return t(s, mixedQueries(r, s, 400, -4, 4)); },
      (r) => { const s = sorted(r.ints(500, -BIG, BIG)); return t(s, mixedQueries(r, s, 500, -BIG, BIG)); },
      t(Array(2000).fill(7), [7, 6, 8]),
    ],
    perf: [
      // One huge run: expanding outwards from a hit costs O(n) per query.
      (r) => t(Array(200000).fill(4), Array.from({ length: 100000 }, () => (r.int(0, 9) === 0 ? r.pick([3, 5]) : 4))),
      (r) => { const s = sorted(r.ints(100000, 0, 3)); return t(s, mixedQueries(r, s, 100000, -1, 4)); },
      (r) => { const s = sorted(r.ints(100000, -BIG, BIG)); return t(s, mixedQueries(r, s, 100000, -BIG, BIG)); },
    ],
  },
};

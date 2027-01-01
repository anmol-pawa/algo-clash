import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const arr = (xs: number[]) => `[${xs.join(",")}]`;
const t = (marks: number[], queries: number[]): string[] => [arr(marks), arr(queries)];
const BIG = 1000000000;

// n distinct values in [lo, hi], sorted, then rotated left by k (k = -1 means random).
function turned(r: Rng, n: number, lo: number, hi: number, k = -1): number[] {
  const seen = new Set<number>();
  while (seen.size < n) seen.add(r.int(lo, hi));
  const s = [...seen].sort((a, b) => a - b);
  const cut = k < 0 ? r.int(0, n - 1) : k % n;
  return [...s.slice(cut), ...s.slice(0, cut)];
}

// Half the queries are present markers, the rest random (mostly absent).
function mixed(r: Rng, marks: number[], m: number, lo: number, hi: number): number[] {
  return Array.from({ length: m }, () => (r.int(0, 1) === 0 ? r.pick(marks) : r.int(lo, hi)));
}

export const gen: GenModule = {
  small: (r) => {
    const marks = turned(r, r.int(1, 8), -10, 10);
    return t(marks, mixed(r, marks, r.int(0, 8), -12, 12));
  },
  groups: {
    basic: [
      t([40, 55, 70, 5, 12, 31], [12, 40, 6]),
      t([5, 12, 31], [31, 5]),
      t([9, 2], [2, 9, 3]),
      t([8], [8, 7]),
      (r: Rng) => { const m = turned(r, 12, 0, 50); return t(m, mixed(r, m, 10, 0, 50)); },
    ],
    edge: [
      t([1], []),
      t([2, 1], [1, 2, 0, 3]),
      t([1, 2], [1, 2, 0, 3]),
      t([3, 1, 2], [1, 2, 3, 4]),
      t([2, 3, 1], [1, 2, 3, 0]),
      t([-BIG, BIG], [-BIG, BIG, 0]),
      t([BIG, -BIG], [-BIG, BIG, 0]),
    ],
    adversarial: [
      // Every rotation of a short array, every value and the gaps between them.
      ...Array.from({ length: 7 }, (_, k) => {
        const s = [10, 20, 30, 40, 50, 60, 70];
        return t([...s.slice(k), ...s.slice(0, k)], [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75]);
      }),
      (r: Rng) => { const m = turned(r, 500, -BIG, BIG); return t(m, mixed(r, m, 500, -BIG, BIG)); },
      (r: Rng) => { const m = turned(r, 500, -BIG, BIG, 499); return t(m, mixed(r, m, 500, -BIG, BIG)); },
    ],
    perf: [
      (r: Rng) => { const m = turned(r, 100000, -BIG, BIG); return t(m, mixed(r, m, 100000, -BIG, BIG)); },
      (r: Rng) => { const m = turned(r, 100000, -BIG, BIG, 0); return t(m, mixed(r, m, 100000, -BIG, BIG)); },
      // Both sizes at their limits, and every query is among the last nine markers: the worst case for a scan.
      (r: Rng) => t(Array.from({ length: 200000 }, (_, i) => ((i + 9) % 200000) + 1), r.ints(200000, 1, 9)),
    ],
  },
};

import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const arr = (xs: number[]) => `[${xs.join(",")}]`;
const grid = (g: number[][]) => `[${g.map(arr).join(",")}]`;
const t = (chart: number[][], queries: number[]): string[] => [grid(chart), arr(queries)];
const BIG = 1000000000;

/** An m x n chart whose row-major reading is `m * n` distinct increasing values in [lo, hi]. */
function chart(r: Rng, m: number, n: number, lo: number, hi: number): number[][] {
  const seen = new Set<number>();
  while (seen.size < m * n) seen.add(r.int(lo, hi));
  const flat = [...seen].sort((a, b) => a - b);
  return Array.from({ length: m }, (_, i) => flat.slice(i * n, (i + 1) * n));
}

// Half the queries are on the chart, the rest random (mostly absent).
function mixedQueries(r: Rng, g: number[][], q: number, lo: number, hi: number): number[] {
  const flat = g.flat();
  return Array.from({ length: q }, () => (r.int(0, 1) === 0 ? r.pick(flat) : r.int(lo, hi)));
}

function randomCase(r: Rng, m: number, n: number, lo: number, hi: number, q: number): string[] {
  const g = chart(r, m, n, lo, hi);
  return t(g, mixedQueries(r, g, q, lo - 1, hi + 1));
}

export const gen: GenModule = {
  small: (r) => randomCase(r, r.int(1, 4), r.int(1, 4), -20, 20, r.int(0, 8)),
  groups: {
    basic: [
      t([[2, 5, 8], [11, 14, 20], [23, 30, 41]], [14, 2, 41, 9]),
      t([[1, 3, 5, 7, 9, 11]], [7, 8]),
      t([[4], [6], [9]], [9, 4, 5]),
      t([[-5, 0], [3, 12]], [3]),
      (r: Rng) => randomCase(r, 4, 5, 0, 60, 10),
    ],
    edge: [
      t([[7]], [7, 6, 8]),
      t([[7]], []),
      t([[-BIG, BIG]], [-BIG, BIG, 0]),
      t([[-BIG], [BIG]], [BIG, -BIG]),
      // Queries between rows, before the first and after the last cell.
      t([[1, 2, 3], [10, 11, 12]], [5, 0, 13, 3, 10]),
    ],
    adversarial: [
      // Wide and tall shapes: a flat index divided by the wrong side lands in the wrong cell.
      t([[1, 2, 3, 4, 5], [6, 7, 8, 9, 10]], [5, 6, 10, 1, 7]),
      t([[1, 2], [3, 4], [5, 6], [7, 8], [9, 10]], [2, 9, 10, 4]),
      // Every row's last cell.
      t([[1, 4, 9], [12, 15, 19], [22, 25, 29]], [9, 19, 29]),
      (r: Rng) => randomCase(r, 17, 23, -BIG, BIG, 300),
      (r: Rng) => randomCase(r, 40, 3, 0, 1000, 300),
    ],
    perf: [
      // One very long row: walking the staircase from the top-right is O(n) per query.
      (r: Rng) => { const g = chart(r, 1, 100000, -BIG, BIG); return t(g, Array.from({ length: 100000 }, () => g[0][r.int(0, 999)])); },
      (r: Rng) => randomCase(r, 316, 316, -BIG, BIG, 100000),
      (r: Rng) => randomCase(r, 100000, 1, -BIG, BIG, 100000),
      (r: Rng) => randomCase(r, 50, 2000, 0, 300000, 100000),
    ],
  },
};

import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const arr = (xs: number[]) => `[${xs.join(",")}]`;
const grid = (g: number[][]) => `[${g.map(arr).join(",")}]`;
const t = (g: number[][], k: number): string[] => [grid(g), String(k)];
const BIG = 1000000000;

/**
 * An n x n grid with non-decreasing rows and columns: each cell is the larger of its top and
 * left neighbours plus a random step in [0, maxStep]. Any monotone path has 2n - 1 cells, so
 * the largest cell is at most start + (2n - 1) * maxStep.
 */
function sortedGrid(r: Rng, n: number, start: number, maxStep: number): number[][] {
  const g: number[][] = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  for (let i = 0; i < n; ++i) {
    for (let j = 0; j < n; ++j) {
      const base = i === 0 && j === 0 ? start : Math.max(i > 0 ? g[i - 1][j] : -Infinity, j > 0 ? g[i][j - 1] : -Infinity);
      g[i][j] = base + r.int(0, maxStep);
    }
  }
  return g;
}

/** Spread the grid over [-BIG, BIG] as far as the step allows. */
const wideGrid = (r: Rng, n: number) => sortedGrid(r, n, -BIG, Math.floor((2 * BIG) / (2 * n - 1)));

const randomCase = (r: Rng, n: number, start: number, maxStep: number): string[] => t(sortedGrid(r, n, start, maxStep), r.int(1, n * n));

export const gen: GenModule = {
  small: (r) => randomCase(r, r.int(1, 4), r.int(-12, 4), r.int(0, 3)),
  groups: {
    basic: [
      t([[1, 4, 9], [3, 8, 10], [5, 11, 15]], 5),
      t([[1, 4, 9], [3, 8, 10], [5, 11, 15]], 9),
      t([[2, 2], [2, 3]], 3),
      t([[-7, -2], [-5, 0]], 2),
      t([[6]], 1),
      (r) => randomCase(r, 5, 0, 6),
    ],
    edge: [
      t([[-BIG]], 1),
      t([[BIG]], 1),
      t([[-BIG, BIG], [BIG, BIG]], 1),
      t([[-BIG, BIG], [BIG, BIG]], 2),
      // Every level equal.
      t([[4, 4, 4], [4, 4, 4], [4, 4, 4]], 7),
      // k = 1 and k = n * n are the corners.
      t([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1),
      t([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 9),
    ],
    adversarial: [
      // Reading order is not sorted: row 0 ends above row 1's start.
      t([[1, 5, 9], [2, 6, 10], [3, 7, 11]], 4),
      t([[1, 10, 20], [2, 11, 21], [3, 12, 22]], 3),
      // Negative answers: a mid that rounds toward zero stalls.
      t([[-9, -5, -3], [-8, -4, -1], [-6, -2, 0]], 4),
      t([[-3, -2], [-2, -1]], 1),
      t([[-5, -1], [-1, 0]], 3),
      (r) => randomCase(r, 30, -500, 3),
      (r) => { const g = wideGrid(r, 40); return t(g, r.int(1, 1600)); },
      (r) => randomCase(r, 25, -300, 1),
    ],
    perf: [
      // k near n * n: merging the rows by scanning every front is O(k * n), about 1.7 * 10^9 steps.
      (r) => { const n = 1200; return t(sortedGrid(r, n, 0, 3), n * n - r.int(0, 50)); },
      (r) => { const n = 1000; return t(sortedGrid(r, n, -3000, 3), (n * n) / 2 + r.int(0, 1000)); },
      (r) => { const n = 600; return t(wideGrid(r, n), r.int(1, n * n)); },
    ],
  },
};

import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const arr = (xs: number[]) => `[${xs.join(",")}]`;
const t = (wave: number[], queries: number[]): string[] => [arr(wave), arr(queries)];
const BIG = 1000000000;

/** `k` distinct values in [lo, hi], increasing. Needs hi - lo + 1 >= k. */
function rising(r: Rng, k: number, lo: number, hi: number): number[] {
  const seen = new Set<number>();
  while (seen.size < k) seen.add(r.int(lo, hi));
  return [...seen].sort((a, b) => a - b);
}

/** A mountain with `up` readings below the crest on the left and `down` on the right; the slopes share a value range so heights repeat. */
function mountain(r: Rng, up: number, down: number, lo: number, hi: number): number[] {
  const crest = hi;
  return [...rising(r, up, lo, hi - 1), crest, ...rising(r, down, lo, hi - 1).reverse()];
}

// Half the queries are taken from the wave (so both slopes and repeats matter), the rest are random.
function mixedQueries(r: Rng, wave: number[], m: number, lo: number, hi: number): number[] {
  return Array.from({ length: m }, () => (r.int(0, 1) === 0 ? r.pick(wave) : r.int(lo, hi)));
}

function randomCase(r: Rng, n: number, lo: number, hi: number, q: number): string[] {
  const up = r.int(0, n - 1);
  const wave = mountain(r, up, n - 1 - up, lo, hi);
  return t(wave, mixedQueries(r, wave, q, lo - 1, hi + 1));
}

export const gen: GenModule = {
  small: (r) => randomCase(r, r.int(1, 9), -6, 6, r.int(0, 8)),
  groups: {
    basic: [
      t([1, 4, 8, 9, 6, 4, 2], [4, 9, 2, 5]),
      t([3, 5, 7], [7, 3]),
      t([9, 4, 1], [1, 9, 4]),
      t([6], [6, 7]),
      (r: Rng) => randomCase(r, 15, 0, 20, 10),
    ],
    edge: [
      t([6], []),
      t([-BIG, BIG], [BIG, -BIG, 0]),
      t([BIG, -BIG], [-BIG, BIG]),
      t([1, 2, 1], [1, 2, 3]),
      t([0, 5, 4, 3, 2, 1, 0], [0, 1, 5]),
    ],
    adversarial: [
      // Every height except the crest appears on both slopes.
      t([1, 2, 3, 4, 5, 4, 3, 2, 1], [1, 2, 3, 4, 5, 6]),
      // A long falling slope: heights only after the crest.
      t([2, 10, 9, 8, 7, 6, 5, 4, 3, 1], [9, 5, 1, 2, 11]),
      (r: Rng) => randomCase(r, 300, 0, 400, 300),
      (r: Rng) => randomCase(r, 300, -BIG, BIG, 300),
    ],
    perf: [
      // One long slope each way and many queries: a scan per query is O(n * q).
      (r: Rng) => { const w = mountain(r, 50000, 49999, -BIG, BIG); return t(w, mixedQueries(r, w, 100000, -BIG, BIG)); },
      // Only a falling slope, at both size limits, and every query is found at its far end: the worst case for a scan.
      (r: Rng) => t(Array.from({ length: 200000 }, (_, i) => 200000 - i), r.ints(200000, 1, 9)),
      (r: Rng) => { const w = mountain(r, 99999, 0, -BIG, BIG); return t(w, mixedQueries(r, w, 100000, -BIG, BIG)); },
      (r: Rng) => { const w = mountain(r, 70000, 29999, 0, 100000); return t(w, Array.from({ length: 100000 }, () => w[w.length - 1 - r.int(0, 29999)])); },
    ],
  },
};

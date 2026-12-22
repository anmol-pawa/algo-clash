import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const one = (brands: number[], called: number[]): string[] => [`[${brands.join(",")}]`, `[${called.join(",")}]`];
const BIG = 1000000000;
/** `k` distinct values in [0, hi]; `hi` must be comfortably larger than `k`. */
const distinct = (r: Rng, k: number, hi: number) => {
  const seen = new Set<number>();
  while (seen.size < k) seen.add(r.int(0, hi));
  return [...seen];
};
const herds = (ids: number[], size: (i: number) => number) => ids.flatMap((id, i) => new Array<number>(size(i)).fill(id));

export const gen: GenModule = {
  small: (r) => {
    const hi = r.pick([3, 6, 9]);
    return one(r.ints(r.int(1, 14), 0, hi), distinct(r, r.int(1, 3), hi + 2));
  },
  groups: {
    basic: [
      one([7, 3, 9, 3, 5, 9, 3, 2], [5, 9]),
      one([4, 8, 4, 8], [6]),
      one([1, 2, 3], [3, 1, 2]),
      one([6, 6, 2, 9, 2, 6, 4], [4]),
      (r: Rng) => one(r.ints(20, 1, 8), distinct(r, 3, 10)),
    ],
    edge: [
      one([5], [5]),
      one([5], [4]),
      one([0, 0, 0], [1, 0]),
      one([BIG, 0, BIG], [7]),
      one([2, 1], [9, 8, 7]),
      one([3, 1, 2], [4]),
    ],
    adversarial: [
      // Equal herds arrive interleaved, larger brand first.
      one([9, 4, 9, 4, 1, 7, 1, 7], [100]),
      // The largest herd is called last; a tiny herd is called first.
      one([8, 8, 8, 8, 2, 5, 5, 6], [2, 8]),
      (r: Rng) => one(r.shuffle(herds(distinct(r, 100, BIG), () => 4)), distinct(r, 5, BIG)),
      (r: Rng) => {
        const ids = distinct(r, 60, 1000);
        return one(r.shuffle(herds(ids, (i) => 1 + (i % 6))), r.shuffle(ids).slice(0, 20));
      },
      // Every herd is called, plus brands that have no animals.
      (r: Rng) => {
        const ids = distinct(r, 80, BIG);
        return one(r.shuffle(herds(ids.slice(0, 50), () => r.int(1, 5))), ids);
      },
    ],
    perf: [
      (r: Rng) => {
        const ids = distinct(r, 100000, BIG);
        return one(r.shuffle(ids), r.shuffle(ids).slice(0, 50000));
      },
      (r: Rng) => one(r.ints(100000, 0, 30000), distinct(r, 100000, BIG)),
      (r: Rng) => one(r.ints(100000, 0, 50000), [BIG]),
    ],
  },
};

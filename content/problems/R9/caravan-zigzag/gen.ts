import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const one = (loads: number[]): string[] => [`[${loads.join(",")}]`];
const rep = (v: number, n: number) => new Array<number>(n).fill(v);
const BIG = 1000000000;

/**
 * Values that surely have a valid order: build a zigzag first, then shuffle it. Each valley is drawn from [0, hi - 1],
 * and each peak from above both of its neighbours.
 */
function solvable(r: Rng, n: number, hi: number): number[] {
  const a = new Array<number>(n).fill(0);
  for (let i = 0; i < n; i += 2) a[i] = r.int(0, hi - 1);
  for (let i = 1; i < n; i += 2) a[i] = r.int(Math.max(a[i - 1], a[i + 1] ?? 0) + 1, hi);
  return r.shuffle(a);
}

export const gen: GenModule = {
  small: (r) => one(solvable(r, r.int(1, 8), r.pick([1, 2, 3, 5, 20]))),
  groups: {
    basic: [one([1, 2, 3, 4]), one([4, 5, 5, 6]), one([2, 1, 1]), one([1, 5, 1, 1, 6, 4]), (r: Rng) => one(solvable(r, 15, 30))],
    edge: [one([7]), one([2, 1]), one([0, BIG]), one([3, 1, 2]), one([1, 1, 0, 1, 0, 0]), one([0, 0, 0, 5, 9])],
    adversarial: [
      // The middle value fills half of the line.
      one([1, 3, 2, 2, 2, 3, 1, 2]),
      (r: Rng) => one(r.shuffle([...rep(5, 200), ...r.ints(100, 0, 4), ...r.ints(100, 6, 10)])),
      // Odd length with the smallest value in every even place.
      (r: Rng) => one(r.shuffle([...rep(3, 251), ...r.ints(250, 4, 9)])),
      // Even length with the largest value in every odd place.
      (r: Rng) => one(r.shuffle([...rep(9, 250), ...r.ints(250, 0, 8)])),
      (r: Rng) => one(r.shuffle([...rep(0, 300), ...rep(1, 300)])),
      (r: Rng) => one(solvable(r, 501, 3)),
      (r: Rng) => one(solvable(r, 600, BIG)),
    ],
    perf: [
      (r: Rng) => one(solvable(r, 100000, BIG)),
      (r: Rng) => one(r.shuffle([...rep(500, 50000), ...r.ints(25000, 0, 499), ...r.ints(25000, 501, BIG)])),
      (r: Rng) => one(solvable(r, 99999, 1000)),
    ],
  },
};

import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const arr = (a: number[]) => `[${a.join(",")}]`;
const tc = (a: number[], k: number) => [arr(a), String(k)];
const asc = (a: number[]) => [...a].sort((x, y) => x - y);

export const gen: GenModule = {
  small: (r) => {
    const n = r.int(1, 10);
    const a = r.ints(n, r.pick([-3, -1000]), r.pick([3, 1000]));
    return tc(a, r.int(1, n));
  },
  groups: {
    basic: [tc([4, 9, 1, 7, 3], 2), tc([5, 5, 5, 2], 3), tc([6, 2, 8, 2, 8, 1], 4), tc([-3], 1), (r: Rng) => tc(r.ints(12, -50, 50), 5)],
    edge: [
      tc([2, 1], 1),
      tc([2, 1], 2),
      tc([7, 7, 7, 7], 4),
      tc([1000000000, -1000000000], 2),
      tc([-1000000000, 1000000000, 0], 1),
      (r: Rng) => tc(r.ints(30, -9, 9), 30),
    ],
    adversarial: [
      // Many duplicates: a distinct-value ranking is wrong.
      tc([3, 3, 3, 3, 1, 1, 9], 5),
      (r: Rng) => tc(r.ints(2000, 0, 3), 1500),
      // Sorted and reversed inputs: a first-element pivot degenerates.
      (r: Rng) => tc(asc(r.ints(3000, -1e9, 1e9)), 1),
      (r: Rng) => tc(asc(r.ints(3000, -1e9, 1e9)).reverse(), 3000),
      (r: Rng) => tc(r.ints(3000, -1e9, 1e9), 1234),
    ],
    perf: [
      (r: Rng) => tc(r.ints(100000, -1e9, 1e9), r.int(40000, 60000)),
      (r: Rng) => tc(new Array<number>(100000).fill(r.int(-1e9, 1e9)), 50000),
      (r: Rng) => tc(r.ints(100000, -2, 2), 70000),
      (r: Rng) => tc(asc(r.ints(100000, -1e9, 1e9)), 50000),
      (r: Rng) => tc(asc(r.ints(100000, -1e9, 1e9)).reverse(), 100000),
    ],
  },
};

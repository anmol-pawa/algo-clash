import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const arr = (a: number[]) => [`[${a.join(",")}]`];
const asc = (a: number[]) => [...a].sort((x, y) => x - y);
const desc = (a: number[]) => asc(a).reverse();
const BIG = 1_000_000_000;

export const gen: GenModule = {
  small: (r) => arr(r.ints(r.int(1, 12), r.pick([-3, -BIG]), r.pick([3, BIG]))),
  groups: {
    basic: [arr([5, 1, 4, 2]), arr([1, 2, 3]), arr([3, 3, 1]), arr([2, 9, 4, 4, 1]), (r: Rng) => arr(r.ints(15, -20, 20))],
    edge: [
      arr([7]),
      arr([2, 1]),
      arr([1, 2]),
      arr([6, 6, 6, 6, 6]),
      arr([BIG, -BIG]),
      arr([-BIG, BIG, -BIG, BIG]),
      arr(Array.from({ length: 50 }, (_, i) => 50 - i)),
    ],
    adversarial: [
      // Ties must not count: many equal heights.
      (r: Rng) => arr(r.ints(3000, 0, 2)),
      arr([4, 4, 4, 1, 1, 1]),
      // Inversions only across the middle: the merge step must add (mid - i), not 1.
      arr([10, 11, 12, 13, 1, 2, 3, 4]),
      (r: Rng) => arr([...asc(r.ints(1500, 1000, 2000)), ...asc(r.ints(1500, 0, 999))]),
      (r: Rng) => arr(r.ints(4000, -BIG, BIG)),
    ],
    perf: [
      // Strictly decreasing: n(n-1)/2 = 19,999,900,000 inversions, far beyond 2^31 - 1.
      arr(Array.from({ length: 200000 }, (_, i) => 200000 - i)),
      (r: Rng) => arr(desc(r.ints(200000, -BIG, BIG))),
      (r: Rng) => arr(r.ints(200000, -BIG, BIG)),
      (r: Rng) => arr(r.ints(200000, 0, 5)),
      (r: Rng) => arr(asc(r.ints(200000, -BIG, BIG))),
    ],
  },
};

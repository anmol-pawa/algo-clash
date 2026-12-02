import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const BIG = 1_000_000_000;
const arr = (a: number[]) => [`[${a.join(",")}]`];
const asc = (a: number[]) => [...a].sort((x, y) => x - y);
const desc = (a: number[]) => asc(a).reverse();
const range = (n: number, f: (i: number) => number) => Array.from({ length: n }, (_, i) => f(i));

export const gen: GenModule = {
  small: (r) => arr(r.ints(r.int(1, 12), r.pick([-3, -BIG]), r.pick([3, BIG]))),
  groups: {
    basic: [arr([5, 2, 6, 1]), arr([1, 2, 3]), arr([4, 4, 1]), arr([3, 1, 2, 5, 4]), (r: Rng) => arr(r.ints(16, -20, 20))],
    edge: [
      arr([-3]),
      arr([2, 1]),
      arr([1, 2]),
      arr([7, 7, 7, 7]),
      arr([BIG, -BIG, BIG, -BIG]),
      arr(range(30, (i) => 30 - i)),
      arr(range(30, (i) => i)),
    ],
    adversarial: [
      // Many ties: equal heights must not be counted.
      (r: Rng) => arr(r.ints(3000, 0, 2)),
      // Small values on the far right: every left element still waiting needs the full right count.
      (r: Rng) => arr([...asc(r.ints(1500, 1000, 2000)), ...asc(r.ints(1500, 0, 999))]),
      (r: Rng) => arr(r.shuffle(range(3000, (i) => i))),
      (r: Rng) => arr(r.ints(4000, -BIG, BIG)),
      // Zigzag: sorting moves every element far from its starting slot.
      arr(range(2000, (i) => (i % 2 === 0 ? i : 4000 - i))),
    ],
    perf: [
      // Sorted and reverse-sorted inputs turn an unbalanced search tree into a path.
      arr(range(100000, (i) => i)),
      arr(range(100000, (i) => 100000 - i)),
      (r: Rng) => arr(desc(r.ints(100000, -BIG, BIG))),
      (r: Rng) => arr(r.ints(100000, -BIG, BIG)),
      (r: Rng) => arr(r.ints(100000, 0, 4)),
    ],
  },
};

import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const arr = (a: number[]) => `[${a.join(",")}]`;
const one = (a: number[]) => [arr(a)];
const asc = (a: number[]) => [...a].sort((x, y) => x - y);

export const gen: GenModule = {
  small: (r) => one(r.ints(r.int(1, 12), r.pick([-4, -1e9]), r.pick([4, 1e9]))),
  groups: {
    basic: [one([5, 2, 9, 1]), one([3, 3, 1, 3]), one([-4, 0, -4]), one([8]), (r: Rng) => one(r.ints(15, -100, 100))],
    edge: [
      one([2, 1]),
      one([1, 2]),
      one([1000000000, -1000000000, 0]),
      one([6, 6, 6, 6, 6]),
      one([3, 1, 2]),
      (r: Rng) => one(r.ints(2, -1e9, 1e9)),
    ],
    adversarial: [
      (r: Rng) => one(asc(r.ints(3000, -1e9, 1e9))),
      (r: Rng) => one(asc(r.ints(3000, -1e9, 1e9)).reverse()),
      (r: Rng) => one(r.ints(3000, 0, 1)),
      // Sorted except the last element, which belongs at the front.
      (r: Rng) => one([...asc(r.ints(2999, 0, 1e9)), -1]),
    ],
    perf: [
      (r: Rng) => one(r.ints(100000, -1e9, 1e9)),
      (r: Rng) => one(asc(r.ints(100000, -1e9, 1e9))),
      // Ten falling steps: insertion sort shifts almost every earlier element, and the file stays small.
      one(Array.from({ length: 200000 }, (_, i) => 9 - Math.floor(i / 20000))),
      // All equal: a first-element pivot splits off one element at a time.
      one(new Array<number>(200000).fill(5)),
      (r: Rng) => one(r.ints(100000, -3, 3)),
    ],
  },
};

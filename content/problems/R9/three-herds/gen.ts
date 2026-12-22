import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";


const one = (line: number[]): string[] => [`[${line.join(",")}]`];
const rep = (v: number, n: number) => new Array<number>(n).fill(v);

export const gen: GenModule = {
  small: (r) => one(r.ints(r.int(1, 9), 0, 2)),
  groups: {
    basic: [one([2, 0, 1]), one([1, 2, 0, 2, 1, 0]), one([0, 0, 1, 2]), one([2, 2, 1, 1, 0, 0]), (r: Rng) => one(r.ints(15, 0, 2))],
    edge: [one([1]), one([1, 0]), one([2, 0]), one([0, 2]), one([1, 1, 1]), one([2, 2, 2, 2]), one([0, 0]), one([2, 1])],
    adversarial: [
      // A yak swapped in from the back can itself be a goat or another yak: it must be looked at again.
      one([1, 2, 0]),
      one([2, 1, 2, 0, 2, 0]),
      one([...rep(2, 300), ...rep(0, 300)]),
      one([...rep(1, 200), ...rep(2, 200), ...rep(0, 200)]),
      (r: Rng) => one(r.shuffle([...rep(1, 500), 0, 2])),
      (r: Rng) => one(r.ints(700, 0, 1).map((x) => x * 2)),
    ],
    perf: [
      (r: Rng) => one(r.ints(100000, 0, 2)),
      () => one([...rep(2, 50000), ...rep(0, 50000)]),
      () => one([...rep(2, 33334), ...rep(1, 33333), ...rep(0, 33333)]),
    ],
  },
};

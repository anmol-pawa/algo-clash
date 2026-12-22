import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const one = (wagons: number[]): string[] => [`[${wagons.join(",")}]`];
const BIG = 1000000000;

export const gen: GenModule = {
  small: (r) => {
    const n = r.int(1, 10);
    return one(r.ints(n, 0, r.pick([3, n, n + 2, 2 * n, BIG])));
  },
  groups: {
    basic: [one([6, 2, 5, 1, 4]), one([2, 2, 2, 2]), one([9, 7, 8]), one([3, 0, 6, 1, 5]), (r: Rng) => one(r.ints(20, 0, 30))],
    edge: [one([0]), one([1]), one([50]), one([0, 0]), one([1, 1, 1]), one([BIG, BIG]), one([0, BIG]), one([3, 3, 3]), one([4, 4, 4])],
    adversarial: [
      // The rank falls in a gap between sizes: no caravan has exactly that many wagons.
      one([100, 90, 80, 2, 1]),
      one([5, 5, 5, 5, 4, 1]),
      // Sizes 1..n: every size appears once.
      (r: Rng) => one(r.shuffle(Array.from({ length: 401 }, (_, i) => i + 1))),
      // Exactly k caravans of exactly k wagons, the rest just below.
      (r: Rng) => one(r.shuffle([...new Array<number>(200).fill(200), ...new Array<number>(200).fill(199)])),
      (r: Rng) => one(r.shuffle([...new Array<number>(199).fill(BIG), ...new Array<number>(201).fill(199)])),
      (r: Rng) => one(r.ints(400, 380, 420)),
    ],
    perf: [
      (r: Rng) => one(r.ints(100000, 0, 100000)),
      (r: Rng) => one(r.ints(100000, 0, 40)),
      (r: Rng) => one(r.ints(100000, 0, BIG)),
    ],
  },
};

import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const one = (wells: number[]): string[] => [`[${wells.join(",")}]`];
const BIG = 1000000000;
const run = (from: number, n: number, step: number) => Array.from({ length: n }, (_, i) => from + i * step);

export const gen: GenModule = {
  small: (r) => one(r.ints(r.int(1, 10), 0, r.pick([5, 30, 200]))),
  groups: {
    basic: [one([12, 3, 25, 7]), one([40, 10]), one([5, 1, 9, 2, 14, 8]), one([100, 0, 50, 75, 25]), (r: Rng) => one(r.ints(15, 0, 500))],
    edge: [one([9]), one([6, 6, 6]), one([0, BIG]), one([BIG]), one([4, 5]), one([3, 3, 8, 8]), one([0, 0, 0, 1])],
    adversarial: [
      // The stretch spans many empty sections: two tight clusters far apart.
      (r: Rng) => one(r.shuffle([...run(0, 200, 1), ...run(BIG - 199, 200, 1)])),
      // Evenly spaced wells: the largest gap equals the section length exactly.
      (r: Rng) => one(r.shuffle(run(7, 400, 1000))),
      // Even spacing apart from one gap that is a single pace longer.
      (r: Rng) => one(r.shuffle([...run(0, 150, 10), ...run(1501, 150, 10)])),
      // (max - min) / (n - 1) is 1.26: rounded down, the last section swallows the stretch from 151 to 190.
      (r: Rng) => one(r.shuffle([...run(0, 150, 1), 151, 190])),
      (r: Rng) => one(r.shuffle([...new Array<number>(300).fill(500), 0, 900, BIG])),
      (r: Rng) => one(r.ints(600, 0, BIG)),
    ],
    perf: [
      (r: Rng) => one(r.ints(100000, 0, BIG)),
      (r: Rng) => one(r.shuffle(run(0, 100000, 10000))),
      (r: Rng) => one(r.ints(100000, 0, 150000)),
    ],
  },
};

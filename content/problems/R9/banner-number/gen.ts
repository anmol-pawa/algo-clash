import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";


const one = (plates: number[]): string[] => [`[${plates.join(",")}]`];
const BIG = 1000000000;
/** Numbers built by repeating a short block: prefixes of one another, where naive orders go wrong. */
const blocky = (r: Rng) => {
  const block = String(r.int(1, 99));
  return Number(block.repeat(5).slice(0, r.int(1, 9)));
};

export const gen: GenModule = {
  small: (r) => {
    const n = r.int(1, 6);
    const kind = r.int(0, 3);
    if (kind === 0) return one(r.ints(n, 0, 12));
    if (kind === 1) return one(Array.from({ length: n }, () => blocky(r)));
    if (kind === 2) return one(Array.from({ length: n }, () => Number(Array.from({ length: r.int(1, 4) }, () => r.int(1, 2)).join(""))));
    return one(r.ints(n, 0, BIG));
  },
  groups: {
    basic: [one([4, 45, 9]), one([12, 121]), one([7, 70, 77, 0]), one([31, 3, 30, 5]), (r: Rng) => one(r.ints(12, 0, 200))],
    edge: [one([0]), one([0, 0, 0]), one([6]), one([0, 1]), one([BIG]), one([BIG, 1, 10, 100]), one([8, 8, 8]), one([10, 1])],
    adversarial: [
      one([8308, 830, 83, 8]),
      one([121, 12, 1, 211, 21, 2]),
      one([99, 989, 9, 98, 998, 9989]),
      (r: Rng) => one(Array.from({ length: 400 }, () => blocky(r))),
      (r: Rng) => one(Array.from({ length: 400 }, () => Number(Array.from({ length: r.int(1, 8) }, () => r.int(1, 2)).join("")))),
      (r: Rng) => one(r.shuffle([...new Array<number>(50).fill(0), ...r.ints(50, 1, 9)])),
    ],
    perf: [
      (r: Rng) => one(r.ints(20000, 0, BIG)),
      (r: Rng) => one(Array.from({ length: 20000 }, () => blocky(r))),
    ],
  },
};

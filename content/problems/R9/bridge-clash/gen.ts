import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";


const one = (xs: number[][]): string[] => [`[${xs.map((x) => `[${x.join(",")}]`).join(",")}]`];
/** `n` disjoint crossings in time order; some touch end to start. */
const disjoint = (r: Rng, n: number, maxLen: number, maxGap: number) => {
  let t = r.int(0, 5);
  return Array.from({ length: n }, () => {
    const start = t + r.int(0, maxGap);
    t = start + r.int(1, maxLen);
    return [start, t];
  });
};
const free = (r: Rng, n: number, maxStart: number, maxLen: number) =>
  Array.from({ length: n }, () => {
    const start = r.int(0, maxStart);
    return [start, start + r.int(1, maxLen)];
  });

export const gen: GenModule = {
  small: (r) => (r.int(0, 2) === 0 ? one(r.shuffle(disjoint(r, r.int(1, 7), 4, 2))) : one(free(r, r.int(1, 6), 30, 6))),
  groups: {
    basic: [
      one([[9, 12], [2, 5], [4, 7]]),
      one([[6, 8], [1, 3], [3, 6]]),
      one([[1, 10], [2, 3], [4, 5]]),
      one([[5, 9]]),
      (r: Rng) => one(r.shuffle(disjoint(r, 10, 6, 3))),
    ],
    edge: [
      one([[0, 1], [1, 2]]),
      one([[1, 2], [0, 1]]),
      one([[3, 7], [3, 4]]),
      one([[2, 6], [2, 6]]),
      one([[0, 1000000000]]),
      one([[999999999, 1000000000], [0, 1000000000]]),
    ],
    adversarial: [
      // A long crossing swallows short ones that finish before it does.
      one([[10, 20], [12, 13], [30, 31], [0, 5]]),
      // Neighbours in the given order never overlap, but the outer two do.
      one([[1, 5], [20, 25], [4, 8]]),
      (r: Rng) => one(r.shuffle(disjoint(r, 400, 3, 0))),
      // Exactly one clash, late in time and far apart in the input.
      (r: Rng) => {
        const xs = disjoint(r, 400, 10, 2);
        xs[390][1] = xs[391][0] + 1;
        return one(r.shuffle(xs));
      },
      (r: Rng) => one(free(r, 300, 1000000, 200)),
    ],
    perf: [
      (r: Rng) => one(r.shuffle(disjoint(r, 100000, 5000, 3))),
      (r: Rng) => {
        const xs = disjoint(r, 100000, 5000, 3);
        xs[99998][1] = xs[99999][0] + 1;
        return one(r.shuffle(xs));
      },
      (r: Rng) => one(disjoint(r, 100000, 9000, 0).reverse()),
    ],
  },
};

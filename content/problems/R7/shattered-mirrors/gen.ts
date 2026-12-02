import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const MIN = -2147483648;
const MAX = 2147483647;
const BILLION = 1_000_000_000;
const io = (a: number[], k: number) => [`[${a.join(",")}]`, String(k)];
const asc = (a: number[]) => [...a].sort((x, y) => x - y);
const desc = (a: number[]) => asc(a).reverse();

export const gen: GenModule = {
  small: (r) => {
    const wide = r.int(0, 2) === 0;
    const a = r.ints(r.int(1, 12), wide ? MIN : -12, wide ? MAX : 12);
    return io(a, r.pick([1, 2, 2, 3, 5, BILLION]));
  },
  groups: {
    basic: [
      io([5, 1, 4, 2], 2),
      io([3, 2, 1], 1),
      io([-4, -3], 2),
      io([2, 4, 3, 5, 1], 2),
      (r: Rng) => io(r.ints(20, -30, 30), 3),
    ],
    edge: [
      io([7], 3),
      io([1, 1], 1),
      // Equal products: 4 > 2 * 2 is false.
      io([4, 2], 2),
      io([MAX, MIN], 1),
      io([MAX, MIN, MAX, MIN], BILLION),
      // 0 > k * 0 never holds; negatives to the right of zero always shatter.
      io([0, 0, -1, 0, -1], BILLION),
      io(Array.from({ length: 40 }, (_, i) => 40 - i), 2),
    ],
    adversarial: [
      // k * a[j] overflows int on almost every pair.
      (r: Rng) => io(r.ints(3000, MIN, MAX), BILLION),
      (r: Rng) => io(r.ints(3000, MIN, MAX), 2),
      // Odd values divided by k: floor(a[i] / k) loses the remainder (5 / 2 = 2, yet 5 > 4).
      (r: Rng) => io(r.ints(3000, -50, 50).map((x) => 2 * x + 1), 2),
      // Sorted halves where the counting order and the merge order disagree.
      (r: Rng) => io([...asc(r.ints(1500, 1, 1000)), ...asc(r.ints(1500, 1, 1000))], 3),
      (r: Rng) => io(r.ints(4000, -1000, 1000), 2),
      (r: Rng) => io(r.ints(4000, -3, 3), 1),
    ],
    perf: [
      io(Array.from({ length: 100000 }, (_, i) => 100000 - i), 1),
      (r: Rng) => io(desc(r.ints(100000, MIN, MAX)), 2),
      (r: Rng) => io(r.ints(100000, MIN, MAX), 2),
      (r: Rng) => io(r.ints(100000, MIN, MAX), BILLION),
      (r: Rng) => io(r.ints(100000, -5, 5), 1),
      (r: Rng) => io(asc(r.ints(100000, MIN, MAX)), 3),
    ],
  },
};

import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

// Each test: n, then the hidden first flooded chart (only the judge's probe sees it).
const t = (n: number, firstWet: number): string[] => [String(n), String(firstWet)];
const MAX = 2147483647;
const anyFirst = (r: Rng, n: number) => t(n, r.int(1, n));

export const gen: GenModule = {
  small: (r) => {
    const n = r.int(1, 64);
    return t(n, r.int(1, n));
  },
  groups: {
    basic: [t(8, 5), t(10, 1), t(10, 10), t(100, 37), t(7, 4), (r: Rng) => anyFirst(r, r.int(2, 1000))],
    edge: [
      // n = 1: the budget is zero probes, and the answer is already known.
      t(1, 1),
      t(2, 1),
      t(2, 2),
      t(3, 2),
      t(3, 3),
      t(MAX, 1),
      t(MAX, MAX),
      t(MAX, MAX - 1),
    ],
    adversarial: [
      // Powers of two leave no spare probe: probing chart n wastes the one the search needs.
      t(4, 4),
      t(4, 1),
      t(16, 16),
      t(1024, 1024),
      t(1024, 513),
      t(1 << 30, 1 << 30),
      t(1 << 30, 1),
      // Both ends above 2^30: (lo + hi) / 2 overflows.
      t(MAX, 2000000000),
      t(MAX - 1, MAX - 2),
      (r: Rng) => anyFirst(r, 1 << r.int(5, 29)),
      (r: Rng) => t(MAX, r.int(1 << 30, MAX)),
    ],
    perf: [(r: Rng) => anyFirst(r, r.int(1 << 30, MAX)), (r: Rng) => anyFirst(r, r.int(1, 1 << 20))],
  },
  randomCount: { basic: 6, adversarial: 8, perf: 12 },
};

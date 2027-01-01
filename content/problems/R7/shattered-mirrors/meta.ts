import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "shattered-mirrors",
  region: "R7",
  title: "Shattered Mirrors",
  difficulty: "H",
  patterns: ["recursion", "sorting"],
  signals: [
    "count pairs i < j with a[i] > k * a[j]",
    "n up to 2 * 10^5, so no O(n^2) pair scan",
    "k * a[j] overflows 32 bits",
    "the counting condition is not the sorting order: count and merge in separate passes",
  ],
  prerequisites: ["toppled-pillars"],
  parSeconds: 2100,
  complexity: { time: "O(n log n)", space: "O(n)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.15, edge: 0.15, adversarial: 0.3, perf: 0.4 },
  similar: [{ name: "Reverse Pairs", lcNumber: 493 }],
  spec: {
    kind: "function",
    name: "shatteredMirrors",
    returns: "long long",
    params: [
      { type: "vector<int>&", name: "shards" },
      { type: "int", name: "k" },
    ],
  },
};

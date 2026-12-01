import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "toppled-pillars",
  region: "R7",
  title: "Toppled Pillars",
  difficulty: "M",
  patterns: ["recursion", "sorting"],
  signals: ["count pairs i < j with a[i] > a[j]", "n up to 2 * 10^5, so no O(n^2) pair scan", "the count can exceed 2^31", "merge sort sees every cross pair exactly once"],
  prerequisites: ["shard-order"],
  parSeconds: 1500,
  complexity: { time: "O(n log n)", space: "O(n)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Global and Local Inversions", lcNumber: 775 }],
  spec: { kind: "function", name: "toppledPillars", returns: "long long", params: [{ type: "vector<int>&", name: "heights" }] },
};

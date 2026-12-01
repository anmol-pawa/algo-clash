import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "shard-order",
  region: "R7",
  title: "Shard Order",
  difficulty: "M",
  patterns: ["recursion", "sorting"],
  signals: ["sort without the library sort", "guaranteed O(n log n) even on sorted or reversed input", "split in half, solve each half, combine", "merge two sorted runs"],
  prerequisites: ["zipper-merge"],
  parSeconds: 1200,
  complexity: { time: "O(n log n)", space: "O(n)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Sort an Array", lcNumber: 912 }],
  spec: { kind: "function", name: "shardOrder", returns: "vector<int>", params: [{ type: "vector<int>&", name: "shards" }] },
};

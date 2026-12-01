import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "relic-rank",
  region: "R7",
  title: "Relic Rank",
  difficulty: "M",
  patterns: ["recursion", "sorting"],
  signals: ["k-th largest", "duplicates count separately", "one order statistic, not the whole sorted order", "partition around a pivot"],
  prerequisites: ["shard-order"],
  parSeconds: 1200,
  complexity: { time: "O(n)", space: "O(1)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Kth Largest Element in an Array", lcNumber: 215 }],
  spec: { kind: "function", name: "relicRank", returns: "int", params: [{ type: "vector<int>&", name: "relics" }, { type: "int", name: "k" }] },
};

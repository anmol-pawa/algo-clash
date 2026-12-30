import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "grid-rank",
  region: "R8",
  title: "Grid Rank",
  difficulty: "M",
  patterns: ["binary-search"],
  signals: ["k-th smallest in a grid sorted by rows and by columns", "counting how many values are at most v is easy", "search over values, not positions", "the answer must be a value in the grid"],
  prerequisites: ["chart-grid", "ferry-ledger"],
  parSeconds: 1500,
  complexity: { time: "O(n log R)", space: "O(1)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [
    { name: "Kth Smallest Element in a Sorted Matrix", lcNumber: 378 },
    { name: "Kth Smallest Number in Multiplication Table", lcNumber: 668 },
  ],
  spec: { kind: "function", name: "gridRank", returns: "int", params: [{ type: "const vector<vector<int>>&", name: "grid" }, { type: "int", name: "k" }] },
};

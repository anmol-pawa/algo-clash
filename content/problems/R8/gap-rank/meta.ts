import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "gap-rank",
  region: "R8",
  title: "Gap Rank",
  difficulty: "H",
  patterns: ["binary-search", "two-pointers", "sorting"],
  signals: ["k-th smallest over all pairs", "far too many pairs to list", "counting pairs within a distance is a sliding window", "search over the answer value"],
  prerequisites: ["grid-rank"],
  parSeconds: 2100,
  complexity: { time: "O(n log n + n log W)", space: "O(n)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Find K-th Smallest Pair Distance", lcNumber: 719 }],
  spec: { kind: "function", name: "gapRank", returns: "int", params: [{ type: "const vector<int>&", name: "marks" }, { type: "long long", name: "k" }] },
};

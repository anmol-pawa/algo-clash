import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "swaying-forks",
  region: "R10",
  title: "Swaying Forks",
  difficulty: "M",
  patterns: ["tree"],
  signals: ["compare the heights of the two sides", "count over all nodes, so no early exit", "the same heights are needed again by every ancestor"],
  prerequisites: ["tree-height"],
  parSeconds: 1080,
  complexity: { time: "O(n)", space: "O(h)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Balanced Binary Tree", lcNumber: 110 }],
  spec: { kind: "function", name: "countSwaying", returns: "int", params: [{ type: "TreeNode*", name: "root" }, { type: "int", name: "slack" }] },
};

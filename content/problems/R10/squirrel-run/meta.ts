import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "squirrel-run",
  region: "R10",
  title: "Squirrel Run",
  difficulty: "M",
  patterns: ["tree"],
  signals: ["longest path between any two nodes", "the path may miss the root", "heights of both children are needed at every node"],
  prerequisites: ["tree-height"],
  parSeconds: 1080,
  complexity: { time: "O(n)", space: "O(h)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Diameter of Binary Tree", lcNumber: 543 }],
  spec: { kind: "function", name: "longestRun", returns: "int", params: [{ type: "TreeNode*", name: "root" }] },
};

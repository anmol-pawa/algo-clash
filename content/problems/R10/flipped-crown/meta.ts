import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "flipped-crown",
  region: "R10",
  title: "Flipped Crown",
  difficulty: "E",
  patterns: ["tree"],
  signals: ["left and right trade places", "at every node, not only the root", "return the same root"],
  prerequisites: ["tree-height"],
  parSeconds: 480,
  complexity: { time: "O(n)", space: "O(h)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Invert Binary Tree", lcNumber: 226 }],
  spec: { kind: "function", name: "flipCrown", returns: "TreeNode*", params: [{ type: "TreeNode*", name: "root" }] },
};

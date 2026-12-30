import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "pond-reflection",
  region: "R10",
  title: "Pond Reflection",
  difficulty: "E",
  patterns: ["tree"],
  signals: ["mirror image of itself", "compare two subtrees at the same time", "shape matters as well as values"],
  prerequisites: ["tree-height"],
  parSeconds: 600,
  complexity: { time: "O(n)", space: "O(h)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Symmetric Tree", lcNumber: 101 }],
  spec: { kind: "function", name: "isReflection", returns: "bool", params: [{ type: "TreeNode*", name: "root" }] },
};

import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "three-herds",
  region: "R9",
  title: "Three Herds",
  difficulty: "M",
  patterns: ["sorting", "two-pointers"],
  signals: ["only three distinct values", "rearrange in place", "one pass with constant extra space", "partition into less, equal and greater"],
  prerequisites: ["clear-the-deck"],
  parSeconds: 900,
  complexity: { time: "O(n)", space: "O(1)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Sort Colors", lcNumber: 75 }],
  spec: { kind: "function", name: "threeHerds", returns: "void", params: [{ type: "vector<int>&", name: "line" }], outParam: "line" },
};

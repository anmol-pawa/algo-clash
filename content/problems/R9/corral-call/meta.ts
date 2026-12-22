import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "corral-call",
  region: "R9",
  title: "Corral Call",
  difficulty: "M",
  patterns: ["sorting", "hash-lookup"],
  signals: ["a given list goes first, in its own order", "most frequent first, ties by smaller value", "a sort key with several levels"],
  prerequisites: ["parade-order"],
  parSeconds: 1200,
  complexity: { time: "O(n log n)", space: "O(n)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Relative Sort Array", lcNumber: 1122 }, { name: "Sort Array by Increasing Frequency", lcNumber: 1636 }],
  spec: { kind: "function", name: "corralCall", returns: "vector<int>", params: [{ type: "const vector<int>&", name: "brands" }, { type: "const vector<int>&", name: "called" }] },
};

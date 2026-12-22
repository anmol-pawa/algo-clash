import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "trail-rank",
  region: "R9",
  title: "Trail Rank",
  difficulty: "M",
  patterns: ["sorting"],
  signals: ["at least r items that are each at least r", "the answer can never exceed the number of items", "largest threshold that still holds"],
  prerequisites: ["crate-order"],
  parSeconds: 1080,
  complexity: { time: "O(n)", space: "O(n)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "H-Index", lcNumber: 274 }],
  spec: { kind: "function", name: "trailRank", returns: "int", params: [{ type: "const vector<int>&", name: "wagons" }] },
};

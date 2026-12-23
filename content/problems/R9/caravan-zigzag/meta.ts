import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "caravan-zigzag",
  region: "R9",
  title: "Caravan Zigzag",
  difficulty: "M",
  patterns: ["sorting"],
  signals: ["low, high, low, high", "strictly alternating order", "any valid arrangement is accepted", "equal values must be kept apart"],
  prerequisites: ["three-herds"],
  parSeconds: 1500,
  complexity: { time: "O(n log n)", space: "O(n)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.35, perf: 0.25 },
  similar: [{ name: "Wiggle Sort II", lcNumber: 324 }],
  spec: { kind: "function", name: "caravanZigzag", returns: "void", params: [{ type: "vector<int>&", name: "loads" }], outParam: "loads", checker: "strict-wiggle" },
};

import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "lantern-oil",
  region: "R8",
  title: "Lantern Oil",
  difficulty: "M",
  patterns: ["binary-search"],
  signals: ["slowest rate that still finishes in time", "a yes/no check that gets easier as the rate grows", "round up per item", "hours can be far more than items"],
  prerequisites: ["ferry-ledger"],
  parSeconds: 1200,
  complexity: { time: "O(n log M)", space: "O(1)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Koko Eating Bananas", lcNumber: 875 }],
  spec: { kind: "function", name: "lanternOil", returns: "int", params: [{ type: "const vector<int>&", name: "lanterns" }, { type: "int", name: "hours" }] },
};

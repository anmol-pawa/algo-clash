import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "ferry-ledger",
  region: "R8",
  title: "Ferry Ledger",
  difficulty: "M",
  patterns: ["binary-search", "greedy"],
  signals: ["minimise the maximum", "smallest capacity that works", "a yes/no check that gets easier as the capacity grows", "order must be kept"],
  prerequisites: ["tide-span"],
  parSeconds: 1200,
  complexity: { time: "O(n log S)", space: "O(1)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Capacity To Ship Packages Within D Days", lcNumber: 1011 }],
  spec: { kind: "function", name: "ferryLedger", returns: "long long", params: [{ type: "const vector<int>&", name: "crates" }, { type: "int", name: "days" }] },
};

import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "convoy-split",
  region: "R8",
  title: "Convoy Split",
  difficulty: "H",
  patterns: ["binary-search", "greedy"],
  signals: ["split into exactly k consecutive non-empty groups", "minimise the heaviest group", "return the split itself, not only its cost", "a tie-break that prefers earlier groups long"],
  prerequisites: ["ferry-ledger"],
  parSeconds: 2100,
  complexity: { time: "O(n log S)", space: "O(1)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Split Array Largest Sum", lcNumber: 410 }],
  spec: { kind: "function", name: "convoySplit", returns: "vector<int>", params: [{ type: "const vector<int>&", name: "loads" }, { type: "int", name: "k" }] },
};

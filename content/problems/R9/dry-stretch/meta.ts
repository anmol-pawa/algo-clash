import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "dry-stretch",
  region: "R9",
  title: "Dry Stretch",
  difficulty: "M",
  patterns: ["sorting"],
  signals: ["neighbours in sorted order", "linear time is asked for", "values up to 10^9, too wide to count one by one", "only the largest gap matters"],
  prerequisites: ["trail-rank"],
  parSeconds: 1800,
  complexity: { time: "O(n)", space: "O(n)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.35, perf: 0.25 },
  similar: [{ name: "Maximum Gap", lcNumber: 164 }],
  spec: { kind: "function", name: "dryStretch", returns: "int", params: [{ type: "const vector<int>&", name: "wells" }] },
};

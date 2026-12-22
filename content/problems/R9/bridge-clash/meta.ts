import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "bridge-clash",
  region: "R9",
  title: "Bridge Clash",
  difficulty: "E",
  patterns: ["sorting", "intervals"],
  signals: ["start and end times in no particular order", "can one resource serve every booking", "sort by start, then compare neighbours"],
  prerequisites: ["crate-order"],
  parSeconds: 720,
  complexity: { time: "O(n log n)", space: "O(n)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Meeting Rooms", lcNumber: 252 }],
  spec: { kind: "function", name: "bridgeClash", returns: "int", params: [{ type: "const vector<vector<int>>&", name: "crossings" }] },
};

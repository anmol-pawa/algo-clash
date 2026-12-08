import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "turned-charts",
  region: "R8",
  title: "Turned Charts",
  difficulty: "M",
  patterns: ["binary-search"],
  signals: ["sorted, then rotated", "distinct values", "find the rotation point", "many lookups on a read-only array"],
  prerequisites: ["tide-span"],
  parSeconds: 1200,
  complexity: { time: "O((q + 1) log n)", space: "O(q)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [
    { name: "Search in Rotated Sorted Array", lcNumber: 33 },
    { name: "Find Minimum in Rotated Sorted Array", lcNumber: 153 },
  ],
  spec: { kind: "function", name: "turnedCharts", returns: "vector<int>", params: [{ type: "const vector<int>&", name: "marks" }, { type: "const vector<int>&", name: "queries" }] },
};

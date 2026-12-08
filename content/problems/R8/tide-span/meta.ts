import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "tide-span",
  region: "R8",
  title: "Tide Span",
  difficulty: "M",
  patterns: ["binary-search"],
  signals: ["sorted array with repeats", "first and last position", "many queries on a read-only array", "a run of equal values can be huge"],
  prerequisites: ["shelf-rank"],
  parSeconds: 900,
  complexity: { time: "O(q log n)", space: "O(q)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.2, perf: 0.4 },
  similar: [{ name: "Find First and Last Position of Element in Sorted Array", lcNumber: 34 }],
  spec: { kind: "function", name: "tideSpan", returns: "vector<vector<int>>", params: [{ type: "const vector<int>&", name: "readings" }, { type: "const vector<int>&", name: "queries" }] },
};

import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "twin-tides",
  region: "R8",
  title: "Twin Tides",
  difficulty: "H",
  patterns: ["binary-search"],
  signals: ["median of two sorted sequences without merging them", "many questions about the same two arrays", "a cut in one array fixes the cut in the other", "logarithmic time per question"],
  prerequisites: ["tide-span", "chart-grid"],
  parSeconds: 2100,
  complexity: { time: "O(m + n + q log min(m, n))", space: "O(1)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Median of Two Sorted Arrays", lcNumber: 4 }],
  spec: {
    kind: "function",
    name: "twinTides",
    returns: "vector<double>",
    params: [
      { type: "const vector<int>&", name: "east" },
      { type: "const vector<int>&", name: "west" },
      { type: "const vector<vector<int>>&", name: "queries" },
    ],
  },
};

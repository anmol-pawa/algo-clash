import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "chart-grid",
  region: "R8",
  title: "Chart Grid",
  difficulty: "M",
  patterns: ["binary-search"],
  signals: ["each row continues where the previous one ended", "read row by row, the grid is one sorted list", "index arithmetic between 1D and 2D", "many lookups on a read-only grid"],
  prerequisites: ["tide-span"],
  parSeconds: 1200,
  complexity: { time: "O(q log(m * n))", space: "O(q)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [
    { name: "Search a 2D Matrix", lcNumber: 74 },
    { name: "Search a 2D Matrix II", lcNumber: 240 },
  ],
  spec: { kind: "function", name: "chartGrid", returns: "vector<vector<int>>", params: [{ type: "const vector<vector<int>>&", name: "chart" }, { type: "const vector<int>&", name: "queries" }] },
};

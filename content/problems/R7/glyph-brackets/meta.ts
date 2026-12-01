import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "glyph-brackets",
  region: "R7",
  title: "Glyph Brackets",
  difficulty: "M",
  patterns: ["recursion", "dp-advanced"],
  signals: ["every way to add parentheses", "split at each operator, solve both sides", "the same sub-expression is solved again and again", "only the extremes are asked for, not the full list"],
  prerequisites: ["rune-surge"],
  parSeconds: 1500,
  complexity: { time: "O(n^3)", space: "O(n^2)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.3, perf: 0.3 },
  similar: [{ name: "Different Ways to Add Parentheses", lcNumber: 241 }],
  spec: { kind: "function", name: "glyphBrackets", returns: "vector<long long>", params: [{ type: "string", name: "expression" }] },
};

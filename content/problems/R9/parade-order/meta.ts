import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "parade-order",
  region: "R9",
  title: "Parade Order",
  difficulty: "M",
  patterns: ["sorting", "hash-lookup"],
  signals: ["a custom alphabet decides the order", "items not in the list go last", "keep the original relative order"],
  prerequisites: ["crate-order", "letter-tally"],
  parSeconds: 900,
  complexity: { time: "O(n)", space: "O(n)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Custom Sort String", lcNumber: 791 }],
  spec: { kind: "function", name: "paradeOrder", returns: "string", params: [{ type: "const string&", name: "order" }, { type: "const string&", name: "parade" }] },
};

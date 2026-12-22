import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { constraintStats, parseInline, parseStatement } from "../lib/ui/statement";
import { buildVerdictView, firstDiffIndex } from "../lib/ui/verdictView";
import type { JudgeResult } from "../lib/judge/judge";

describe("statement markdown", () => {
  it("parses inline code and bold without emitting HTML", () => {
    expect(parseInline("a `x<y` **b** <b>c</b>")).toEqual([
      { kind: "text", text: "a " },
      { kind: "code", text: "x<y" },
      { kind: "text", text: " " },
      { kind: "bold", text: "b" },
      { kind: "text", text: " <b>c</b>" },
    ]);
  });
  it("parses a real problem into title, sections and constraint stats", () => {
    const md = readFileSync("content/problems/R6/crate-brackets/problem.md", "utf8");
    const st = parseStatement(md);
    expect(st.title).toBe("Crate Brackets");
    expect(st.sections.map((s) => s.heading)).toEqual(["", "Examples", "Constraints"]);
    const stats = constraintStats(st.sections[2]);
    expect(stats[0].value).toBe("0 <= s.length() <= 100000");
    expect(stats.length).toBe(3);
  });
  it("keeps a prose constraint in reading order", () => {
    const st = parseStatement("# T\n\n## Constraints\n\n- `x[i]` is `0`, `1` or `2`\n");
    const [stat] = constraintStats(st.sections[0]);
    expect(stat.parts.map((p) => p.text).join("")).toBe("x[i] is 0, 1 or 2");
  });
  it("keeps numbered rules as separate list items", () => {
    const st = parseStatement("# T\n\nIn this order:\n1. Listed `a` first.\n2. Then the rest.\n- a bullet\n\n10 is not a list.\n");
    const kinds = st.sections[0].blocks.map((b) => b.kind);
    expect(kinds).toEqual(["p", "ol", "ul", "p"]);
    const ol = st.sections[0].blocks[1];
    expect(ol.kind === "ol" && ol.items.map((it) => it.map((x) => x.text).join(""))).toEqual(["Listed a first.", "Then the rest."]);
  });
});

describe("verdict view", () => {
  const tests = [{ input: "\"()\"", expected: "true", group: "basic" }, { input: "\"(\"", expected: "false", group: "edge" }];
  it("shows a diff for the first wrong answer", () => {
    const r: JudgeResult = { verdict: "WA", failedAt: 1, maxMs: 3, outcomes: [{ verdict: "AC", wallMs: 1 }, { verdict: "WA", wallMs: 2, got: "true", expected: "false", reason: "Wrong answer." }] };
    const v = buildVerdictView(r, tests);
    expect(v.tone).toBe("lose");
    expect(v.passed).toBe(1);
    expect(v.detail).toContain("Test 2 (edge)");
    expect(v.diff).toEqual({ input: "\"(\"", expected: "false", got: "true", firstDiff: 0 });
  });
  it("exposes the failing input for WA, TLE and RE but not for AC or CE (Debug Lens)", () => {
    const fail = (verdict: "WA" | "TLE" | "RE") => buildVerdictView({ verdict, failedAt: 1, maxMs: 3, outcomes: [{ verdict: "AC", wallMs: 1 }, { verdict, wallMs: 2 }] }, tests);
    for (const v of ["WA", "TLE", "RE"] as const) expect(fail(v).failInput).toBe("\"(\"");
    expect(buildVerdictView({ verdict: "AC", failedAt: null, maxMs: 1, outcomes: [] }, tests).failInput).toBeUndefined();
    const probed = buildVerdictView({ verdict: "AC", failedAt: null, maxMs: 1, outcomes: [], probes: { used: 31, budget: 31, test: 4 } }, tests);
    expect(probed.detail).toContain("Probes: 31 of 31 on test 5.");
    expect(buildVerdictView({ verdict: "CE", failedAt: null, maxMs: 0, outcomes: [], diagnostics: "x" }, tests).failInput).toBeUndefined();
  });
  it("reports AC and CE", () => {
    const ac = buildVerdictView({ verdict: "AC", failedAt: null, maxMs: 7, outcomes: tests.map(() => ({ verdict: "AC" as const, wallMs: 7 })) }, tests);
    expect(ac.tone).toBe("win");
    expect(ac.detail).toContain("All 2 tests passed");
    const ce = buildVerdictView({ verdict: "CE", failedAt: null, maxMs: 0, outcomes: [], diagnostics: "x", firstError: { line: 4, column: 1, message: "expected ';'", entry: null } }, tests);
    expect(ce.tone).toBe("warn");
    expect(ce.compile?.line).toBe(4);
  });
  it("finds the first differing character", () => {
    expect(firstDiffIndex("[0,1]", "[0,2]")).toBe(3);
    expect(firstDiffIndex("ab", "abc")).toBe(2);
  });
});

describe("statement fenced code blocks", () => {
  it("keeps a fenced block verbatim as a pre block, between paragraphs", () => {
    const st = parseStatement("# T\n\nCall this:\n\n```cpp\nbool isFlooded(int chart);  // `chart` is 1-based\n  int x = 2 * 3;\n```\n\nThen return.\n");
    const blocks = st.sections[0].blocks;
    expect(blocks.map((b) => b.kind)).toEqual(["p", "pre", "p"]);
    expect(blocks[1]).toEqual({ kind: "pre", lang: "cpp", text: "bool isFlooded(int chart);  // `chart` is 1-based\n  int x = 2 * 3;" });
  });
  it("closes a paragraph that runs straight into a fence, and keeps an unclosed fence's text", () => {
    const st = parseStatement("Before\n```\na\n- not a list");
    expect(st.sections[0].blocks).toEqual([{ kind: "p", inline: [{ kind: "text", text: "Before" }] }, { kind: "pre", lang: "", text: "a\n- not a list" }]);
  });
  it("renders every shipped statement's fences as pre blocks (no stray backticks left in prose)", async () => {
    const { problemCatalog } = await import("../content/gyms/catalog");
    for (const [id, p] of Object.entries(problemCatalog)) {
      const st = parseStatement(p.statement);
      for (const sec of st.sections) for (const b of sec.blocks) {
        if (b.kind === "p") expect(b.inline.some((x) => x.kind === "text" && x.text.includes("```")), id).toBe(false);
      }
    }
  });
});

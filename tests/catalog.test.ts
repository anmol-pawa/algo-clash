import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { problemCatalog } from "../content/gyms/catalog";
import { starterFor } from "../lib/judge/starter";
import { validateComplexityClaim, validateMeta } from "../lib/content/validate";
import { promptIssues } from "../lib/journal/prompt";

const root = join(process.cwd(), "content", "problems");
const onDisk = readdirSync(root).flatMap((region) => readdirSync(join(root, region)).map((id) => ({ region, id })));

describe("problem catalog", () => {
  it("covers every problem package (run `npm run catalog:gen` if this fails)", () => {
    expect(Object.keys(problemCatalog).sort()).toEqual(onDisk.map((p) => p.id).sort());
  });
  it("embeds each statement verbatim and matches the folder region", () => {
    for (const { region, id } of onDisk) {
      expect(problemCatalog[id].statement).toBe(readFileSync(join(root, region, id, "problem.md"), "utf8"));
      expect(problemCatalog[id].meta.region).toBe(region);
    }
  });
  it("generates a starter naming the entry point for every spec", () => {
    for (const { meta } of Object.values(problemCatalog)) {
      const s = starterFor(meta.spec);
      expect(s).toContain("// TODO");
      if (meta.spec.kind !== "design") expect(s).toContain(`${meta.spec.name}(`);
      if (meta.spec.kind === "interactive") expect(s).toContain(`// The judge provides: ${meta.spec.probe.returns} ${meta.spec.probe.name}(`);
      if (meta.spec.kind === "design") for (const m of meta.spec.methods) expect(s).toContain(`${m.name}(`);
    }
  });
  it("every shipped problem has a complexity its editorial states", () => {
    for (const e of Object.values(problemCatalog)) {
      expect(validateMeta(e.meta, new Set([e.meta.id, ...e.meta.prerequisites])).filter((x) => x.startsWith("complexity"))).toEqual([]);
      expect(validateComplexityClaim(e.meta.complexity, e.editorial), e.meta.id).toEqual([]);
    }
  });
  it("loads lazy tests", async () => {
    expect((await problemCatalog["run-squash"].loadTests()).length).toBeGreaterThan(5);
  });
});

describe("catalog debrief content", () => {
  it("embeds the editorial and reference solution verbatim", () => {
    for (const { region, id } of onDisk) {
      expect(problemCatalog[id].editorial).toBe(readFileSync(join(root, region, id, "editorial.md"), "utf8"));
      expect(problemCatalog[id].reference).toBe(readFileSync(join(root, region, id, "solution.cpp"), "utf8"));
    }
  });
  it("ships well-formed elaborative prompts where present", () => {
    const withPrompt = Object.values(problemCatalog).filter((p) => p.prompt);
    expect(withPrompt.length).toBeGreaterThanOrEqual(2);
    for (const p of withPrompt) expect(promptIssues(p.prompt!), p.meta.id).toEqual([]);
  });
});

/** Gyms and scrolls keep hand-written copies of some statements: their limits must stay equal to the package's problem.md. */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const packages = join(process.cwd(), "content", "problems");
const statements = new Map<string, string>();
for (const region of readdirSync(packages)) {
  for (const id of readdirSync(join(packages, region))) {
    const text = readFileSync(join(packages, region, id, "problem.md"), "utf8");
    statements.set(text.split("\n")[0], text);
  }
}

/** Template literals that hold a whole statement ("# Title ..."), with escaped backticks restored. */
const copies = ["content/gyms/kits.ts", "content/scrolls/kits.ts"].flatMap((file) =>
  [...readFileSync(join(process.cwd(), file), "utf8").matchAll(/`(# (?:[^`\\]|\\.)*)`/g)].map((m) => ({ file, text: m[1].replace(/\\(.)/g, "$1") })));

describe("copied statements", () => {
  it("finds the copies", () => expect(copies.length).toBeGreaterThanOrEqual(20));
  for (const { file, text } of copies) {
    const title = text.split("\n")[0];
    it(`${title.slice(2)} in ${file} has the package's limits`, () => {
      const original = statements.get(title)?.split("\n") ?? [];
      const limits = (lines: string[]) => lines.filter((l) => l.startsWith("- `") && l.includes("<="));
      expect(limits(text.split("\n"))).toEqual(limits(original));
    });
  }
});

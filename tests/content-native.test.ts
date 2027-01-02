import { describe, expect, it } from "vitest";
import { spawnSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { compileNative, findRejection, runNative, findPackages } from "@/lib/content/native";
import { makeRng, seedFor } from "@/lib/content/rng";
import type { FunctionSpec } from "@/lib/judge/harness/driver";

const spec: FunctionSpec = { kind: "function", name: "addOne", returns: "int", params: [{ type: "int", name: "x" }] };
const cache = mkdtempSync(join(tmpdir(), "native-"));

describe("rng", () => {
  it("is deterministic per seed and respects bounds", () => {
    const a = makeRng(42).ints(50, -5, 5);
    expect(a).toEqual(makeRng(42).ints(50, -5, 5));
    expect(a.every((v) => v >= -5 && v <= 5)).toBe(true);
    expect(new Set(a).size).toBeGreaterThan(5);
  });
  it("shuffles into a permutation and seeds are stable per label", () => {
    const s = makeRng(7).shuffle([1, 2, 3, 4, 5, 6]);
    expect([...s].sort()).toEqual([1, 2, 3, 4, 5, 6]);
    expect(seedFor("p", "basic")).toBe(seedFor("p", "basic"));
    expect(seedFor("p", "basic")).not.toBe(seedFor("p", "edge"));
  });
});

describe("native runner", () => {
  const code = "class Solution { public: int addOne(int x) { return x + 1; } };";
  it("compiles, caches and runs a batch", () => {
    const c = compileNative(spec, code, cache);
    expect(c.ok).toBe(true);
    expect(compileNative(spec, code, cache).bin).toBe(c.bin);
    const r = runNative(c.bin, [["1"], ["41"]], 5000);
    expect(r).toMatchObject({ status: "ok", outputs: ["2", "42"] });
  });
  it("reports compile errors", () => {
    const c = compileNative(spec, "class Solution { public: int addOne(int x) { return y; } };", cache);
    expect(c.ok).toBe(false);
    expect(c.diagnostics).toContain("error");
  });
  it("maps a hang to TLE and a crash to RE", () => {
    const hang = compileNative(spec, "class Solution { public: int addOne(int x) { volatile long i = 0; while (true) i = i + 1; return x; } };", cache);
    expect(runNative(hang.bin, [["1"]], 300).status).toBe("TLE");
    const crash = compileNative(spec, "class Solution { public: int addOne(int x) { std::abort(); } };", cache);
    expect(runNative(crash.bin, [["1"]], 3000).status).toBe("RE");
  });
  it("gives every test its own time limit, as the browser judge does", () => {
    // Waits 200 ms per test, and 3 s on x = 99.
    const wait = compileNative(spec, `class Solution { public: int addOne(int x) {
      const auto end = chrono::steady_clock::now() + chrono::milliseconds(x == 99 ? 3000 : 200);
      while (chrono::steady_clock::now() < end) {}
      return x == 50 ? 0 : x + 1;
    } };`, cache);
    expect(wait.diagnostics).toBe("");
    const eight = ["1", "2", "3", "4", "5", "6", "7", "8"].map((x) => [x]);
    const accepts = (tests: string[][]) => (i: number, out: string) => Number(out) === Number(tests[i][0]) + 1;
    // All tests together take 1.6 s, more than the limit, but no single test does.
    expect(runNative(wait.bin, eight, 1000).status).toBe("TLE");
    expect(findRejection(wait.bin, eight, 1000, accepts(eight))).toBeNull();
    const slow = [...eight, ["99"]];
    expect(findRejection(wait.bin, slow, 1000, accepts(slow))).toMatch(/^TLE on test 8/);
    // A wrong answer is found inside a batch that is too slow in total, and inside a fast one.
    const wrong = [["50"], ...eight];
    expect(findRejection(wait.bin, wrong, 1000, accepts(wrong))).toBe("WA on test 0");
    expect(findRejection(wait.bin, [["50"]], 1000, accepts([["50"]]))).toBe("WA on test 0");
  });
  it("reads input lines of any length, across the 64 KiB blocks of the harness", () => {
    const len: FunctionSpec = { kind: "function", name: "len", returns: "int", params: [{ type: "string", name: "s" }] };
    const c = compileNative(len, "class Solution { public: int len(string s) { return (int)s.size(); } };", cache);
    expect(c.diagnostics).toBe("");
    // The first line ("1") and the quotes take 4 bytes, so these lengths put the newline around the end of the first block.
    for (const n of [0, 65530, 65531, 65532, 65533, 131068, 200000]) {
      expect(runNative(c.bin, [[`"${"a".repeat(n)}"`]], 5000).outputs).toEqual([String(n)]);
    }
    expect(runNative(c.bin, [['"abc"'], [`"${"b".repeat(70000)}"`], ['""']], 5000).outputs).toEqual(["3", "70000", "0"]);
    expect(spawnSync(c.bin, [], { input: '1\n"abc"', encoding: "utf8" }).stdout).toBe("3\n"); // no newline at the end
    expect(spawnSync(c.bin, [], { input: '2\n"abc"\n', encoding: "utf8" }).stderr).toContain("missing input line");
  });
  it("finds no packages in a missing root", () => {
    expect(findPackages(join(cache, "nope"))).toEqual([]);
  });
});

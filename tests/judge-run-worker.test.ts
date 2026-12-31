/** public/judge/run-worker.js on programs that trap: each must come back as a runtime error with a helpful reason. */
import { readFileSync } from "node:fs";
import * as toolchain from "@yowasp/clang";
import { describe, expect, it } from "vitest";
import { JUDGE_FLAGS, type CompileResult, type RunResult } from "@/lib/judge/client";
import { judgeProblem } from "@/lib/judge/judge";
import { judgeOne } from "@/lib/judge/verdict";
import { meta as leafSum } from "@/content/problems/R0/leaf-sum/meta";

const source = readFileSync("public/judge/run-worker.js", "utf8");

/** Load the worker script with a stand-in for its global scope and send it one job. */
function runInWorker(wasm: Uint8Array, stdin = ""): RunResult {
  let result: RunResult | undefined;
  const scope: { onmessage?: (e: { data: unknown }) => void; postMessage: (r: RunResult) => void } = { postMessage: (r) => { result = r; } };
  new Function("self", source)(scope);
  scope.onmessage!({ data: { wasm, stdin } });
  return result!;
}

/** A module with one memory page and a `_start` made of `code` (instructions without the final `end`). */
function program(code: number[]): Uint8Array {
  const name = (s: string) => [s.length, ...new TextEncoder().encode(s)];
  const section = (id: number, body: number[]) => [id, body.length, ...body];
  const body = [0, ...code, 0x0b];
  return new Uint8Array([
    0x00, 0x61, 0x73, 0x6d, 1, 0, 0, 0,
    ...section(1, [1, 0x60, 0, 0]),
    ...section(3, [1, 0]),
    ...section(5, [1, 0, 1]),
    ...section(7, [2, ...name("memory"), 2, 0, ...name("_start"), 0, 0]),
    ...section(10, [1, body.length, ...body]),
  ]);
}

const I32_CONST = 0x41, LOAD = [0x28, 2, 0], STORE = [0x36, 2, 0], DROP = 0x1a;

describe("run worker", () => {
  it("runs a program that ends normally", () => {
    expect(runInWorker(program([]))).toMatchObject({ status: "ok", exitCode: 0, stdout: "", memPages: 1 });
  });

  it.each([
    ["a read before the start of memory", [I32_CONST, 0x7c, ...LOAD, DROP], /^Out-of-bounds access/],
    ["a write past the end of memory", [I32_CONST, 0x80, 0x80, 0x04, I32_CONST, 7, ...STORE], /^Out-of-bounds access/],
    ["a division by zero", [I32_CONST, 1, I32_CONST, 0, 0x6d, DROP], /^Division by zero/],
    ["an abort", [0x00], /^The program aborted/],
    ["endless recursion", [0x10, 0], /^Stack overflow/],
  ])("reports %s as a runtime error", (_name, code, reason) => {
    const run = runInWorker(program(code));
    expect(run.status).toBe("RE");
    const outcome = judgeOne({ input: "", expected: "1" }, run);
    expect(outcome.verdict).toBe("RE");
    expect(outcome.reason).toMatch(reason);
  });
});

// The bundle exports runClang, which the compile worker uses too, but the package's type file leaves it out.
const { runClang } = toolchain as unknown as { runClang: toolchain.Command };

/** The browser's compiler and flags (see public/judge/compile-worker.js), run in Node. */
async function compile(source: string): Promise<CompileResult> {
  const shim = readFileSync("public/judge/stdc++.h", "utf8");
  const files = await runClang(
    ["clang++", "-std=c++20", "-fno-exceptions", ...JUDGE_FLAGS, "-isystem", "shim", "main.cpp", "-o", "main.wasm"],
    { "main.cpp": source, shim: { bits: { "stdc++.h": shim } } },
  );
  return { ok: true, wasm: files!["main.wasm"] as Uint8Array, diagnostics: "", timings: {} };
}

describe("browser compiler flags", () => {
  it("turn a null dereference into a runtime error, although WebAssembly can read address 0", async () => {
    const wrong = readFileSync("content/problems/R0/leaf-sum/wrong/no-null-check.cpp", "utf8");
    const tests = [{ input: "[1,2]", expected: "2" }];
    const run = async (wasm: Uint8Array, stdin: string) => runInWorker(wasm, stdin);
    const result = await judgeProblem(leafSum.spec, wrong, tests, { timeLimitMs: 10_000 }, { compile, run });
    expect(result.verdict).toBe("RE");
    expect(result.outcomes[0].reason).toMatch(/null pointer/);
  }, 120_000);
});

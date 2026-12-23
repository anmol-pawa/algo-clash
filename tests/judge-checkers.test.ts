import { describe, expect, it } from "vitest";
import { checkAnswer } from "@/lib/judge/checkers";
import { judgeOne } from "@/lib/judge/verdict";
import { buildVerdictView } from "@/lib/ui/verdictView";
import type { RunResult } from "@/lib/judge/client";

const wiggle = (input: string, got: string) => checkAnswer("strict-wiggle", input, got);
const ran = (stdout: string): RunResult => ({ status: "ok", exitCode: 0, stdout, stderr: "", wallMs: 3, detail: "", memPages: 0 });

describe("strict-wiggle checker", () => {
  it("accepts every valid order, not just the stored one", () => {
    for (const got of ["[2,4,1,3]", "[1,3,2,4]", "[1, 4, 2, 3]\n"]) expect(wiggle("[1,2,3,4]", got)).toBeNull();
    expect(wiggle("[7]", "[7]")).toBeNull();
  });
  it("names the step that breaks the pattern", () => {
    expect(wiggle("[4,5,5,6]", "[4,5,5,6]")).toBe("The pattern breaks at index 2: 5 must be less than 5.");
    expect(wiggle("[1,2]", "[2,1]")).toBe("The pattern breaks at index 1: 1 must be greater than 2.");
  });
  it("rejects changed values, wrong lengths and output that is not a list", () => {
    expect(wiggle("[1,2,3]", "[1,3,1]")).toMatch(/Not a rearrangement.*1 appears/);
    expect(wiggle("[1,2,3]", "[1,3]")).toBe("Expected 3 values, got 2.");
    for (const got of ["", "oops", "3", "[[1],2,3]"]) expect(wiggle("[1,2,3]", got)).toBe("The output is not a list of integers.");
  });
});

describe("judging with a checker", () => {
  const test = { input: "[1,2,3,4]", expected: "[2,4,1,3]" };
  it("accepts an answer that differs from the stored one", () => {
    expect(judgeOne(test, ran("[1,3,2,4]"), { checker: "strict-wiggle" }).verdict).toBe("AC");
    expect(judgeOne(test, ran("[1,3,2,4]")).verdict).toBe("WA");
  });
  it("shows the reason and labels the stored answer as one of many", () => {
    const o = judgeOne(test, ran("[1,2,3,4]"), { checker: "strict-wiggle" });
    const view = buildVerdictView({ verdict: "WA", failedAt: 0, outcomes: [o], maxMs: 3 }, [test]);
    expect(view.detail).toBe("Test 1: The pattern breaks at index 2: 3 must be less than 2.");
    expect(view.diff).toEqual({ input: "[1,2,3,4]", expected: "[2,4,1,3]", got: "[1,2,3,4]", anyValid: true });
  });
});

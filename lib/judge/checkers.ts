/**
 * Property checkers for problems with many valid answers (ARCH §2.3). A checker reads the test input and the
 * player's output and decides by the rule itself, not by comparing with the stored answer. Pure: no DOM.
 */
import { parseLc } from "./lc";

/** Returns null when `got` is a valid answer for `input`, else a short reason the player can act on. */
type Checker = (input: string, got: string) => string | null;

function intList(text: string): number[] | null {
  try {
    const v = parseLc(text.trim());
    return Array.isArray(v) && v.every((x) => Number.isInteger(x)) ? (v as number[]) : null;
  } catch {
    return null;
  }
}

/** Input line 1 is a list; the answer rearranges it so that a[0] < a[1] > a[2] < a[3] ... */
const strictWiggle: Checker = (input, got) => {
  const given = intList(input.split("\n")[0]);
  const answer = intList(got);
  if (!given) throw new Error("strict-wiggle: the test input is not a list of integers");
  if (!answer) return "The output is not a list of integers.";
  if (answer.length !== given.length) return `Expected ${given.length} values, got ${answer.length}.`;
  const left = new Map<number, number>();
  for (const v of given) left.set(v, (left.get(v) ?? 0) + 1);
  for (const v of answer) {
    const n = left.get(v) ?? 0;
    if (n === 0) return `Not a rearrangement of the input: ${v} appears too many times.`;
    left.set(v, n - 1);
  }
  for (let i = 1; i < answer.length; i++) {
    const [a, b] = [answer[i - 1], answer[i]];
    if (i % 2 === 1 ? a >= b : a <= b) return `The pattern breaks at index ${i}: ${b} must be ${i % 2 === 1 ? "greater" : "less"} than ${a}.`;
  }
  return null;
};

const CHECKERS = { "strict-wiggle": strictWiggle } satisfies Record<string, Checker>;
export type CheckerId = keyof typeof CHECKERS;

export function checkAnswer(id: CheckerId, input: string, got: string): string | null {
  return CHECKERS[id](input, got);
}

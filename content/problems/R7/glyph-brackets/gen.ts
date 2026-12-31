import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

/** Every value of every bracketing stays within 64 bits when prod(x + 1) <= 10^18 (|value| <= prod(x + 1) - 1). */
const LIMIT = BigInt("1000000000000000000");
const q = (s: string) => [JSON.stringify(s)];

/** `count` numbers in [0, maxNum] (shrunk when needed to keep the 64-bit bound) joined by operators from `ops`. */
function expr(r: Rng, count: number, maxNum: number, ops: string): string {
  let bound = BigInt(1);
  let s = "";
  for (let i = 0; i < count; ++i) {
    let x = r.int(0, maxNum);
    const room = Number(LIMIT / bound) - 1; // largest x with bound * (x + 1) <= LIMIT
    if (x > room) x = room;
    bound *= BigInt(x + 1);
    if (i > 0) s += ops[r.int(0, ops.length - 1)];
    s += String(x);
  }
  return s;
}

const repeat = (nums: number[], op: string) => nums.join(op);

export const gen: GenModule = {
  small: (r) => q(expr(r, r.int(1, 7), r.pick([9, 99]), r.pick(["+-*", "-*", "*"]))),
  groups: {
    basic: [q("2*3-4"), q("5-1-1"), q("3-2*4+1"), q("12+7"), (r: Rng) => q(expr(r, 6, 9, "+-*"))],
    edge: [
      q("7"),
      q("0"),
      q("99"),
      q("8-8"),
      q("0*5-9"),
      q(repeat(new Array<number>(18).fill(9), "*")),
      q(repeat(new Array<number>(18).fill(9), "-")),
      q(repeat(new Array<number>(9).fill(99), "*")),
    ],
    adversarial: [
      // Two negative halves: the largest product is smallest times smallest.
      q("1-9*1-9"),
      q("0-7*0-7*0-7"),
      q("1-50*2-60+3"),
      // Products pass 2^31 - 1 quickly.
      q("99*99*99*99*99"),
      q("9-9*9-9*9-9*9-9*9-9"),
      (r: Rng) => q(expr(r, 12, 9, "-*")),
      (r: Rng) => q(expr(r, 10, 99, "-*")),
      (r: Rng) => q(expr(r, 14, 9, "+-*")),
    ],
    perf: [
      // 20 numbers: 19 operators and Catalan(19) = 1,767,263,190 bracketings; recursion without a memo makes 3^19 calls.
      (r: Rng) => q(expr(r, 20, 5, "-*")),
      (r: Rng) => q(expr(r, 20, 5, "+-*")),
      (r: Rng) => q(expr(r, 18, 99, "-*")),
      (r: Rng) => q(expr(r, 18, 3, "-*")),
      (r: Rng) => q(expr(r, 17, 9, "*-+")),
    ],
  },
};

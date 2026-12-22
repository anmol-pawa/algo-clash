import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

const LETTERS = "abcdefghijklmnopqrstuvwxyz";
const one = (order: string, parade: string): string[] => [JSON.stringify(order), JSON.stringify(parade)];
const word = (r: Rng, n: number, from: string) => Array.from({ length: n }, () => from[r.int(0, from.length - 1)]).join("");
/** `k` distinct letters of `from` in random order. */
const listOf = (r: Rng, k: number, from = LETTERS) => r.shuffle([...from]).slice(0, k).join("");

export const gen: GenModule = {
  small: (r) => {
    const from = LETTERS.slice(0, r.int(2, 7));
    return one(listOf(r, r.int(1, from.length), from), word(r, r.int(1, 12), from));
  },
  groups: {
    basic: [
      one("hd", "dachshund"),
      one("zyx", "xyzzy"),
      one("tse", "steppes"),
      one("ra", "caravanserai"),
      (r: Rng) => one(listOf(r, 5, "abcdefgh"), word(r, 14, "abcdefgh")),
    ],
    edge: [
      one("a", "a"),
      one("a", "b"),
      one("q", "banner"),
      one("ba", "ab"),
      one("m", "zmymxm"),
      one("zyxwvutsrqponmlkjihgfedcba", "sortingsteppes"),
      one("abc", "cccccc"),
    ],
    adversarial: [
      // Unlisted clans arrive in reverse alphabetical order, so sorting them shows.
      one("k", "zkykxkwkvkuk"),
      (r: Rng) => one("m", word(r, 300, LETTERS)),
      (r: Rng) => one(listOf(r, 13), word(r, 400, LETTERS)),
      (r: Rng) => one(listOf(r, 26), word(r, 400, LETTERS)),
      // The listed clans have no marchers.
      (r: Rng) => one("vwxyz", word(r, 300, "abcdefghij")),
    ],
    perf: [
      (r: Rng) => one(listOf(r, 13), word(r, 100000, LETTERS)),
      (r: Rng) => one(listOf(r, 26), word(r, 100000, LETTERS)),
      (r: Rng) => one("e", word(r, 100000, LETTERS)),
    ],
  },
};

import type { DialogueScript } from "./script";

/**
 * Original Bisect Bay dialogue. Tidewatcher Nell reads the pier as a binary search (each walkway half the one
 * below, the plaque in the middle is the probe), teaches the lo-is-no / hi-is-yes invariant and the
 * overflow-safe midpoint; Pier-hand Corin carries the region's story beat (the Team Undefined grunt Off-By-One
 * mixed two binary-search templates and his loop never ended, GDD §3), the one-template rule, and sets up the
 * Bisect Sage's "Counted probes" rule (GDD §5.5). Every factual claim is checked in tests/bay-world.test.ts.
 */
export const BAY_DIALOGUES: Record<string, DialogueScript> = {
  "bay-nell": {
    id: "bay-nell",
    start: "hello",
    nodes: {
      hello: {
        speaker: "Tidewatcher Nell",
        pages: [
          "See the pier? The builders made it a search. The first walkway spans all sixteen gaps, and each one after it is the half of the last that still holds the tide line.",
          "The plaque in the middle of each walkway is the probe. Four probes, and the window is one gap wide, right under the Sage's gate. Sixteen gaps, log base two of sixteen is four.",
        ],
        choices: [
          { text: "How do I keep the halves straight?", next: "invariant" },
          { text: "Thanks, Nell.", set: ["bay.nell"] },
        ],
      },
      invariant: {
        speaker: "Nell",
        pages: [
          "Name what lo and hi mean before you write the loop. Everything left of lo is a known no; hi and everything right of it is a known yes. Each probe moves one of them and keeps that promise.",
          "When lo meets hi, the first yes is sitting right there. And take the middle as lo + (hi - lo) / 2. With lo and hi both near two billion, lo + hi goes past the int limit and wraps negative.",
        ],
        set: ["bay.nell"],
      },
      again: {
        speaker: "Tidewatcher Nell", when: "bay.nell",
        pages: ["The wet flats stir when a Structling is near. Halve the window, keep the promise, stop when lo meets hi."],
      },
    },
  },
  "bay-corin": {
    id: "bay-corin",
    start: "hello",
    nodes: {
      hello: {
        speaker: "Pier-hand Corin",
        pages: [
          "Hold up. A Team Undefined grunt called Off-By-One came through here and jammed the tide gauge.",
          "He wrote while (lo <= hi) from one recipe and hi = mid from another. Once lo and hi met, mid landed on the same post every time, nothing moved, and the loop never ended. The gauge has been stuck ever since.",
        ],
        set: ["story.offbyone"],
        choices: [
          { text: "So which recipe is right?", next: "template" },
          { text: "I'll keep my loops honest.", set: ["bay.corin"] },
        ],
      },
      template: {
        speaker: "Corin",
        pages: [
          "Either one, as long as you pick one and keep it. Half-open [lo, hi): loop while lo < hi, then hi = mid or lo = mid + 1. Closed [lo, hi]: loop while lo <= hi, then hi = mid - 1 or lo = mid + 1.",
          "The Sage behind this gate keeps a rule called Counted probes. You get at most ceil(log2 n) calls to isFlooded, and no library lower_bound to do the searching for you.",
          "The closed loop probes the last chart even when it already knows that chart is flooded. On a power of two, that one extra probe goes over the budget.",
        ],
        set: ["bay.corin"],
      },
      again: {
        speaker: "Pier-hand Corin", when: "bay.corin",
        pages: ["The Compiler Shard is up in the tidehouse. One template, one invariant, and count your probes."],
      },
    },
  },
};

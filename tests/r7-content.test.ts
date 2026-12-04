import { describe, expect, it } from "vitest";
import { computed } from "../content/cards";
import { r7Cards } from "../content/cards/R7/ruins";
import { allLessons, lessonOutputs } from "../content/lessons";
import { lessonKey } from "../lib/lessons/types";

describe("R7 Recursion Ruins content", () => {
  const lessons = allLessons.filter((l) => l.region === "R7");
  it("every R7 card is practised by exactly one R7 lesson", () => {
    expect(lessons.flatMap((l) => l.cardIds).sort()).toEqual(r7Cards.map((c) => c.id).sort());
  });
  it("the divide-and-conquer lesson has 12 cards and links the six merge/select problems", () => {
    const l = lessons.find((x) => x.id === "r7-divide-conquer")!;
    expect(l.cardIds).toHaveLength(12);
    expect([...l.problemIds].sort()).toEqual(["chain-sort", "relic-rank", "shadow-census", "shard-order", "shattered-mirrors", "toppled-pillars"]);
  });
  it("every mcq has distinct choices", () => {
    for (const c of r7Cards) if (c.kind === "mcq" || c.kind === "multi") expect(new Set(c.choices).size, c.id).toBe(c.choices.length);
  });
  it("computes the real divide-and-conquer outputs", () => {
    // Every level of the recursion tree merges all n = 8 elements.
    expect(lessonOutputs[lessonKey("r7-divide-conquer", 0, 1)]).toBe("3 3 9 10 27 38 43 82 \ndepth 0: 8 merged\ndepth 1: 8 merged\ndepth 2: 8 merged\n");
    // The merge count agrees with the all-pairs count.
    expect(lessonOutputs[lessonKey("r7-divide-conquer", 1, 2)]).toBe("12 12\n");
    // Quickselect agrees with std::nth_element.
    expect(lessonOutputs[lessonKey("r7-divide-conquer", 2, 1)]).toBe("k = 1: 9 9\nk = 3: 7 7\nk = 6: 7 7\n");
    expect(computed["r7-dc-merge-predict"].output).toBe("1L 2R 4L 4L 4R 7R 9L \n");
    expect(computed["r7-dc-inversions-trace"].output).toBe("9\n");
    expect(computed["r7-dc-count-cloze"].output).toBe("6\n");
    expect(computed["r7-dc-partition-trace"].output).toBe("1 2 4 4 4 7 6 9 | 2 4\n");
  });
});

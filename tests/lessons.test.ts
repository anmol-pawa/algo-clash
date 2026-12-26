/** Lessons: structure and native verification of every runnable listing. */
import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { allCards } from "../content/cards";
import { allLessons, lessonOutputs } from "../content/lessons";
import { inlineRuns, lessonKey } from "../lib/lessons/types";
import { verifyLessons } from "../lib/lessons/verify";

const write = process.env.CONTENT_WRITE === "1";
const problemIds = new Set(readdirSync(join(process.cwd(), "content", "problems")).flatMap((r) => readdirSync(join(process.cwd(), "content", "problems", r))));
const cardIds = new Set(allCards.map((c) => c.id));
const { errors, outputs } = verifyLessons(allLessons, lessonOutputs, { cardIds, problemIds }, write);
if (write) writeFileSync(join(process.cwd(), "content", "lessons", "generated.json"), JSON.stringify(outputs, null, 2) + "\n");

describe("content/lessons", () => {
  it("every lesson is well formed, its listings run natively, and generated.json is current", () => {
    expect(errors).toEqual([]);
  });
  it("computes the real outputs shown on the screens", () => {
    expect(outputs[lessonKey("s1-first-program", 0, 1)]).toBe("hello, mainville\n");
    expect(outputs[lessonKey("s1-types", 1, 1)]).toBe("10000000000\n");
    expect(outputs[lessonKey("s1-arithmetic", 0, 1)]).toBe("3 1\n-3 -1\n-3 1\n");
    expect(outputs[lessonKey("s1-arithmetic", 1, 1)]).toBe("3 3.5 3.5\n");
  });
  it("computes the real outputs of the S2 listings", () => {
    expect(outputs[lessonKey("s2-branches-loops", 0, 1)]).toBe("ABCF\n");
    expect(outputs[lessonKey("s2-branches-loops", 1, 1)]).toBe("1 3 5 \n");
    expect(outputs[lessonKey("s2-functions", 0, 1)]).toBe("1 11\n");
    expect(outputs[lessonKey("s2-functions", 1, 2)]).toBe("int double int \n");
    expect(outputs[lessonKey("s2-recursion-static", 0, 1)]).toBe("1594323\n");
    expect(outputs[lessonKey("s2-recursion-static", 1, 1)]).toBe("123 111\n");
  });
  it("computes the real outputs of the S3 listings", () => {
    expect(outputs[lessonKey("s3-vectors", 0, 1)]).toBe("3 2 4\n");
    expect(outputs[lessonKey("s3-vectors", 0, 4)]).toBe("5 2x3\n");
    expect(outputs[lessonKey("s3-vectors", 1, 1)]).toBe("0 5 0 9\n");
    expect(outputs[lessonKey("s3-vectors", 1, 4)]).toBe("2 3 4 \n");
    expect(outputs[lessonKey("s3-strings", 0, 1)]).toBe("algo rithm or\n");
    expect(outputs[lessonKey("s3-strings", 0, 3)]).toBe("1 3 \n");
    expect(outputs[lessonKey("s3-strings", 1, 1)]).toBe("221\n");
    expect(outputs[lessonKey("s3-strings", 1, 3)]).toBe("1230 1231\n");
    expect(outputs[lessonKey("s3-splitting", 0, 1)]).toBe("3 []\n");
    expect(outputs[lessonKey("s3-splitting", 0, 3)]).toBe("2\n");
  });
  it("computes the real outputs of the S4 listings", () => {
    expect(outputs[lessonKey("s4-structs", 0, 2)]).toBe("1\n");
    expect(outputs[lessonKey("s4-structs", 1, 1)]).toBe("abc\n");
    expect(outputs[lessonKey("s4-lists", 0, 1)]).toBe("123\n");
    expect(outputs[lessonKey("s4-lists", 1, 1)]).toBe("1 2 3 \n");
    expect(outputs[lessonKey("s4-lists", 1, 3)]).toBe("1 2 3 \n");
    expect(outputs[lessonKey("s4-trees-solution", 0, 1)]).toBe("2\n");
    expect(outputs[lessonKey("s4-trees-solution", 1, 1)]).toBe("2\n");
  });
  it("every S4 card is practised by exactly one S4 lesson and every S4 exercise is linked", () => {
    const s4 = allCards.filter((c) => c.id.startsWith("s4-")).map((c) => c.id).sort();
    const lessons = allLessons.filter((l) => l.section === "S4");
    expect(lessons.flatMap((l) => l.cardIds).sort()).toEqual(s4);
    expect(s4.length).toBe(15);
    expect(lessons.flatMap((l) => l.problemIds).sort()).toEqual(
      ["drop-negatives", "forge-chain", "leaf-sum", "middle-link", "rank-roster", "step-counter", "tree-height"],
    );
  });
  it("every S3 card is practised by exactly one S3 lesson", () => {
    const s3 = allCards.filter((c) => c.id.startsWith("s3-")).map((c) => c.id).sort();
    const used = allLessons.filter((l) => l.section === "S3").flatMap((l) => l.cardIds).sort();
    expect(used).toEqual(s3);
    expect(s3.length).toBe(15);
  });
  it("every S2 card is practised by exactly one S2 lesson", () => {
    const s2 = allCards.filter((c) => c.id.startsWith("s2-")).map((c) => c.id).sort();
    const used = allLessons.filter((l) => l.section === "S2").flatMap((l) => l.cardIds).sort();
    expect(used).toEqual(s2);
    expect(s2.length).toBe(15);
  });
  it("computes the R8 binary-search listings, and every R8 card belongs to an R8 lesson", () => {
    expect(outputs[lessonKey("r8-invariant-search", 0, 2)]).toBe("0 1 3 4 5 \n");
    expect(outputs[lessonKey("r8-invariant-search", 1, 2)]).not.toContain("MISMATCH");
    expect(outputs[lessonKey("r8-invariant-search", 2, 1)]).toBe("- north north south west \n");
    // Binary search on the answer: the checks flip once and the searches match the problem examples and a brute force.
    expect(outputs[lessonKey("r8-answer-search", 0, 2)]).toBe("11 no   12 no   13 no   14 yes  15 yes  16 yes  \n14 2000000000\n");
    expect(outputs[lessonKey("r8-answer-search", 1, 2)]).toBe("1 yes  2 yes  3 yes  4 no   5 no   \n3 999999999\n");
    expect(outputs[lessonKey("r8-answer-search", 2, 2)]).toBe("15 pairs, k = 1, 5, 15: 0 3 14 ok\n");
    // Shaped search: the outputs match Turned Charts, Crest Finder, Chart Grid and Twin Tides examples and the brute-force checks.
    expect(outputs[lessonKey("r8-shaped-search", 0, 2)]).toBe("pivot 3: 4 0 2 3 -1 -1 ok\n0 1\n");
    expect(outputs[lessonKey("r8-shaped-search", 1, 3)]).toBe("3 2 0 0 \n1,1 0,0 2,2 -1,-1 \n");
    expect(outputs[lessonKey("r8-shaped-search", 2, 2)]).toBe("4 3.5 5 -0.5 5 ok\n");
    expect(outputs[lessonKey("r8-shaped-search", 2, 4)]).toBe("1.414213562 0.500000000 1000000.000000000 ok\n");
    const r8 = allCards.filter((c) => c.region === "R8" && c.id.startsWith("r8-")).map((c) => c.id).sort();
    const used = allLessons.filter((l) => l.region === "R8").flatMap((l) => l.cardIds).sort();
    expect(used).toEqual(r8);
  });
  it("computes the R9 sorting listings, and every R9 card belongs to an R9 lesson", () => {
    const cost = outputs[lessonKey("r9-elementary-sorts", 0, 2)];
    expect(cost).not.toContain("BROKEN");
    // Insertion adapts, selection always makes n(n-1)/2 = 28 comparisons, bubble stops early only on sorted input.
    expect(cost).toContain("sorted    7c 0m  28c 0m  7c 0m\n");
    expect(cost).toContain("nearly    9c 3m  28c 3m  13c 3m\n");
    expect(cost).toContain("reversed  28c 28m  28c 4m  28c 28m\n");
    expect(outputs[lessonKey("r9-elementary-sorts", 1, 1)]).toBe("selection:  Cy1 Bo3 Ada3\nstable:     Cy1 Ada3 Bo3\ntie-break:  Cy1 Ada3 Bo3\n");
    // The limit column is ceil(log2(n!)), and no measured worst case may be below it.
    const rows = outputs[lessonKey("r9-elementary-sorts", 2, 2)].split("\n").slice(1, 7).map((r) => r.split(/\s+/).map(Number));
    let factorial = 1;
    rows.forEach(([n, limit, merge, insertion], i) => {
      expect(n).toBe(i + 2);
      factorial *= n;
      expect(limit).toBe(Math.ceil(Math.log2(factorial)));
      expect(merge).toBeGreaterThanOrEqual(limit);
      expect(merge).toBeLessThanOrEqual(limit + 1);
      expect(insertion).toBe((n * (n - 1)) / 2);
    });
    // Partition: each side respects the pivot, and Hoare swaps less than Lomuto (whose average is (n - 1)/2 + 1 for n = 8).
    const parts = outputs[lessonKey("r9-fast-sorts", 0, 3)];
    expect(parts).not.toContain("BROKEN");
    const lom = /lomuto: ([\d ]+?) +pivot at (\d)/.exec(parts)!;
    const lv = lom[1].split(" ").map(Number);
    expect(lv[+lom[2]]).toBe(5);
    lv.forEach((x, i) => { if (i !== +lom[2]) expect(x < 5).toBe(i < +lom[2]); });
    const hoa = /hoare: +([\d ]+?) +cut after (\d)/.exec(parts)!;
    hoa[1].split(" ").map(Number).forEach((x, i) => (i <= +hoa[2] ? expect(x).toBeLessThanOrEqual(4) : expect(x).toBeGreaterThanOrEqual(4)));
    const avg = /swaps\nlomuto: ([\d.]+)\nhoare: +([\d.]+)/.exec(parts)!;
    expect(+avg[1]).toBe(4.5);
    expect(+avg[2]).toBeLessThan(2);
    // Pivot table (comparisons on shuffled, sorted, equal): which cells are quadratic is the lesson's claim.
    const pivots = outputs[lessonKey("r9-fast-sorts", 1, 3)];
    expect(pivots).not.toContain("BROKEN");
    const quadratic = (2000 * 1999) / 2;
    const table = pivots.trimEnd().split("\n").slice(1).map((l) => l.trim().split(/\s+/).slice(2).map(Number));
    expect(table.map((row) => row.map((c) => c === quadratic))).toEqual([[false, true, true], [false, false, true], [false, false, false], [false, false, false]]);
    for (const c of table.flat()) if (c !== quadratic) expect(c).toBeLessThan(2 * 2000 * Math.log2(2000));
    expect(table[3][2]).toBe(2000);
    // Heap sort: a heap left of the bar, the final suffix right of it; bottom-up build costs the sum of heights.
    const heap = outputs[lessonKey("r9-fast-sorts", 2, 2)].split("\n");
    const sortedDigits = [1, 1, 2, 3, 4, 5, 6, 9];
    heap.slice(0, 8).forEach((line, k) => {
      const [h, suffix = ""] = line.split("|").map((s) => s.trim());
      const hv = h.split(" ").map(Number);
      expect(hv).toHaveLength(8 - k);
      hv.forEach((x, i) => { if (i) expect(hv[(i - 1) >> 1]).toBeGreaterThanOrEqual(x); });
      expect(suffix ? suffix.split(" ").map(Number) : []).toEqual(sortedDigits.slice(8 - k));
    });
    let depths = 0;
    for (let i = 1; i <= 1023; ++i) depths += Math.floor(Math.log2(i));
    expect(heap[8]).toBe(`bottom-up build: ${1023 - 10} swaps`);
    expect(heap[9]).toBe(`one by one:      ${depths} swaps`);
    const radix = outputs[lessonKey("r9-fast-sorts", 3, 2)];
    let row = [284, 91, 607, 215, 684, 30, 211];
    radix.split("\n").slice(0, 3).forEach((line, d) => {
      row = [...row].sort((a, b) => (Math.floor(a / 10 ** d) % 10) - (Math.floor(b / 10 ** d) % 10));
      expect(line.split(":")[1].trim().split(" ").map(Number)).toEqual(row);
    });
    expect(row).toEqual([...row].sort((a, b) => a - b));
    expect(radix).toContain("4 passes: ok");
    // Comparator rules: recompute every ok/FAIL cell on the same nine points.
    type Pt = [number, number];
    const pts: Pt[] = [0, 1, 2].flatMap((x) => [0, 1, 2].map((y): Pt => [x, y]));
    const rules: [string, (a: Pt, b: Pt) => boolean][] = [
      ["x, then y", (a, b) => (a[0] !== b[0] ? a[0] < b[0] : a[1] < b[1])],
      ["x only", (a, b) => a[0] < b[0]],
      ["x with <=", (a, b) => a[0] <= b[0]],
      ["x or y", (a, b) => a[0] < b[0] || a[1] < b[1]],
      ["x and y", (a, b) => a[0] < b[0] && a[1] < b[1]],
      ["x + 1 < x", (a, b) => a[0] + 1 < b[0]],
    ];
    const verdicts = outputs[lessonKey("r9-comparators", 0, 2)].trimEnd().split("\n").slice(1);
    expect(verdicts).toHaveLength(rules.length);
    rules.forEach(([name, r], i) => {
      const tied = (a: Pt, b: Pt) => !r(a, b) && !r(b, a);
      const triples = (bad: (a: Pt, b: Pt, c: Pt) => boolean) => !pts.some((a) => pts.some((b) => pts.some((c) => bad(a, b, c))));
      const cells = [
        !pts.some((a) => r(a, a)),
        !pts.some((a) => pts.some((b) => a !== b && r(a, b) && r(b, a))),
        triples((a, b, c) => r(a, b) && r(b, c) && !r(a, c)),
        triples((a, b, c) => tied(a, b) && tied(b, c) && !tied(a, c)),
      ];
      expect(verdicts[i].startsWith(name)).toBe(true);
      expect(verdicts[i].slice(13).trim().split(/\s+/)).toEqual(cells.map((ok) => (ok ? "ok" : "FAIL")));
      expect(cells.every(Boolean), name).toBe(i < 2); // "Only the first two rules may be given to sort."
    });
    expect(outputs[lessonKey("r9-comparators", 1, 1)]).toBe("Ada Pip Kes Oro \nAda Pip Kes Oro \n3 1 2 0 \n2 of 4 riders in the set\n");
    // Banner rules: only the pairwise one finds the best banner for all C(60, 3) sets, and it equals a sort by a fixed key.
    const banner = outputs[lessonKey("r9-comparators", 2, 1)];
    const [sets, numeric, text, paired] = [...banner.matchAll(/: +(\d+)/g)].map((m) => +m[1]);
    expect(sets).toBe((60 * 59 * 58) / 6);
    expect(paired).toBe(sets);
    expect(numeric).toBeLessThan(sets);
    expect(text).toBeLessThan(sets);
    expect(banner).toContain("hidden key: yes");
    expect(outputs[lessonKey("r9-comparators", 3, 1)]).toBe("gap 3 between camps 2 and 4\narrived: 4 0 3 1\n500 random rounds ok\n");
    const r9 = allCards.filter((c) => c.region === "R9" && c.id.startsWith("r9-")).map((c) => c.id).sort();
    const used = allLessons.filter((l) => l.region === "R9").flatMap((l) => l.cardIds).sort();
    expect(used).toEqual(r9);
  });
  it("every S1 card is practised by exactly one S1 lesson", () => {
    const s1 = allCards.filter((c) => c.id.startsWith("s1-")).map((c) => c.id).sort();
    const used = allLessons.filter((l) => l.section === "S1").flatMap((l) => l.cardIds).sort();
    expect(used).toEqual(s1);
  });
});

describe("inlineRuns", () => {
  it("splits backtick runs", () => {
    expect(inlineRuns("use `int` here")).toEqual([
      { code: false, text: "use " }, { code: true, text: "int" }, { code: false, text: " here" },
    ]);
    expect(inlineRuns("`a`")).toEqual([{ code: true, text: "a" }]);
  });
});

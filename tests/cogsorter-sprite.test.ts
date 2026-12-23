import { describe, expect, it } from "vitest";
import {
  COGSORTER_ATTACK_RODS, COGSORTER_IDLE_RODS, COGSORTER_PALETTE, ROD_BASE, ROD_COLOURS, ROD_PITCH, ROD_UNIT, ROD_X,
  type Rods, buildCogsorter, drawCogsorter, insertionStates, partitionStates,
} from "@/game/sprites/cogsorter";

const asc = (a: readonly number[]) => [...a].sort((x, y) => x - y);
/** Every array of length n over 1..k. */
function* arrays(n: number, k: number): Generator<number[]> {
  if (n === 0) { yield []; return; }
  for (const rest of arrays(n - 1, k)) for (let v = 1; v <= k; v++) yield [...rest, v];
}
/** Read the rods back from the pixels: colour and height of each window column. */
function readRods(rods: Rods): Array<{ colour: number; height: number }> {
  const g = drawCogsorter({ rods });
  return rods.values.map((_, k) => {
    const x = ROD_X + k * ROD_PITCH, colour = g.get(x, ROD_BASE);
    let height = 0;
    while (g.get(x, ROD_BASE - height) === colour) height++;
    return { colour, height };
  });
}

describe("Cogsorter Automaton sprite", () => {
  const sheet = buildCogsorter();
  it("is 96x96 with idle, attack, hurt and faint animations and at most 16 palette entries", () => {
    expect([sheet.w, sheet.h]).toEqual([96, 96]);
    expect(Object.keys(sheet.anims).sort()).toEqual(["attack", "faint", "hurt", "idle"]);
    expect(sheet.anims.idle.length).toBeGreaterThanOrEqual(4);
    expect(sheet.anims.attack.length).toBeGreaterThanOrEqual(4);
    expect(COGSORTER_PALETTE.length).toBeLessThanOrEqual(16);
  });
  it("only uses palette indices, and consecutive frames differ", () => {
    for (const frames of Object.values(sheet.anims)) frames.forEach((f, i) => {
      expect(Math.max(...f.grid.d)).toBeLessThan(COGSORTER_PALETTE.length);
      expect(f.grid.d.some((v) => v !== 0)).toBe(true);
      if (i) expect(Buffer.compare(Buffer.from(f.grid.d), Buffer.from(frames[i - 1].grid.d))).not.toBe(0);
    });
  });
  it("never pushes a part off the canvas sideways, even with the frame's own offset", () => {
    for (const [anim, frames] of Object.entries(sheet.anims)) frames.forEach((f, i) => {
      const xs = [...f.grid.d].flatMap((v, k) => (v ? [(k % 96) + f.ox] : []));
      expect(Math.min(...xs), `${anim} ${i} left`).toBeGreaterThanOrEqual(0);
      expect(Math.max(...xs), `${anim} ${i} right`).toBeLessThan(96);
      // a part drawn past the grid edge would touch the edge column
      const touches = Array.from({ length: 96 }, (_, y) => f.grid.get(0, y) || f.grid.get(95, y)).some(Boolean);
      expect(touches, `${anim} ${i} cut at the grid edge`).toBe(false);
    });
  });
  it("idle is insertion sort: the prefix stays sorted and the last frame is fully sorted", () => {
    for (const input of [...arrays(5, 4), [4, 2, 6, 1, 5, 3]]) {
      const states = insertionStates(input);
      expect(states).toHaveLength(input.length);
      states.forEach(({ values, states: s }, i) => {
        expect(values.slice(0, i + 1)).toEqual(asc(input.slice(0, i + 1)));
        expect(values.slice(i + 1)).toEqual(input.slice(i + 1));
        expect(s.filter((x) => x === "key")).toHaveLength(i ? 1 : 0);
        if (i) expect(values[s.indexOf("key")]).toBe(input[i]);
      });
    }
    expect(sheet.anims.idle).toHaveLength(COGSORTER_IDLE_RODS.length);
  });
  it("attack is a partition: smaller rods left of the pivot, the rest right of it", () => {
    for (const input of arrays(5, 4)) {
      const [before, after] = partitionStates(input);
      expect(before.values).toEqual(input);
      expect(asc(after.values)).toEqual(asc(input));
      const at = after.states.indexOf("key");
      expect(after.values[at]).toBe(input[input.length - 1]);
      after.values.forEach((v, k) => {
        if (k < at) { expect(v).toBeLessThan(after.values[at]); expect(after.states[k]).toBe("done"); }
        if (k > at) { expect(v).toBeGreaterThanOrEqual(after.values[at]); expect(after.states[k]).toBe("high"); }
      });
    }
  });
  it("draws each rod with its state's colour and a height proportional to its value", () => {
    for (const rods of [...COGSORTER_IDLE_RODS, ...COGSORTER_ATTACK_RODS])
      expect(readRods(rods)).toEqual(rods.values.map((v, k) => ({ colour: ROD_COLOURS[rods.states[k]], height: v * ROD_UNIT })));
  });
  it("flashes white when hurt and fades out on faint", () => {
    const white = COGSORTER_PALETTE.indexOf("#ffffff");
    expect(new Set(sheet.anims.hurt[0].grid.d)).toEqual(new Set([0, white]));
    const alphas = sheet.anims.faint.map((f) => f.alpha);
    expect(alphas).toEqual([...alphas].sort((a, b) => b - a));
    expect(alphas[alphas.length - 1]).toBeLessThan(0.2);
  });
});

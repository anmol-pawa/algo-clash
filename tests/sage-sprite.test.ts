import { describe, expect, it } from "vitest";
import { RULER_CELLS, SAGE_IDLE_WINDOWS, SAGE_PALETTE, buildSage, drawSage, sageMid } from "@/game/sprites/sage";

const GOLD = SAGE_PALETTE.indexOf("#ffd84a");
const WHITE = SAGE_PALETTE.indexOf("#ffffff");
const CRACK = SAGE_PALETTE.indexOf("#ff6b8a");
// the ruler cells' middle row (RULER_Y + 1 = 78 at bob 0); each cell is 3 px with the divider last
const cellColour = (d: Uint8Array, cell: number): number => d[78 * 96 + 3 + cell * 3];

describe("Bisect Sage sprite", () => {
  const sheet = buildSage();
  it("is 96x96 with idle, attack, hurt and faint animations", () => {
    expect([sheet.w, sheet.h]).toEqual([96, 96]);
    expect(Object.keys(sheet.anims).sort()).toEqual(["attack", "faint", "hurt", "idle"]);
    expect(sheet.anims.idle.length).toBeGreaterThanOrEqual(4);
    expect(sheet.anims.attack.length).toBeGreaterThanOrEqual(3);
    expect(SAGE_PALETTE.length).toBeLessThanOrEqual(16);
  });
  it("only uses palette indices and has opaque pixels in every frame", () => {
    for (const frames of Object.values(sheet.anims)) for (const f of frames) {
      expect(f.grid.w).toBe(96);
      expect(Math.max(...f.grid.d)).toBeLessThan(SAGE_PALETTE.length);
      expect(f.grid.d.some((v) => v !== 0)).toBe(true);
    }
  });
  it("idle is a binary search: each window is the half of the last that holds the target", () => {
    expect(SAGE_IDLE_WINDOWS[0]).toEqual([0, RULER_CELLS]);
    for (let i = 1; i < SAGE_IDLE_WINDOWS.length; i++) {
      const [plo, phi] = SAGE_IDLE_WINDOWS[i - 1], [lo, hi] = SAGE_IDLE_WINDOWS[i];
      expect(hi - lo).toBe((phi - plo) / 2);
      const m = sageMid(plo, phi);
      expect([lo, hi].join()).toMatch(new RegExp(`^(${plo},${m}|${m},${phi})$`));
    }
  });
  it("lights exactly the live window on the ruler and marks its midpoint white", () => {
    for (const [lo, hi] of SAGE_IDLE_WINDOWS) {
      const g = drawSage({ lo, hi });
      const mid = sageMid(lo, hi);
      for (let c = 0; c < RULER_CELLS; c++) {
        const want = c === mid ? WHITE : c >= lo && c < hi ? GOLD : -1;
        if (want >= 0) expect(cellColour(g.d, c)).toBe(want);
        else expect([GOLD, WHITE]).not.toContain(cellColour(g.d, c));
      }
    }
  });
  it("splits the midpoint on attack and empties the window on faint", () => {
    expect(drawSage({ lo: 8, hi: 12, split: true }).d).toContain(CRACK);
    const empty = drawSage({ lo: 12, hi: 11, slack: true });
    for (let c = 0; c < RULER_CELLS; c++) expect([GOLD, WHITE]).not.toContain(cellColour(empty.d, c));
  });
  it("faint fades out and frames differ between idle poses", () => {
    const fa = sheet.anims.faint;
    expect(fa[fa.length - 1].alpha).toBeLessThan(fa[0].alpha);
    expect(Buffer.compare(Buffer.from(sheet.anims.idle[0].grid.d), Buffer.from(sheet.anims.idle[1].grid.d))).not.toBe(0);
  });
});

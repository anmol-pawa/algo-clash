import { describe, expect, it } from "vitest";
import { WRAITH_PALETTE, buildWraith, drawWraith } from "@/game/sprites/wraith";

const EYE = WRAITH_PALETTE.indexOf("#6ff7e8");
const WHITE = WRAITH_PALETTE.indexOf("#ffffff");
const count = (d: Uint8Array, c: number, y0 = 0): number => {
  let n = 0;
  for (let i = y0 * 96; i < d.length; i++) if (d[i] === c) n++;
  return n;
};

describe("Mirror Wraith sprite", () => {
  const sheet = buildWraith();
  it("is 96x96 with idle, attack, hurt and faint animations", () => {
    expect([sheet.w, sheet.h]).toEqual([96, 96]);
    expect(Object.keys(sheet.anims).sort()).toEqual(["attack", "faint", "hurt", "idle"]);
    expect(sheet.anims.idle.length).toBeGreaterThanOrEqual(4);
    expect(sheet.anims.attack.length).toBeGreaterThanOrEqual(3);
  });
  it("only uses palette indices and has opaque pixels in every frame", () => {
    for (const frames of Object.values(sheet.anims)) for (const f of frames) {
      expect(f.grid.w).toBe(96);
      expect(Math.max(...f.grid.d)).toBeLessThan(WRAITH_PALETTE.length);
      expect(f.grid.d.some((v) => v !== 0)).toBe(true);
    }
  });
  it("draws the recursion: the reflection's eyes and the base-case glint sit inside the mirror", () => {
    const lit = drawWraith({});
    expect(count(lit.d, EYE, 40)).toBeGreaterThan(0); // the reflected wraith's eyes, below the real face
    const noGlint = drawWraith({ depth: 1 });
    const dark = drawWraith({ depth: 0 });
    expect(count(lit.d, WHITE, 40)).toBeGreaterThan(count(noGlint.d, WHITE, 40)); // innermost goes out first
    expect(count(dark.d, EYE, 40)).toBe(0); // then the reflection itself
  });
  it("faint fades out and frames differ between idle poses", () => {
    const fa = sheet.anims.faint;
    expect(fa[fa.length - 1].alpha).toBeLessThan(fa[0].alpha);
    expect(Buffer.compare(Buffer.from(sheet.anims.idle[0].grid.d), Buffer.from(sheet.anims.idle[1].grid.d))).not.toBe(0);
  });
});

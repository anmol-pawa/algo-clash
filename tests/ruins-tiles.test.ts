import { describe, expect, it } from "vitest";
import { Grid } from "@/game/sprites/grid";
import { RUINS_PALETTE, RUINS_SOLID, RUINS_TILE, RUINS_TILE_NAMES, buildRuinsTileset, sierpinski } from "@/game/sprites/ruinsTiles";

describe("Recursion Ruins tileset", () => {
  const sheet = buildRuinsTileset();
  it("has a 16x16 opaque tile for every name, using only palette slots", () => {
    expect(sheet.w).toBe(RUINS_TILE);
    expect(RUINS_TILE_NAMES.length).toBe(16);
    for (const n of RUINS_TILE_NAMES) {
      for (const f of sheet.anims[n]) {
        expect(f.grid.w).toBe(16);
        expect(f.grid.h).toBe(16);
        for (const v of f.grid.d) {
          expect(v).toBeGreaterThan(0);
          expect(v).toBeLessThan(RUINS_PALETTE.length);
        }
      }
    }
  });
  it("animates runepad, brazier, pool, vines and shards with frames that differ", () => {
    for (const n of ["runepad", "brazier", "pool", "vines", "shards"]) {
      const fr = sheet.anims[n];
      expect(fr.length).toBeGreaterThan(1);
      expect(Array.from(fr[0].grid.d)).not.toEqual(Array.from(fr[1].grid.d));
    }
  });
  it("draws the mosaic as a true Sierpinski triangle: three equal half-size copies and an empty quadrant", () => {
    const g = new Grid(16, 16);
    sierpinski(g, 0, 0, 16, 3);
    const quad = (qx: number, qy: number) => {
      const out: number[] = [];
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) out.push(g.get(qx + x, qy + y));
      return out;
    };
    expect(quad(0, 8)).toEqual(quad(0, 0));
    expect(quad(8, 8)).toEqual(quad(0, 0));
    expect(quad(8, 0).every((v) => v === 0)).toBe(true);
    // 3^3 base-case tesserae of 2x2 pixels
    expect(g.d.filter((v) => v !== 0).length).toBe(27 * 4);
    // the drawn tile uses exactly this inlay
    const tile = sheet.anims.mosaic[0].grid;
    for (let i = 0; i < 256; i++) if (g.d[i]) expect(tile.d[i]).toBe(g.d[i]);
  });
  it("is deterministic and keeps solids a subset of the names", () => {
    const again = buildRuinsTileset();
    for (const n of RUINS_TILE_NAMES) expect(Array.from(again.anims[n][0].grid.d)).toEqual(Array.from(sheet.anims[n][0].grid.d));
    for (const s of RUINS_SOLID) expect(RUINS_TILE_NAMES).toContain(s);
    for (const w of ["floor", "floor2", "path", "runepad", "mosaic", "stairs", "door"]) expect(RUINS_SOLID.has(w as never)).toBe(false);
  });
});

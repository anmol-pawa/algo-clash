import { describe, expect, it } from "vitest";
import {
  CAIRN_KEYS, PENNANT_INPUT, PENNANT_PIVOT, PLATE_INPUT, STEPPES_FRAMES, STEPPES_PALETTE, STEPPES_SLOT, STEPPES_SOLID,
  STEPPES_TILE, STEPPES_TILE_NAMES, buildSteppesTileset, countKeys, mergePasses, threeWay,
} from "@/game/sprites/steppesTiles";

const asc = (a: readonly number[]): number[] => [...a].sort((x, y) => x - y);
/** Every array of length n over 1..k. */
function* arrays(n: number, k: number): Generator<number[]> {
  for (let code = 0; code < k ** n; code++) yield Array.from({ length: n }, (_, i) => (Math.floor(code / k ** i) % k) + 1);
}

describe("Sorting Steppes tileset", () => {
  const sheet = buildSteppesTileset();

  it("has a 16x16 opaque tile for every name, using only palette slots", () => {
    expect(sheet.w).toBe(STEPPES_TILE);
    expect(STEPPES_TILE_NAMES.length).toBe(16);
    expect(STEPPES_PALETTE.length).toBeLessThanOrEqual(32);
    expect(new Set(STEPPES_PALETTE).size).toBe(STEPPES_PALETTE.length);
    for (const n of STEPPES_TILE_NAMES) {
      for (const f of sheet.anims[n]) {
        expect([f.grid.w, f.grid.h]).toEqual([16, 16]);
        for (const v of f.grid.d) {
          expect(v).toBeGreaterThan(0);
          expect(v).toBeLessThan(STEPPES_PALETTE.length);
        }
      }
    }
  });

  it("gives every animated tile frames that all differ", () => {
    for (const n of STEPPES_TILE_NAMES) {
      const frames = sheet.anims[n].map((f) => f.grid.d.join());
      expect(frames.length).toBe(STEPPES_FRAMES[n] ?? 1);
      expect(new Set(frames).size).toBe(frames.length);
    }
  });

  it("merge passes double the sorted run length, for every small array", () => {
    for (const n of [1, 2, 5, 6]) {
      for (const a of arrays(n, 3)) {
        const passes = mergePasses(a);
        passes.forEach((p, k) => {
          const w = 2 ** k;
          for (let lo = 0; lo < n; lo += w) expect(p.slice(lo, lo + w)).toEqual(asc(a.slice(lo, lo + w)));
        });
        expect(passes[passes.length - 1]).toEqual(asc(a));
      }
    }
  });

  it("draws each merge pass on the plate as bar heights", () => {
    const { bar, barAlt, bed } = STEPPES_SLOT;
    const passes = mergePasses(PLATE_INPUT);
    expect(passes.length).toBe(sheet.anims.plate.length);
    expect(passes[0]).not.toEqual(asc(PLATE_INPUT));
    passes.forEach((p, k) => {
      const g = sheet.anims.plate[k].grid;
      const heights = p.map((_, i) => {
        let h = 0;
        while (h < 8 && [bar, barAlt].includes(g.get(4 + i, 11 - h) as never)) h++;
        for (let y = 4; y < 12 - h; y++) expect(g.get(4 + i, y)).toBe(bed);
        return h;
      });
      expect(heights).toEqual(p);
      // the shade changes exactly at run boundaries
      for (let i = 1; i < 8; i++) expect(g.get(4 + i, 11) !== g.get(3 + i, 11)).toBe(i % 2 ** k === 0);
    });
  });

  it("stacks one cairn stone per key occurrence", () => {
    const counts = countKeys(CAIRN_KEYS, 4);
    expect(counts.reduce((a, b) => a + b)).toBe(CAIRN_KEYS.length);
    const g = sheet.anims.cairns[0].grid;
    counts.forEach((n, k) => {
      expect(n).toBe(CAIRN_KEYS.filter((x) => x === k).length);
      let drawn = 0;
      while (g.get(k * 4 + 1, 14 - (drawn + 1) * 3 + 1) === STEPPES_SLOT.stone) drawn++;
      expect(drawn).toBe(n);
    });
  });

  it("partitions three ways, and hangs the pennants in that order", () => {
    for (const a of arrays(6, 3)) expect(threeWay(a, 2)).toEqual(asc(a));
    const { low, equal, high } = STEPPES_SLOT;
    const want = threeWay(PENNANT_INPUT, PENNANT_PIVOT).map((v) => (v < PENNANT_PIVOT ? low : v > PENNANT_PIVOT ? high : equal));
    expect(new Set(want).size).toBe(3);
    for (const f of sheet.anims.pennants) expect(want.map((_, i) => f.grid.get(1 + i * 3, 5))).toEqual(want);
  });

  it("is deterministic, and blocks only scenery", () => {
    const again = buildSteppesTileset();
    for (const n of STEPPES_TILE_NAMES) {
      again.anims[n].forEach((f, i) => expect(Array.from(f.grid.d)).toEqual(Array.from(sheet.anims[n][i].grid.d)));
    }
    const walkable = STEPPES_TILE_NAMES.filter((n) => !STEPPES_SOLID.has(n));
    expect(walkable).toEqual(["grass", "grass2", "trail", "plate", "tallgrass", "bridge", "stairs", "door"]);
  });
});

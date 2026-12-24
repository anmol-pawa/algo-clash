import { Frame, Grid, SpriteSheet, ellipse, fillRect } from "./grid";

/**
 * Sorting Steppes tileset: 16x16 tiles, palette-index grids, deterministic (no Math.random).
 * Dry golden grassland in low sun from the upper left: caravan trails, red mesas, felt tents and the brass
 * clockwork of the Cogsorter Automaton. Three tiles carry the region's theme in code that is tested: the
 * `plate` plays a bottom-up merge sort (sorted runs of 1, 2, 4, then 8 bars), the `cairns` are the count
 * table of a counting sort (one stone per key), and the `pennants` are a string of flags after a three-way
 * partition (teal low, cream equal, red high).
 */
export const STEPPES_TILE = 16;

// Palette slots.
const L = 1, // outline
  GR1 = 2, GR2 = 3, GR3 = 4, GR4 = 5, // dry grass dark->light
  TR1 = 6, TR2 = 7, TR3 = 8, // trail dirt dark->light
  ME1 = 9, ME2 = 10, ME3 = 11, ME4 = 12, // mesa rock dark->light
  SG1 = 13, SG2 = 14, // sagebrush green
  WT1 = 15, WT2 = 16, WT3 = 17, // brook dark->light
  BR1 = 18, BR2 = 19, BR3 = 20, // brass dark->light
  FE1 = 21, FE2 = 22, FE3 = 23, // felt and stone dark->light
  WD1 = 24, WD2 = 25, // wagon timber
  TL1 = 26, TL2 = 27, // clockwork teal
  RD1 = 28, RD2 = 29, // banner red
  FIRE = 30;

export const STEPPES_PALETTE = [
  "", "#1c1420",
  "#8f7430", "#b89a42", "#d3b85a", "#ecd98a",
  "#7c5836", "#a47a4c", "#c79e6a",
  "#5e2c2a", "#8e4632", "#b9663e", "#dd9458",
  "#4d6236", "#7f9550",
  "#245a7a", "#4190ae", "#a4dcdc",
  "#6b4620", "#b88430", "#f2cf6c",
  "#80766e", "#b9ae9e", "#efe6d0",
  "#4c3024", "#7d5236",
  "#14595c", "#4fd6bc",
  "#8c2830", "#d84c42",
  "#ffb52e",
];

/** Named slots that the tests read back from the pixels. */
export const STEPPES_SLOT = {
  low: TL2, equal: FE3, high: RD2, bar: BR3, barAlt: BR2, bed: TL1, stone: FE2,
} as const;

export const STEPPES_TILE_NAMES = [
  "grass", "grass2", "trail", "plate", "tallgrass", "mesa", "brook", "bridge",
  "cairns", "pennants", "tent", "windmill", "wagon", "campfire", "stairs", "door",
] as const;
export type SteppesTileName = (typeof STEPPES_TILE_NAMES)[number];

/** Tiles that block the player. Grass, tall grass, the trail, the plate, the bridge, stairs and the door are walkable. */
export const STEPPES_SOLID: ReadonlySet<SteppesTileName> = new Set<SteppesTileName>([
  "mesa", "brook", "cairns", "pennants", "tent", "windmill", "wagon", "campfire",
]);

const hash = (x: number, y: number, s: number): number => {
  let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

function grass(g: Grid, seed: number): void {
  // cropped dry grass: a flat field with short leaning blades, each lit at the tip and shaded at the root
  fillRect(g, 0, 0, 16, 16, GR3);
  const blades = [[2, 3], [9, 1], [13, 5], [5, 8], [11, 10], [1, 12], [7, 14], [14, 14]] as const;
  blades.forEach(([bx, by], i) => {
    const x = (bx + (seed - 1) * 3) % 16;
    g.set(x, by, GR2);
    g.set(x + 1, by - 1, i % 2 ? GR2 : GR4);
    if (i % 3 === 0) g.set(x + 2, by, GR2);
  });
  if (seed === 2) {
    // a sage tuft with a cast shadow, and two small red steppe poppies
    for (const [x, y, c] of [
      [3, 6, SG1], [4, 5, SG2], [4, 6, SG1], [5, 4, SG2], [5, 6, SG2], [6, 5, SG1], [6, 6, SG1], [4, 7, GR1], [5, 7, GR1], [6, 7, GR1], [7, 7, GR1],
      [11, 11, RD2], [12, 11, RD1], [11, 12, SG1], [13, 8, RD2], [13, 9, SG1],
    ] as const) g.set(x, y, c);
  }
}

function trail(g: Grid): void {
  // packed caravan dirt: hoof-scuffed, with pebbles; no directional ruts, so it reads both across and along
  fillRect(g, 0, 0, 16, 16, TR2);
  for (let i = 0; i < 22; i++) {
    const x = Math.floor(hash(i, 1, 41) * 16), y = Math.floor(hash(i, 2, 41) * 16);
    g.set(x, y, i % 2 ? TR3 : TR1);
    if (i % 4 === 1) g.set(x + 1, y, TR3);
  }
  for (const [x, y] of [[3, 4], [11, 7], [6, 12]] as const) {
    g.set(x, y, TR3); g.set(x + 1, y, TR3); g.set(x, y + 1, TR1); g.set(x + 1, y + 1, TR1);
  }
}

/** The plate's shuffled input: a permutation of 1..8. */
export const PLATE_INPUT: readonly number[] = [5, 2, 8, 6, 3, 7, 1, 4];

/** The array before a bottom-up merge sort and after each pass; after pass k every run of 2^k is sorted. */
export function mergePasses(input: readonly number[]): number[][] {
  let a = [...input];
  const out = [a];
  for (let width = 1; width < a.length; width *= 2) {
    const b: number[] = [];
    for (let lo = 0; lo < a.length; lo += 2 * width) {
      const mid = Math.min(lo + width, a.length), hi = Math.min(lo + 2 * width, a.length);
      let i = lo, j = mid;
      while (i < mid || j < hi) b.push(j >= hi || (i < mid && a[i] <= a[j]) ? a[i++] : a[j++]);
    }
    a = b;
    out.push(a);
  }
  return out;
}

function plate(g: Grid, frame: number): void {
  // a brass plate set into the trail; its window shows eight bars, shaded in alternating sorted runs
  trail(g);
  fillRect(g, 1, 1, 14, 14, L);
  fillRect(g, 2, 2, 12, 12, BR2);
  fillRect(g, 2, 2, 12, 1, BR3);
  fillRect(g, 2, 2, 1, 12, BR3);
  fillRect(g, 2, 13, 12, 1, BR1);
  fillRect(g, 13, 3, 1, 11, BR1);
  fillRect(g, 3, 3, 10, 10, L);
  fillRect(g, 4, 4, 8, 8, TL1);
  const passes = mergePasses(PLATE_INPUT);
  const k = frame % passes.length;
  passes[k].forEach((v, i) => {
    const run = Math.floor(i / 2 ** k);
    fillRect(g, 4 + i, 12 - v, 1, v, run % 2 ? BR2 : BR3);
  });
}

function tallgrass(g: Grid, frame: number): void {
  // waist-high feather grass in three overlapping rows; a gust passes, so rows lean one after the other
  fillRect(g, 0, 0, 16, 16, GR2);
  for (let row = 0; row < 3; row++) {
    const base = 5 + row * 5;
    fillRect(g, 0, base - 1, 16, 2, GR1);
    for (let x = row % 2; x < 16; x += 3) {
      const lean = (frame + row) % 3 === 0 ? 1 : 0;
      const h = 4 + Math.floor(hash(x, row, 51) * 2);
      for (let i = 0; i < h; i++) {
        const cx = (x + (i >= 2 ? lean : 0) + (i >= 4 ? lean : 0)) % 16;
        g.set(cx, base - i, i < 1 ? SG1 : i < h - 2 ? GR3 : GR4);
        if (i === 1) g.set((cx + 1) % 16, base - i, GR1);
      }
    }
  }
}

function mesa(g: Grid): void {
  // a red sandstone bluff: rounded buttresses of uneven width, lit on the left and split by dark clefts, with
  // two soft strata that sag across them, a grass lip on top and scree at the foot
  for (const [x0, w] of [[0, 6], [6, 4], [10, 6]] as const) {
    fillRect(g, x0, 0, w, 16, ME3);
    fillRect(g, x0, 2, 1, 13, ME4);
    fillRect(g, x0 + w - 2, 0, 1, 16, ME2);
    fillRect(g, x0 + w - 1, 0, 1, 16, ME1);
  }
  const sag = [0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 2, 2, 1, 1, 0];
  for (const y0 of [5, 10]) {
    for (let x = 0; x < 16; x++) {
      const y = y0 + sag[x];
      if (g.get(x, y) !== ME1) g.set(x, y, ME2);
      if (g.get(x, y + 1) === ME3) g.set(x, y + 1, ME4);
    }
  }
  for (let x = 0; x < 16; x++) {
    g.set(x, 14, hash(x, 4, 63) < 0.5 ? ME2 : ME1);
    g.set(x, 15, ME1);
    g.set(x, 0, hash(x, 1, 63) < 0.5 ? GR3 : GR4);
    if (hash(x, 2, 63) < 0.6) g.set(x, 1, GR1);
  }
}

function brook(g: Grid, frame: number): void {
  // a shallow brook flowing right; the two frames shift the streaks by half a tile, so they loop
  fillRect(g, 0, 0, 16, 16, WT1);
  for (let y = 1; y < 16; y += 3) {
    const off = Math.floor(hash(y, 3, 71) * 16);
    for (let x = 0; x < 16; x++) {
      // one long and one short streak per row, the long one with a bright crest
      const w = (x + 16 - frame * 8 + off) % 16;
      if (w < 7 || (w > 9 && w < 13)) g.set(x, y, WT2);
      if (w > 4 && w < 8) g.set(x, y + 1, WT2);
      if (w === 2 || w === 3) g.set(x, y, WT3);
    }
  }
}

function bridge(g: Grid): void {
  // planks across the brook with a rope rail down each side
  fillRect(g, 0, 0, 16, 16, WD2);
  for (let y = 0; y < 16; y += 4) {
    fillRect(g, 0, y, 16, 1, TR3);
    fillRect(g, 0, y + 3, 16, 1, L);
    g.set(4 + (y % 8), y + 1, WD1); g.set(5 + (y % 8), y + 2, WD1);
  }
  for (const x of [0, 14]) {
    fillRect(g, x, 0, 2, 16, WD1);
    for (let y = 0; y < 16; y += 2) g.set(x, y, FE2);
  }
}

/** Keys dropped on the cairns, each in 0..3. */
export const CAIRN_KEYS: readonly number[] = [2, 0, 3, 2, 1, 2, 0, 3, 2, 3];

/** Count table of a counting sort: how many times each key in [0, buckets) occurs. */
export function countKeys(keys: readonly number[], buckets: number): number[] {
  const counts = new Array<number>(buckets).fill(0);
  for (const k of keys) counts[k]++;
  return counts;
}

function cairns(g: Grid): void {
  // four cairns on a stone kerb, one per key; each is as many stones tall as its key's count
  grass(g, 1);
  fillRect(g, 0, 14, 16, 1, L);
  fillRect(g, 0, 15, 16, 1, GR1);
  countKeys(CAIRN_KEYS, 4).forEach((n, k) => {
    const x = k * 4;
    fillRect(g, x, 14 - n * 3 - 1, 4, 1, L);
    for (let s = 0; s < n; s++) {
      const y = 14 - (s + 1) * 3;
      fillRect(g, x, y, 4, 3, L);
      fillRect(g, x, y, 3, 2, FE2);
      g.set(x, y, FE3); g.set(x + 1, y, FE3);
      g.set(x + 2, y + 1, FE1);
    }
  });
}

/** Three-way (Dutch national flag) partition around `pivot`: smaller, equal, larger. Runs in place on a copy. */
export function threeWay(input: readonly number[], pivot: number): number[] {
  const a = [...input];
  let lo = 0, mid = 0, hi = a.length - 1;
  while (mid <= hi) {
    if (a[mid] < pivot) { [a[lo], a[mid]] = [a[mid], a[lo]]; lo++; mid++; }
    else if (a[mid] > pivot) { [a[mid], a[hi]] = [a[hi], a[mid]]; hi--; }
    else mid++;
  }
  return a;
}

export const PENNANT_INPUT: readonly number[] = [3, 1, 2, 3, 1];
export const PENNANT_PIVOT = 2;

function pennants(g: Grid, frame: number): void {
  // two poles and a cord with five pennants, partitioned by colour; the tips flick in the wind
  grass(g, 1);
  for (const x of [0, 15]) {
    fillRect(g, x, 1, 1, 14, WD1);
    g.set(x, 0, BR3);
  }
  fillRect(g, 1, 15, 15, 1, GR1);
  fillRect(g, 1, 2, 14, 1, L);
  threeWay(PENNANT_INPUT, PENNANT_PIVOT).forEach((v, i) => {
    const x = 1 + i * 3;
    const [c, dark] = v < PENNANT_PIVOT ? [TL2, TL1] : v > PENNANT_PIVOT ? [RD2, RD1] : [FE3, FE1];
    fillRect(g, x, 3, 2, 6, c);
    fillRect(g, x + 2, 3, 1, 6, dark);
    const tip = x + ((frame + i) % 2);
    fillRect(g, tip, 9, 2, 2, c);
    g.set(tip, 11, dark);
  });
}

function tent(g: Grid): void {
  // a round felt tent: domed roof with a brass crown, a red woven band and a dark doorway
  grass(g, 1);
  fillRect(g, 2, 15, 14, 1, GR1);
  ellipse(g, 8, 8, 7, 6, L);
  g.set(15, 8, GR3); // the dome's outline ends flush with the wall
  fillRect(g, 1, 8, 14, 7, L);
  ellipse(g, 8, 8, 6, 5, FE2);
  ellipse(g, 6, 7, 3, 3, FE3);
  fillRect(g, 2, 8, 12, 6, FE2);
  fillRect(g, 2, 8, 2, 6, FE3);
  fillRect(g, 12, 5, 1, 9, FE1); fillRect(g, 13, 7, 1, 7, FE1);
  fillRect(g, 2, 8, 12, 2, RD2);
  fillRect(g, 11, 8, 3, 2, RD1);
  for (let x = 3; x < 13; x += 3) g.set(x, 8 + (x % 2), BR3);
  fillRect(g, 6, 9, 5, 6, L);
  fillRect(g, 7, 10, 3, 5, WD1);
  fillRect(g, 7, 10, 1, 5, WD2);
  fillRect(g, 6, 1, 4, 2, L);
  fillRect(g, 7, 1, 2, 1, BR3);
}

function windmill(g: Grid, frame: number): void {
  // a brass wind-cog on a timber post. The four sails turn an eighth of a turn between the two frames.
  grass(g, 1);
  fillRect(g, 6, 15, 8, 1, GR1);
  fillRect(g, 6, 8, 4, 8, L);
  fillRect(g, 7, 8, 2, 7, WD2);
  fillRect(g, 8, 8, 1, 7, WD1);
  const dirs = frame % 2 ? [[1, 1], [-1, 1], [-1, -1], [1, -1]] : [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const reach = frame % 2 ? 5 : 6;
  // outlines first, so that no sail's outline covers its neighbour
  for (const [dx, dy] of dirs) for (let r = 2; r <= reach; r++) fillRect(g, 6 + dx * r, 6 + dy * r, 3, 3, L);
  for (const [dx, dy] of dirs) {
    for (let r = 2; r <= reach; r++) {
      const x = 7 + dx * r, y = 7 + dy * r;
      g.set(x, y, FE3);
      if (r > 2) g.set(x - (dy ? dy : 0), y + (dx ? dx : 0), RD2);
    }
  }
  ellipse(g, 7, 7, 3, 3, L);
  ellipse(g, 7, 7, 2, 2, BR2);
  g.set(6, 6, BR3); g.set(7, 5, BR3); g.set(5, 7, BR3);
  g.set(7, 7, L);
}

function wagon(g: Grid): void {
  // a covered caravan wagon seen side on: hooped canvas over a timber bed and two spoked wheels
  grass(g, 1);
  fillRect(g, 1, 15, 15, 1, GR1);
  ellipse(g, 8, 7, 7, 6, L);
  ellipse(g, 8, 7, 6, 5, FE2);
  ellipse(g, 6, 5, 3, 2, FE3);
  for (const x of [5, 9, 13]) for (let y = 3; y < 8; y++) if (g.get(x, y) !== L) g.set(x, y, FE1);
  fillRect(g, 0, 8, 16, 5, L);
  fillRect(g, 1, 9, 14, 3, WD2);
  fillRect(g, 1, 9, 14, 1, TR3);
  fillRect(g, 1, 11, 14, 1, WD1);
  for (const cx of [4, 11]) {
    // a 7px disc with a brass rim, a dark gap and a hub
    fillRect(g, cx - 2, 9, 5, 7, L); fillRect(g, cx - 3, 10, 7, 5, L);
    fillRect(g, cx - 1, 10, 3, 1, BR3); fillRect(g, cx - 2, 11, 1, 3, BR3);
    fillRect(g, cx - 1, 14, 3, 1, BR2); fillRect(g, cx + 2, 11, 1, 3, BR2);
    g.set(cx, 12, BR3);
  }
}

function campfire(g: Grid, frame: number): void {
  // a ring of stones on scorched ground, crossed logs and a three-frame flame
  grass(g, 1);
  ellipse(g, 8, 11, 6, 4, L);
  ellipse(g, 8, 11, 5, 3, WD1);
  for (const [x, y] of [[2, 10], [4, 13], [8, 14], [11, 13], [13, 10]] as const) {
    fillRect(g, x, y, 2, 2, FE2);
    g.set(x, y, FE3); g.set(x + 1, y + 1, FE1);
  }
  for (let i = 0; i < 7; i++) { g.set(5 + i, 12 - (i >> 1), WD2); g.set(11 - i, 12 - (i >> 1), WD2); }
  const f = frame % 3;
  const height = [8, 9, 7][f], bend = [0, 1, -1][f];
  for (let i = 0; i < height; i++) {
    const half = Math.max(0, Math.round((1 - i / height) * 3 - (i === 0 ? 1 : 0)));
    const cx = 8 + (i > height / 2 ? bend : 0);
    fillRect(g, cx - half, 11 - i, half * 2 + 1, 1, RD2);
    if (half > 0) fillRect(g, cx - half + 1, 11 - i, half * 2 - 1, 1, FIRE);
    if (half > 1) fillRect(g, cx - half + 2, 11 - i, half * 2 - 3, 1, BR3);
  }
  g.set([5, 11, 10][f], [4, 3, 5][f], FIRE); // a spark
}

function stairs(g: Grid): void {
  // steps cut into the red mesa; each lower tread is darker
  for (let i = 0; i < 4; i++) {
    const y = i * 4;
    fillRect(g, 0, y, 16, 3, [TR3, ME4, ME3, ME2][i]);
    fillRect(g, 0, y + 3, 16, 1, L);
  }
  for (const x of [0, 14]) fillRect(g, x, 0, 2, 16, ME1);
  fillRect(g, 2, 0, 1, 16, L); fillRect(g, 13, 0, 1, 16, L);
}

function door(g: Grid): void {
  // the clockworks gate: brass leaves in the mesa with a toothed cog for a lock
  mesa(g);
  fillRect(g, 1, 1, 14, 15, L);
  fillRect(g, 2, 2, 12, 14, BR1);
  fillRect(g, 3, 3, 10, 13, BR2);
  fillRect(g, 3, 3, 10, 1, BR3);
  fillRect(g, 7, 3, 2, 13, L);
  for (const [x, y] of [[3, 5], [12, 5], [3, 13], [12, 13]] as const) g.set(x, y, BR3); // rivets
  // teeth, then the wheel, then its teal eye
  for (const [x, y] of [[7, 4], [7, 13], [3, 8], [12, 8]] as const) fillRect(g, x, y, x === 7 ? 2 : 1, x === 7 ? 1 : 2, L);
  fillRect(g, 4, 6, 8, 6, L); fillRect(g, 5, 5, 6, 8, L);
  fillRect(g, 5, 7, 6, 4, BR3); fillRect(g, 6, 6, 4, 6, BR3);
  fillRect(g, 6, 7, 4, 4, L);
  fillRect(g, 7, 8, 2, 2, TL2);
}

function build(name: SteppesTileName, frame: number): Grid {
  const g = new Grid(STEPPES_TILE, STEPPES_TILE);
  switch (name) {
    case "grass": grass(g, 1); break;
    case "grass2": grass(g, 2); break;
    case "trail": trail(g); break;
    case "plate": plate(g, frame); break;
    case "tallgrass": tallgrass(g, frame); break;
    case "mesa": mesa(g); break;
    case "brook": brook(g, frame); break;
    case "bridge": bridge(g); break;
    case "cairns": cairns(g); break;
    case "pennants": pennants(g, frame); break;
    case "tent": tent(g); break;
    case "windmill": windmill(g, frame); break;
    case "wagon": wagon(g); break;
    case "campfire": campfire(g, frame); break;
    case "stairs": stairs(g); break;
    case "door": door(g); break;
  }
  return g;
}

/** Frame counts of the animated tiles; the plate has one frame per merge pass plus the shuffled start. */
export const STEPPES_FRAMES: Partial<Record<SteppesTileName, number>> = {
  plate: 4, tallgrass: 3, brook: 2, pennants: 2, windmill: 2, campfire: 3,
};
const FRAME_MS: Partial<Record<SteppesTileName, number>> = {
  plate: 900, tallgrass: 420, brook: 500, pennants: 380, windmill: 260, campfire: 180,
};

export function buildSteppesTileset(): SpriteSheet {
  const anims: Record<string, Frame[]> = {};
  const frameMs: Record<string, number> = {};
  for (const n of STEPPES_TILE_NAMES) {
    const count = STEPPES_FRAMES[n] ?? 1;
    anims[n] = Array.from({ length: count }, (_, f) => ({ grid: build(n, f), ox: 0, oy: 0, alpha: 1 }));
    frameMs[n] = FRAME_MS[n] ?? 500;
  }
  return { w: STEPPES_TILE, h: STEPPES_TILE, palette: STEPPES_PALETTE, anims, frameMs };
}

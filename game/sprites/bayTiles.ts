import { Frame, Grid, SpriteSheet, ellipse, fillRect } from "./grid";

/**
 * Bisect Bay tileset: 16x16 tiles, palette-index grids, deterministic (no Math.random).
 * A sunlit tidal bay lit from the upper left: dune sand, wet flats, a boardwalk, layered sea cliffs and two
 * depths of animated water, with the Bisect Sage's teal and gold. Three tiles carry the region's theme in
 * code that is tested: the `gauge` is a tide board whose tick marks come from repeated halving (the middle
 * mark is longest, each halving level one pixel shorter), the `terrace` is a sand bar whose column heights
 * are a sorted array, and the `chart` plaque shows a search window that halves between frames.
 */
export const BAY_TILE = 16;

// Palette slots.
const L = 1, // outline
  SA1 = 2, SA2 = 3, SA3 = 4, SA4 = 5, // dune sand dark->light
  WS1 = 6, WS2 = 7, // wet sand dark->light
  CL1 = 8, CL2 = 9, CL3 = 10, // cliff strata dark->light
  GR1 = 11, GR2 = 12, GR3 = 13, // dune grass / reeds dark->light
  DP1 = 14, DP2 = 15, // deep water
  SH1 = 16, SH2 = 17, SH3 = 18, // shallow water dark->light
  FOAM = 19,
  WD1 = 20, WD2 = 21, WD3 = 22, // weathered planks dark->light
  TL1 = 23, TL2 = 24, // sage teal
  GD1 = 25, GD2 = 26, // gold
  RD1 = 27, RD2 = 28, // buoy red
  LAMP = 29;

export const BAY_PALETTE = [
  "", "#13202a",
  "#a8814a", "#cfa868", "#e8cc8c", "#fbe9b8",
  "#7e6a4c", "#a08a64",
  "#5a4a44", "#86706a", "#b49c90",
  "#2f5a2e", "#4f8a3c", "#8cc05a",
  "#0f2f5a", "#1c4c86",
  "#2a74a8", "#46a0cc", "#86d0e6",
  "#f2fbff",
  "#4a3222", "#7a5636", "#a8805a",
  "#0f4a4f", "#3fb8a4",
  "#c8901c", "#ffd84a",
  "#9a2228", "#e44a3a",
  "#fff4b0",
];

export const BAY_TILE_NAMES = [
  "sand", "sand2", "boardwalk", "chart", "flats", "cliff", "deep", "shallows",
  "gauge", "buoy", "rocks", "reeds", "terrace", "beacon", "stairs", "door",
] as const;
export type BayTileName = (typeof BAY_TILE_NAMES)[number];

/** Tiles that block the player. Sand, the boardwalk, the chart plaque, wet flats, stairs and the door are walkable. */
export const BAY_SOLID: ReadonlySet<BayTileName> = new Set<BayTileName>([
  "cliff", "deep", "shallows", "gauge", "buoy", "rocks", "reeds", "terrace", "beacon",
]);

const hash = (x: number, y: number, s: number): number => {
  let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

function sand(g: Grid, seed: number): void {
  // dune sand with wind ripples running across, light catching their upper-left faces
  fillRect(g, 0, 0, 16, 16, SA3);
  for (let r = 0; r < 4; r++) {
    const y0 = r * 4 + 1 + (seed === 2 ? 2 : 0);
    for (let x = 0; x < 16; x++) {
      const y = y0 + (Math.floor((x + r * 3) / 4) % 2);
      g.set(x, y, SA2);
      g.set(x, y - 1, SA4);
    }
  }
  for (let i = 0; i < 9; i++) {
    const x = Math.floor(hash(i, 1, seed) * 16), y = Math.floor(hash(i, 2, seed) * 16);
    if (g.get(x, y) === SA3) g.set(x, y, hash(i, 3, seed) < 0.5 ? SA2 : SA4);
  }
  if (seed === 2) {
    // a cockle shell and a tuft of dune grass
    for (const [x, y, c] of [[3, 11, L], [4, 10, L], [5, 10, L], [6, 11, L], [4, 11, SA4], [5, 11, SA4], [4, 12, L], [5, 12, L]] as const) g.set(x, y, c);
    for (const [x, y, c] of [[11, 4, GR2], [12, 3, GR3], [12, 4, GR2], [13, 2, GR3], [13, 4, GR1], [10, 3, GR3], [12, 5, SA1], [13, 5, SA1]] as const) g.set(x, y, c);
  }
}

function boardwalk(g: Grid): void {
  // planks laid across, each with a bright top edge, a dark gap below and two nail heads
  fillRect(g, 0, 0, 16, 16, WD2);
  for (let p = 0; p < 4; p++) {
    const y = p * 4;
    fillRect(g, 0, y, 16, 1, WD3);
    fillRect(g, 0, y + 3, 16, 1, L);
    const off = p % 2 ? 9 : 3;
    g.set(off, y + 1, WD1); g.set(off + 1, y + 1, WD1); // a knot
    g.set(1, y + 2, WD1); g.set(14, y + 2, WD1); // nail heads at the joists
  }
  for (let i = 0; i < 6; i++) {
    const x = Math.floor(hash(i, 4, 9) * 16), y = Math.floor(hash(i, 5, 9) * 16);
    if (g.get(x, y) === WD2) g.set(x, y, WD1);
  }
}

/**
 * The search window shown on the chart plaque for a frame: [lo, hi) over 8 cells, and the midpoint cell.
 * Frame 0 is the whole row; frame 1 is the half that holds the target (cell 5), so the window halves.
 */
export function chartWindow(frame: number): { lo: number; hi: number; mid: number } {
  const target = 5;
  let lo = 0, hi = 8;
  for (let f = 0; f < frame; f++) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (target < mid) hi = mid;
    else lo = mid;
  }
  return { lo, hi, mid: lo + Math.floor((hi - lo) / 2) };
}

function chart(g: Grid, frame: number): void {
  sand(g, 1);
  // a teal stone plaque set into the sand: eight sorted cells, the live window lit gold, the midpoint white
  fillRect(g, 1, 3, 14, 10, L);
  fillRect(g, 2, 4, 12, 8, TL1);
  fillRect(g, 2, 4, 12, 1, TL2);
  const { lo, hi, mid } = chartWindow(frame % 2);
  for (let i = 0; i < 8; i++) {
    // cell i is a 1-wide bar whose height grows with i (the values are sorted); neighbours alternate shade
    const h = 2 + Math.floor(i / 2);
    const inWin = i >= lo && i < hi;
    const c = i === mid ? FOAM : inWin ? (i % 2 ? GD1 : GD2) : i % 2 ? DP2 : SH1;
    fillRect(g, 4 + i, 10 - h, 1, h, c);
  }
  // the lo..hi bracket under the window
  fillRect(g, 4 + lo, 11, hi - lo, 1, GD2);
  fillRect(g, 1, 13, 14, 1, SA1); // shadow on the sand
}

function flats(g: Grid, frame: number): void {
  // wet tidal flats: darker sand with shallow ripple marks and puddles that catch the sky
  fillRect(g, 0, 0, 16, 16, WS2);
  for (let y = 1; y < 16; y += 3) {
    for (let x = 0; x < 16; x++) if ((x + y * 2) % 6 < 2) g.set(x, y, WS1);
  }
  for (const [cx, cy] of [[4, 5], [11, 11]] as const) {
    fillRect(g, cx - 2, cy, 5, 1, SH2);
    fillRect(g, cx - 1, cy - 1, 3, 1, SH2);
    fillRect(g, cx - 1, cy + 1, 3, 1, WS1);
    g.set(cx - 1, cy - 1, SH3);
  }
  // a glint that hops between the puddles
  if (frame % 2) g.set(12, 10, FOAM);
  else g.set(5, 4, FOAM);
  g.set(9, 2, SA4); g.set(2, 13, SA4); // little sand peaks drying out
}

function cliff(g: Grid): void {
  // a sea bluff of layered sediment: strata in bands, darker toward the foot, grass along the lip
  const bands = [CL3, CL2, CL3, CL2, CL1, CL2, CL1, CL1];
  for (let b = 0; b < 8; b++) {
    for (let y = b * 2; y < b * 2 + 2; y++) {
      for (let x = 0; x < 16; x++) g.set(x, y, bands[b]);
    }
  }
  for (let b = 1; b < 8; b++) {
    for (let x = 0; x < 16; x++) if (hash(x, b, 21) < 0.3) g.set(x, b * 2, bands[b] === CL1 ? L : CL1);
  }
  for (const [x, y0] of [[5, 7], [12, 9]] as const) for (let y = y0; y < 15; y++) g.set(x + (y % 3 === 0 ? 1 : 0), y, L); // fissures
  for (let x = 0; x < 16; x++) {
    g.set(x, 0, hash(x, 1, 23) < 0.5 ? GR2 : GR3);
    if (hash(x, 2, 23) < 0.4) g.set(x, 1, GR1);
  }
}

function deep(g: Grid, frame: number): void {
  // open water past the drop-off: slow broad swells
  fillRect(g, 0, 0, 16, 16, DP1);
  for (let y = 1; y < 16; y += 4) {
    for (let x = 0; x < 16; x++) {
      const w = (x + frame * 3 + y) % 8;
      if (w < 3) g.set(x, y, DP2);
      if (w === 3) g.set(x, y - 1, DP2);
    }
  }
  g.set(frame ? 3 : 11, 9, SH1);
}

function shallows(g: Grid, frame: number): void {
  // knee-deep water over sand: lighter, with wavelets that run diagonally and foam crests
  fillRect(g, 0, 0, 16, 16, SH1);
  for (let y = 0; y < 16; y += 4) {
    for (let x = 0; x < 16; x++) {
      const w = (x + y + frame * 2) % 8;
      if (w < 3) g.set(x, y + 1, SH2);
      if (w === 2) g.set(x, y, SH3);
    }
  }
  g.set(frame ? 6 : 13, 6, FOAM);
  g.set(frame ? 7 : 14, 6, FOAM);
}

/**
 * Tick marks of a tide board, made by bisection: the midpoint of [lo, hi) gets a level-`level` tick, then each
 * half is bisected one level deeper, down to `depth` levels. Over [0, 16) with depth 3 this gives the mark at
 * 8 (level 0), 4 and 12 (level 1), and 2, 6, 10, 14 (level 2), like the marks on a ruler.
 */
export function bisectTicks(lo: number, hi: number, depth: number, level = 0): { pos: number; level: number }[] {
  if (level >= depth || hi - lo < 2) return [];
  const mid = lo + Math.floor((hi - lo) / 2);
  return [...bisectTicks(lo, mid, depth, level + 1), { pos: mid, level }, ...bisectTicks(mid, hi, depth, level + 1)];
}

function gauge(g: Grid, frame: number): void {
  shallows(g, frame);
  // a white tide board on a post, ticked by halving; the longest (middle) tick is gold
  fillRect(g, 4, 0, 8, 16, L);
  fillRect(g, 5, 0, 6, 16, FOAM);
  fillRect(g, 5, 0, 1, 16, SH3);
  for (const { pos, level } of bisectTicks(0, 16, 3)) {
    const len = 5 - level * 2; // 5, 3, 1 pixels
    fillRect(g, 6, pos, len, 1, level === 0 ? GD1 : L);
  }
  // water line across the post's foot, moving with the wavelets
  fillRect(g, 4, 13 + (frame % 2), 8, 1, SH2);
}

function buoy(g: Grid, frame: number): void {
  shallows(g, frame);
  // a red-and-white channel buoy that bobs one pixel, its lamp alternating on and off
  const b = frame % 2;
  ellipse(g, 8, 13, 5, 1, SH2); // the ring of disturbed water
  fillRect(g, 4, 6 + b, 8, 7, L);
  fillRect(g, 5, 7 + b, 6, 5, RD2);
  fillRect(g, 5, 9 + b, 6, 1, FOAM);
  fillRect(g, 5, 7 + b, 1, 5, RD2);
  fillRect(g, 10, 7 + b, 1, 5, RD1);
  fillRect(g, 7, 2 + b, 2, 4, L); // mast
  fillRect(g, 6, 1 + b, 4, 2, L);
  fillRect(g, 7, 1 + b, 2, 1, b ? GD1 : LAMP);
}

function rocks(g: Grid): void {
  sand(g, 1);
  // a cluster of wet boulders, light on the upper left, with a fringe of foam at the base
  for (const [cx, cy, rx, ry] of [[6, 9, 5, 4], [11, 11, 3, 3]] as const) {
    ellipse(g, cx, cy, rx + 1, ry + 1, L);
    ellipse(g, cx, cy, rx, ry, CL2);
    ellipse(g, cx - 1, cy - 1, rx - 2, ry - 2, CL3);
    for (let x = cx - rx + 1; x < cx + rx; x++) g.set(x, cy + ry, CL1);
  }
  g.set(4, 7, FOAM); g.set(10, 9, FOAM);
  fillRect(g, 1, 15, 14, 1, WS1);
}

function reeds(g: Grid, frame: number): void {
  flats(g, 0);
  // salt-marsh reeds; the seed heads sway one pixel
  for (const [x, len, ph] of [[2, 11, 0], [5, 14, 1], [8, 9, 0], [11, 13, 1], [14, 10, 0]] as const) {
    const sway = (frame + ph) % 2;
    for (let i = 0; i < len; i++) {
      const y = 15 - i;
      const cx = x + (i > len * 0.6 ? sway : 0);
      g.set(cx, y, i < 4 ? GR1 : GR2);
      if (i === len - 1) { g.set(cx, y - 1, WD2); g.set(cx, y - 2, WD1); }
      if (i % 4 === 2) g.set(cx + 1, y, GR3);
    }
  }
}

/** Heights (in pixels) of the terrace's four 4px-wide steps: hashed, then sorted ascending. */
export function terraceHeights(): number[] {
  const hs = Array.from({ length: 4 }, (_, i) => 3 + Math.floor(hash(i, 7, 31) * 11));
  return hs.sort((a, b) => a - b);
}

function terrace(g: Grid): void {
  // a sand bar that rises out of the water in sorted steps: each step at least as tall as the one before it
  fillRect(g, 0, 0, 16, 16, SH1);
  for (let x = 0; x < 16; x++) if ((x * 3) % 7 < 2) g.set(x, 2, SH2);
  const hs = terraceHeights();
  hs.forEach((h, i) => {
    const x = i * 4;
    const top = 16 - h;
    fillRect(g, x, top, 4, h, SA3);
    fillRect(g, x, top, 4, 1, SA4); // sunlit tread
    fillRect(g, x, top + 1, 4, 1, SA2);
    fillRect(g, x, top - 1, 4, 1, L);
    if (i > 0 && hs[i - 1] < h) fillRect(g, x, top - 1, 1, hs[i] - hs[i - 1] + 1, L); // riser where the bar steps up
    if (i > 0 && hs[i - 1] < h) fillRect(g, x + 1, top + 1, 1, h - hs[i - 1] - 1, SA2); // its shaded face
  });
  fillRect(g, 0, 15, 16, 1, SA2);
  for (const x of [0, 2]) g.set(x, 16 - hs[0] - 2, FOAM); // surf lapping at the lowest step
}

function beacon(g: Grid, frame: number): void {
  sand(g, 2);
  // a small harbour beacon: a striped stone tower with a lamp whose beam swings left and right
  fillRect(g, 10, 14, 5, 1, SA1); // shadow to the lower right
  fillRect(g, 5, 4, 6, 11, L);
  fillRect(g, 6, 5, 4, 9, FOAM);
  fillRect(g, 6, 8, 4, 2, TL1);
  fillRect(g, 6, 12, 4, 1, TL1);
  fillRect(g, 6, 5, 1, 9, SH3);
  fillRect(g, 4, 2, 8, 3, L);
  fillRect(g, 6, 2, 4, 2, LAMP);
  fillRect(g, 6, 0, 4, 2, L);
  fillRect(g, 7, 0, 2, 1, GD1);
  const dir = frame % 2 ? 1 : -1;
  for (let i = 1; i <= 3; i++) {
    const x = dir > 0 ? 10 + i : 5 - i;
    g.set(x, 2, GD2);
    if (i > 1) g.set(x, 3 - (i % 2), GD2);
  }
}

function stairs(g: Grid): void {
  // weathered steps cut into the cliff, leading down to the strand; each tread is darker
  for (let i = 0; i < 4; i++) {
    const y = i * 4;
    fillRect(g, 0, y, 16, 3, [SA4, SA3, SA2, SA1][i]);
    fillRect(g, 0, y + 3, 16, 1, L);
  }
  fillRect(g, 0, 0, 2, 16, CL1); fillRect(g, 14, 0, 2, 16, CL1);
  fillRect(g, 2, 0, 1, 16, L); fillRect(g, 13, 0, 1, 16, L);
}

function door(g: Grid): void {
  cliff(g);
  // the tidehouse gate: a teal door in a stone frame, a gold ruler emblem with its midpoint marked
  fillRect(g, 2, 2, 12, 14, L);
  fillRect(g, 3, 3, 10, 13, TL1);
  fillRect(g, 3, 3, 10, 1, TL2);
  fillRect(g, 7, 3, 2, 13, L); // the seam between the two leaves
  fillRect(g, 4, 7, 8, 3, L);
  fillRect(g, 5, 8, 6, 1, GD2);
  g.set(8, 7, FOAM); g.set(8, 9, FOAM); // the midpoint notch
  g.set(5, 12, GD1); g.set(10, 12, GD1); // handles
}

function build(name: BayTileName, frame: number): Grid {
  const g = new Grid(BAY_TILE, BAY_TILE);
  switch (name) {
    case "sand": sand(g, 1); break;
    case "sand2": sand(g, 2); break;
    case "boardwalk": boardwalk(g); break;
    case "chart": chart(g, frame); break;
    case "flats": flats(g, frame); break;
    case "cliff": cliff(g); break;
    case "deep": deep(g, frame); break;
    case "shallows": shallows(g, frame); break;
    case "gauge": gauge(g, frame); break;
    case "buoy": buoy(g, frame); break;
    case "rocks": rocks(g); break;
    case "reeds": reeds(g, frame); break;
    case "terrace": terrace(g); break;
    case "beacon": beacon(g, frame); break;
    case "stairs": stairs(g); break;
    case "door": door(g); break;
  }
  return g;
}

const ANIMATED: Partial<Record<BayTileName, number>> = {
  chart: 2, flats: 2, deep: 2, shallows: 2, gauge: 2, buoy: 2, reeds: 2, beacon: 2,
};
const FRAME_MS: Partial<Record<BayTileName, number>> = {
  chart: 900, flats: 800, deep: 900, shallows: 600, gauge: 600, buoy: 700, beacon: 450,
};

export function buildBayTileset(): SpriteSheet {
  const anims: Record<string, Frame[]> = {};
  const frameMs: Record<string, number> = {};
  for (const n of BAY_TILE_NAMES) {
    const count = ANIMATED[n] ?? 1;
    anims[n] = Array.from({ length: count }, (_, f) => ({ grid: build(n, f), ox: 0, oy: 0, alpha: 1 }));
    frameMs[n] = FRAME_MS[n] ?? 500;
  }
  return { w: BAY_TILE, h: BAY_TILE, palette: BAY_PALETTE, anims, frameMs };
}

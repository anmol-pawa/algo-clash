import { Frame, Grid, SpriteSheet, ellipse, fillRect } from "./grid";

/**
 * Recursion Ruins tileset: 16x16 tiles, palette-index grids, deterministic (no Math.random).
 * Weathered sandstone ruins lit from the upper left, with the Mirror Wraith's violet and bronze. Two tiles
 * are drawn by genuinely recursive code, the region's theme: `mosaic` is a Sierpinski inlay (a triangle made
 * of three half-size triangles, down to a 2x2 base case) and `arch` is an archway that holds a smaller copy
 * of itself, three levels deep, with a glowing keystone light as the base case.
 */
export const RUINS_TILE = 16;

// Palette slots.
const L = 1, // outline
  SD1 = 2, SD2 = 3, SD3 = 4, SD4 = 5, // sandstone floor dark->light
  ST1 = 6, ST2 = 7, ST3 = 8, // weathered wall stone dark->light
  MS1 = 9, MS2 = 10, MS3 = 11, // moss / ivy dark->light
  VI1 = 12, VI2 = 13, VI3 = 14, // wraith violet dark->light
  RN1 = 15, RN2 = 16, // rune glow cyan
  BR1 = 17, BR2 = 18, BR3 = 19, // bronze dark->light
  FR1 = 20, FR2 = 21, FR3 = 22, // brazier flame
  WT1 = 23, WT2 = 24, WT3 = 25, // mirror-pool water dark->light
  VD1 = 26, VD2 = 27; // chasm void

export const RUINS_PALETTE = [
  "", "#160f1c",
  "#6e5238", "#9a7a52", "#c4a272", "#e6cc98",
  "#5a5260", "#80788a", "#aaa2b0",
  "#2e4a2a", "#4f7a3a", "#86b056",
  "#4a3488", "#7a5cc4", "#b8a2f0",
  "#4f9cc4", "#6ff7e8",
  "#5c3d1c", "#b07c34", "#f0cc72",
  "#b23a2a", "#e8782e", "#ffd25a",
  "#1f4a66", "#3f7ea4", "#b8eeff",
  "#0c0814", "#221a32",
];

export const RUINS_TILE_NAMES = [
  "floor", "floor2", "path", "runepad", "mosaic", "wall", "void", "pillar",
  "toppled", "arch", "brazier", "pool", "vines", "shards", "stairs", "door",
] as const;
export type RuinsTileName = (typeof RUINS_TILE_NAMES)[number];

/** Tiles that block the player. Floors, path, rune pads, the mosaic, stairs and the door are walkable. */
export const RUINS_SOLID: ReadonlySet<RuinsTileName> = new Set<RuinsTileName>([
  "wall", "void", "pillar", "toppled", "arch", "brazier", "pool", "vines", "shards",
]);

const hash = (x: number, y: number, s: number): number => {
  let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

function floor(g: Grid, seed: number): void {
  // worn flagstones in two staggered courses, bevelled light on the top/left edges
  fillRect(g, 0, 0, 16, 16, SD2);
  for (const [y0, joints] of [[0, [5, 13]], [8, [1, 9]]] as const) {
    fillRect(g, 0, y0, 16, 1, SD3);
    fillRect(g, 0, y0 + 7, 16, 1, SD1);
    for (const x of joints) {
      fillRect(g, x, y0, 1, 8, SD1);
      fillRect(g, x + 1, y0, 1, 7, SD3);
    }
  }
  for (let i = 0; i < 10; i++) {
    const x = Math.floor(hash(i, 1, seed) * 16), y = Math.floor(hash(i, 2, seed) * 16);
    if (g.get(x, y) === SD2) g.set(x, y, hash(i, 3, seed) < 0.5 ? SD1 : SD3);
  }
  if (seed === 2) {
    // a crack running across a slab, and moss in the joints
    for (const [x, y] of [[9, 2], [10, 3], [10, 4], [11, 5], [12, 5]] as const) g.set(x, y, SD1);
    for (const [x, y, c] of [[0, 7, MS2], [1, 7, MS1], [2, 6, MS2], [8, 15, MS2], [9, 15, MS3], [10, 14, MS2]] as const) g.set(x, y, c);
  }
}

function path(g: Grid): void {
  // the processional way: four big pale slabs per tile, so it reads the same laid across or along
  fillRect(g, 0, 0, 16, 16, SD1);
  for (const [x, y] of [[0, 0], [8, 0], [0, 8], [8, 8]] as const) {
    fillRect(g, x, y, 7, 7, SD3);
    fillRect(g, x, y, 7, 1, SD4);
    fillRect(g, x, y, 1, 7, SD4);
    fillRect(g, x + 1, y + 6, 6, 1, SD2);
    fillRect(g, x + 6, y + 1, 1, 6, SD2);
  }
  g.set(3, 3, SD2); g.set(12, 11, SD2); g.set(10, 4, SD4);
}

function runepad(g: Grid, frame: number): void {
  floor(g, 1);
  // a carved rune circle: rings inside rings, the innermost lit. The glow walks inward on alternate frames.
  ellipse(g, 8, 8, 6, 6, L);
  ellipse(g, 8, 8, 5, 5, BR2);
  ellipse(g, 8, 8, 4, 4, VI1);
  ellipse(g, 8, 8, 3, 3, frame % 2 ? VI2 : RN1);
  ellipse(g, 8, 8, 2, 2, VI1);
  ellipse(g, 8, 8, 1, 1, frame % 2 ? RN2 : VI3);
  for (const [x, y] of [[8, 2], [8, 14], [2, 8], [14, 8]] as const) g.set(x, y, BR3); // compass notches
  g.set(6, 4, BR3); g.set(5, 5, BR3);
}

/** Sierpinski triangle: a triangle is three half-size triangles; the base case is a 2x2 tessera. */
export function sierpinski(g: Grid, x: number, y: number, size: number, depth: number): void {
  if (depth === 0 || size <= 2) {
    fillRect(g, x, y, size, size, VI2);
    g.set(x, y, VI3);
    return;
  }
  const h = size / 2;
  sierpinski(g, x, y, h, depth - 1);
  sierpinski(g, x, y + h, h, depth - 1);
  sierpinski(g, x + h, y + h, h, depth - 1);
}

function mosaic(g: Grid): void {
  fillRect(g, 0, 0, 16, 16, SD1);
  sierpinski(g, 0, 0, 16, 3);
}

function wall(g: Grid): void {
  // ruined masonry: four courses of staggered blocks, moss creeping over the top
  fillRect(g, 0, 0, 16, 16, ST2);
  for (let row = 0; row < 4; row++) {
    const y = row * 4;
    const off = row % 2 ? 4 : 0;
    fillRect(g, 0, y, 16, 1, ST3);
    fillRect(g, 0, y + 3, 16, 1, L);
    for (let x = off; x < 16; x += 8) {
      g.set(x, y + 1, L); g.set(x, y + 2, L);
      g.set(x + 1, y + 1, ST3);
    }
  }
  for (let i = 0; i < 6; i++) {
    const x = Math.floor(hash(i, 6, 5) * 16), y = Math.floor(hash(i, 7, 5) * 16);
    if (g.get(x, y) === ST2) g.set(x, y, ST1);
  }
  for (let x = 0; x < 16; x++) if (hash(x, 9, 5) < 0.45) g.set(x, 0, hash(x, 10, 5) < 0.5 ? MS2 : MS3);
}

function voidTile(g: Grid): void {
  // the chasm below the ruins, with faint violet motes drifting up
  fillRect(g, 0, 0, 16, 16, VD1);
  for (let i = 0; i < 6; i++) {
    const x = Math.floor(hash(i, 1, 13) * 16), y = Math.floor(hash(i, 2, 13) * 16);
    g.set(x, y, i < 2 ? VI1 : VD2);
  }
}

function pillar(g: Grid): void {
  floor(g, 1);
  fillRect(g, 9, 13, 6, 2, SD1); // shadow cast to the lower right
  // capital
  fillRect(g, 3, 0, 10, 4, L);
  fillRect(g, 4, 1, 8, 2, SD4);
  fillRect(g, 4, 2, 8, 1, SD3);
  // fluted shaft
  fillRect(g, 4, 4, 8, 9, L);
  fillRect(g, 5, 4, 6, 9, SD3);
  fillRect(g, 5, 4, 1, 9, SD4);
  fillRect(g, 10, 4, 1, 9, SD1);
  fillRect(g, 7, 4, 1, 9, SD2);
  fillRect(g, 9, 4, 1, 9, SD2);
  // base
  fillRect(g, 3, 12, 10, 3, L);
  fillRect(g, 4, 13, 8, 1, SD3);
  g.set(4, 13, SD4);
  g.set(8, 7, MS2); g.set(8, 8, MS3); // a moss streak
}

function toppled(g: Grid): void {
  floor(g, 2);
  // a fallen column: the shaft lies on its side, its broken end showing the drum's rings
  fillRect(g, 0, 6, 12, 8, L);
  fillRect(g, 0, 7, 11, 6, SD3);
  fillRect(g, 0, 7, 11, 1, SD4);
  fillRect(g, 0, 12, 11, 1, SD1);
  fillRect(g, 0, 9, 11, 1, SD2);
  fillRect(g, 4, 7, 1, 6, SD1); // a drum joint
  ellipse(g, 12, 10, 3, 4, L);
  ellipse(g, 12, 10, 2, 3, SD3);
  ellipse(g, 12, 10, 1, 2, SD2);
  g.set(12, 10, SD1);
  fillRect(g, 1, 14, 13, 1, SD1); // shadow
  // a loose chip of stone
  fillRect(g, 2, 2, 4, 3, L); fillRect(g, 3, 2, 2, 2, SD3); g.set(3, 2, SD4);
}

/** Disc around a possibly half-pixel centre (pixel centres within radius r). */
function disc(g: Grid, cx: number, cy: number, r: number, c: number): void {
  for (let y = 0; y < g.h; y++)
    for (let x = 0; x < g.w; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) g.set(x, y, c);
}

/** Arch shape: a w-wide opening with a round top whose crown is at row y, running down to the tile's bottom. */
function archShape(g: Grid, x: number, y: number, w: number, c: number): void {
  const r = w / 2;
  disc(g, x + r - 0.5, y + r - 0.5, r, c);
  fillRect(g, x, Math.floor(y + r), w, 16 - Math.floor(y + r), c);
}

/** An archway framing a smaller archway framing a smaller one; the base case is a glowing keystone light. */
export function nestedArch(g: Grid, x: number, y: number, w: number, depth: number): void {
  archShape(g, x, y, w, L);
  if (depth === 0) {
    archShape(g, x + 1, y + 1, w - 2, VI2);
    g.set(x + w / 2 - 1, y + 2, VI3); g.set(x + w / 2, y + 2, VI3);
    return;
  }
  archShape(g, x + 1, y + 1, w - 2, depth >= 2 ? ST3 : ST2); // lighter outside, darker toward the base case
  nestedArch(g, x + 2, y + 2, w - 4, depth - 1);
}

function arch(g: Grid): void {
  wall(g);
  nestedArch(g, 1, 1, 14, 2);
}

function brazier(g: Grid, frame: number): void {
  floor(g, 2);
  // bronze tripod bowl with a flickering flame
  fillRect(g, 4, 12, 1, 3, L); fillRect(g, 11, 12, 1, 3, L); fillRect(g, 7, 12, 2, 3, L);
  fillRect(g, 3, 8, 10, 5, L);
  fillRect(g, 4, 9, 8, 3, BR2);
  fillRect(g, 4, 9, 8, 1, BR3);
  fillRect(g, 5, 11, 6, 1, BR1);
  const h = frame % 2 ? 4 : 3;
  ellipse(g, 8, 8 - h, 3, h, FR1);
  ellipse(g, 8, 8 - h + 1, 2, h - 1, FR2);
  fillRect(g, 7, 6, 2, 2, FR3);
  g.set(frame % 2 ? 6 : 10, 1, FR2); // a spark
}

function pool(g: Grid, frame: number): void {
  // still mirror water in a stone basin: slow ripples and a glint that shifts
  fillRect(g, 0, 0, 16, 16, WT1);
  for (let y = 2; y < 14; y += 3) {
    for (let x = 0; x < 16; x++) {
      const wave = (x + y + frame * 4) % 10;
      if (wave < 3) g.set(x, y, WT2);
      if (wave === 3) g.set(x, y, WT3);
    }
  }
  fillRect(g, 0, 0, 16, 1, SD1); fillRect(g, 0, 15, 16, 1, SD3);
  g.set(frame ? 11 : 4, 6, WT3); g.set(frame ? 12 : 5, 6, WT3);
}

function vines(g: Grid, frame: number): void {
  wall(g);
  // ivy strands hanging down the masonry; their tips sway one pixel
  for (const [x, len, ph] of [[3, 13, 0], [8, 9, 1], [12, 15, 0]] as const) {
    const sway = (frame + ph) % 2;
    for (let y = 0; y < len; y++) {
      const cx = x + (y > len / 2 ? sway : 0);
      g.set(cx, y, MS1);
      if (y % 3 === 1) { g.set(cx - 1, y, MS2); g.set(cx + 1, y + 1, MS3); }
    }
  }
}

function shards(g: Grid, frame: number): void {
  floor(g, 1);
  // stone shards floating over a violet glow: the Mirror Wraith's orbiting debris, at rest in the ruins
  ellipse(g, 8, 13, 5, 1, VI1);
  const bob = frame % 2;
  for (const [cx, cy, s] of [[4, 5, 2], [9, 3, 3], [12, 8, 2]] as const) {
    const y = cy + (cx === 9 ? 1 - bob : bob);
    for (let dy = -s - 1; dy <= s + 1; dy++) {
      const half = s + 1 - Math.abs(dy);
      fillRect(g, cx - half, y + dy, 2 * half + 1, 1, L);
    }
    for (let dy = -s; dy <= s; dy++) {
      const half = s - Math.abs(dy);
      fillRect(g, cx - half, y + dy, 2 * half + 1, 1, dy < 0 ? SD4 : SD2);
    }
    g.set(cx, y, VI3);
  }
}

function stairs(g: Grid): void {
  // steps leading down into the lower halls, each tread darker
  for (let i = 0; i < 4; i++) {
    const y = i * 4;
    const tread = [SD4, SD3, SD2, SD1][i];
    fillRect(g, 0, y, 16, 3, tread);
    fillRect(g, 0, y + 3, 16, 1, L);
  }
  fillRect(g, 0, 0, 2, 16, ST1); fillRect(g, 14, 0, 2, 16, ST1);
  fillRect(g, 2, 0, 1, 16, L); fillRect(g, 13, 0, 1, 16, L);
}

function door(g: Grid): void {
  wall(g);
  // a sealed bronze gate under an arch, with a round mirror emblem that holds a smaller mirror
  archShape(g, 2, 1, 12, L);
  archShape(g, 3, 2, 10, BR2);
  fillRect(g, 3, 7, 1, 9, BR3);
  fillRect(g, 12, 7, 1, 9, BR1);
  fillRect(g, 7, 2, 2, 14, BR1); // the seam between the two leaves
  disc(g, 7.5, 9.5, 3.2, L);
  disc(g, 7.5, 9.5, 2.3, WT3);
  disc(g, 7.5, 9.5, 1.2, WT2);
  g.set(7, 9, VI3); g.set(8, 10, VI3);
  fillRect(g, 6, 0, 4, 1, VI2); g.set(7, 0, VI3); g.set(8, 0, VI3); // violet glow above the keystone
}

function build(name: RuinsTileName, frame: number): Grid {
  const g = new Grid(RUINS_TILE, RUINS_TILE);
  switch (name) {
    case "floor": floor(g, 1); break;
    case "floor2": floor(g, 2); break;
    case "path": path(g); break;
    case "runepad": runepad(g, frame); break;
    case "mosaic": mosaic(g); break;
    case "wall": wall(g); break;
    case "void": voidTile(g); break;
    case "pillar": pillar(g); break;
    case "toppled": toppled(g); break;
    case "arch": arch(g); break;
    case "brazier": brazier(g, frame); break;
    case "pool": pool(g, frame); break;
    case "vines": vines(g, frame); break;
    case "shards": shards(g, frame); break;
    case "stairs": stairs(g); break;
    case "door": door(g); break;
  }
  return g;
}

const ANIMATED: Partial<Record<RuinsTileName, number>> = { runepad: 2, brazier: 2, pool: 2, vines: 2, shards: 2 };

export function buildRuinsTileset(): SpriteSheet {
  const anims: Record<string, Frame[]> = {};
  const frameMs: Record<string, number> = {};
  for (const n of RUINS_TILE_NAMES) {
    const count = ANIMATED[n] ?? 1;
    anims[n] = Array.from({ length: count }, (_, f) => ({ grid: build(n, f), ox: 0, oy: 0, alpha: 1 }));
    frameMs[n] = n === "brazier" ? 200 : n === "pool" ? 700 : n === "shards" ? 600 : 500;
  }
  return { w: RUINS_TILE, h: RUINS_TILE, palette: RUINS_PALETTE, anims, frameMs };
}

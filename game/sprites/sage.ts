import { Frame, Grid, SpriteSheet, silhouette } from "./grid";

// Bisect Sage (96x96 gym boss of Bisect Bay, front view facing the player on the left). An old grey heron in
// a teal stole, standing on one leg in the shallows. It holds a sounding line in its beak; the lead weight
// hangs over a floating 16-cell tide ruler. The ruler is the sprite's binary search: the gold cells are the
// live window [lo, hi), the weight always marks the midpoint, and every idle frame halves the window
// (16 -> 8 -> 4 -> 2). Attack: the heron rears back and stabs, the weight drops and the midpoint cell
// splits in a white flash. Faint: the window empties (lo passes hi), the line goes slack and the bird sinks.
const LINE = 1, G0 = 2, G1 = 3, G2 = 4, G3 = 5; // heron plumage ramp (dark -> light)
const T0 = 6, T1 = 7, T2 = 8; // teal stole
const B0 = 9, B1 = 10; // beak and legs
const GOLD = 11, WHITE = 12, WOOD = 13, WOOD2 = 14, CRACK = 15;

export const SAGE_PALETTE = [
  "", "#0e1a24", "#2c4258", "#4f6f8a", "#8fb0c4", "#dfeef2",
  "#0f4a4f", "#1f7f7a", "#3fb8a4",
  "#a8551c", "#f0a040",
  "#ffd84a", "#ffffff", "#3b2a1c", "#7a5432", "#ff6b8a",
];

const SIZE = 96;
const GROUND = 91;
const PLUME = [G0, G1, G2, G3];
export const RULER_CELLS = 16;
const CELL_W = 3;
const RULER_X = 3; // left edge of the first cell
const RULER_Y = 77; // top of the cells

// Part ids, back to front. Outlines are drawn where a part meets a part further back (or empty space).
const P_LEG = 1, P_TAIL = 2, P_BODY = 3, P_WING = 4, P_STOLE = 5, P_NECK = 6, P_HEAD = 7, P_BEAK = 8;
const P_CREST = 9, P_RULER = 10, P_WEIGHT = 11;

export interface SagePose {
  bob?: number; // vertical offset of the whole bird in px
  lean?: number; // head and neck shift toward the player (negative = left, i.e. a stab)
  rear?: number; // head pulled up and back before a stab (px)
  beakOpen?: boolean;
  eyes?: "open" | "closed" | "x" | "wide";
  sway?: number; // 0..1 phase of the crest plumes and stole tassel
  lo?: number; // live window [lo, hi) on the ruler; lo >= hi means the window is empty
  hi?: number;
  drop?: number; // how far the lead weight has fallen onto the ruler (0..1)
  split?: boolean; // the midpoint cell splits in a white flash
  slack?: boolean; // the sounding line has dropped (faint)
  sink?: number; // faint: rows hidden from the feet up
  white?: boolean;
}

interface Hit { c: number; part: number }

const inEll = (x: number, y: number, cx: number, cy: number, rx: number, ry: number): boolean =>
  ((x - cx) * (x - cx)) / (rx * rx) + ((y - cy) * (y - cy)) / (ry * ry) <= 1;
const BAYER = [0, 0.5, 0.75, 0.25];
const ramp = (t: number, x: number, y: number): number => {
  const v = t + (BAYER[((Math.floor(y) & 1) << 1) | (Math.floor(x) & 1)] - 0.5) * 0.14;
  return PLUME[Math.max(0, Math.min(3, Math.floor(v * 4)))];
};

/** Distance from point to segment, and the segment parameter. */
function seg(x: number, y: number, ax: number, ay: number, bx: number, by: number): [number, number] {
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return [Math.hypot(x - ax - t * dx, y - ay - t * dy), t];
}

/** Midpoint of the live window, the cell the lead weight marks (lo + (hi - lo) / 2, overflow-safe form). */
export function sageMid(lo: number, hi: number): number {
  return lo + Math.floor((hi - lo) / 2);
}

/** Head position after lean and rear. */
function headAt(p: SagePose): [number, number] {
  return [35 + (p.lean ?? 0) + (p.rear ?? 0) * 0.6, 16 - (p.rear ?? 0)];
}

/** Neck spine: an S-curve from the shoulders to the back of the head. */
function neck(p: SagePose): Array<[number, number]> {
  const [hx, hy] = headAt(p);
  const base: Array<[number, number]> = [[50, 42], [44, 37], [44, 30], [42, 24]];
  const pts = base.map(([x, y], i): [number, number] => {
    const t = i / base.length; // later points follow the head more
    return [x + (hx - 35) * t * t, y + (hy - 16) * t * t];
  });
  pts.push([hx + 4, hy + 3]);
  return pts;
}

function sampleBird(x: number, y: number, p: SagePose): Hit | null {
  const hit = (c: number, part: number): Hit => ({ c, part });
  const [hx, hy] = headAt(p);
  const sway = p.sway ?? 0;

  // beak: long dagger toward the player; the lower mandible drops when open
  const bx0 = hx - 5, tip = hx - 23;
  if (x >= tip && x < bx0 + 0.5) {
    const t = (x - tip) / (bx0 - tip); // 0 at the tip, 1 at the base
    const upperTop = hy - 0.5 - t * 1.8, mid = hy + 1 + t * 0.6;
    const open = p.beakOpen ? (1 - t) * 4 : 0;
    const lowerBot = mid + 0.6 + t * 1.6 + open;
    if (y >= upperTop && y < mid) return hit(y < upperTop + 1 ? B1 : B1, P_BEAK);
    if (y >= mid + open * 0.7 && y < lowerBot) return hit(B0, P_BEAK);
    if (p.beakOpen && y >= mid && y < mid + open * 0.7) return null;
  }
  // head with the eye and a dark eyebrow stripe that runs back into the crest
  if (inEll(x, y, hx, hy, 7, 5.5)) {
    const ex = hx - 2.5, ey = hy - 1;
    const eyes = p.eyes ?? "open";
    const dx = x - ex, dy = y - ey;
    if (Math.abs(dx) < 1.6 && Math.abs(dy) < 1.6) {
      if (eyes === "closed") return hit(Math.abs(dy) < 0.6 ? LINE : G3, P_HEAD);
      if (eyes === "x") return hit(Math.abs(Math.abs(dx) - Math.abs(dy)) < 0.6 ? CRACK : G3, P_HEAD);
      if (eyes === "wide" && Math.abs(dx) < 0.6 && Math.abs(dy) < 0.6) return hit(LINE, P_HEAD);
      return hit(dx < 0 && dy < 0 ? WHITE : dx > 0.4 ? LINE : GOLD, P_HEAD);
    }
    if (y < hy - 2.4 && x > hx - 5) return hit(LINE, P_HEAD); // black cap stripe
    return hit(ramp(0.95 - (y - hy + 5) / 22 - (x - hx) / 40, x, y), P_HEAD);
  }
  // crest: two long black plumes trailing from the back of the head, swaying
  for (const [len, lift] of [[19, 3], [15, 0]] as const) {
    const ax = hx + 4, ay = hy - 3;
    const ex = ax + len, ey = ay - lift - 2 + Math.sin(sway * Math.PI * 2 + len) * 2;
    const [d, t] = seg(x, y, ax, ay, ex, ey);
    if (d < 1.2 - t * 0.6) return hit(t > 0.85 ? G0 : LINE, P_CREST);
  }
  // neck: S-curve with a pale front and a streaked throat
  const pts = neck(p);
  for (let i = 0; i + 1 < pts.length; i++) {
    const [d, t] = seg(x, y, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
    const r = 4.2 - (i + t) * 0.35;
    if (d < r) {
      const cx = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t;
      const front = x < cx - 0.5;
      const streak = front && Math.abs(x - cx + 1.5) < 0.6 && Math.floor(y) % 3 === 0;
      return hit(streak ? G1 : front ? G3 : ramp(0.55 - (x - cx) / 10, x, y), P_NECK);
    }
  }
  // stole: a teal shawl over the shoulders with a gold-trimmed wavy hem and a hanging tassel
  const hem = 47 + 2 * Math.sin(x / 2.6 + sway * Math.PI * 2);
  if (inEll(x, y, 57, 44, 17, 9) && y < hem) {
    if (y > hem - 1.2) return hit(GOLD, P_STOLE);
    const fold = Math.abs(((x + 40) % 7) - 3.5) < 0.5;
    const t = 0.7 - (x - 40) / 40 - (y - 35) / 30 + (fold ? -0.3 : 0);
    return hit(t > 0.55 ? T2 : t > 0.25 ? T1 : T0, P_STOLE);
  }
  {
    const tx = 44 + Math.sin(sway * Math.PI * 2) * 1.5;
    if (Math.abs(x - tx) < 1.4 && y >= 44 && y < 55) return hit(x < tx ? T1 : T0, P_STOLE);
    if (inEll(x, y, tx, 56, 2, 1.8)) return hit(GOLD, P_STOLE);
  }
  // folded wing: layered feather rows that get longer toward the tail
  if (inEll(x, y, 66, 50, 13, 9.5) || (x > 66 && x < 88 && y > 48 && y < 64 && y > 48 + (x - 66) * 0.55 && y < 58 + (x - 66) * 0.3)) {
    const row = Math.floor((x - 50) / 6);
    const edge = ((x - 50) % 6 + 6) % 6 < 1 && y > 46;
    const t = 0.8 - (y - 42) / 34 - row * 0.03;
    return hit(edge ? G0 : ramp(t, x, y), P_WING);
  }
  // body: pale breast toward the player, darker back
  if (inEll(x, y, 56, 52, 15, 12)) {
    const t = 1.05 - (x - 42) / 40 - (y - 42) / 48;
    return hit(ramp(t, x, y), P_BODY);
  }
  // tail fan
  if (x > 70 && x < 84 && y > 56 && y < 66 && y > 56 + (x - 70) * 0.2) return hit(x % 3 < 1 ? G0 : G1, P_TAIL);
  // standing leg with a backward-bending knee, and the tucked leg
  const legs: Array<[number, number, number, number]> = [[54, 62, 55, 75], [55, 75, 53, 89], [60, 62, 66, 69], [66, 69, 61, 72]];
  for (const [ax, ay, ex, ey] of legs) {
    const [d] = seg(x, y, ax, ay, ex, ey);
    if (d < 1.1) return hit(x < (ax + ex) / 2 ? B1 : B0, P_LEG);
  }
  if (Math.abs(x - 55) < 1.5 && Math.abs(y - 75) < 1.5) return hit(B0, P_LEG); // knee joint
  // toes splayed on the wet stone
  if (y >= 89 && y < 90.5 && x > 45 && x < 61) return hit(B0, P_LEG);
  return null;
}

/** The floating tide ruler: 16 cells, the live window lit gold, the midpoint marked. */
function drawRuler(g: Grid, parts: Uint8Array, p: SagePose, oy: number): void {
  const lo = p.lo ?? 0, hi = p.hi ?? RULER_CELLS;
  const mid = lo < hi ? sageMid(lo, hi) : -1;
  const y0 = RULER_Y + oy;
  const x1 = RULER_X + RULER_CELLS * CELL_W;
  for (let y = y0 - 1; y <= y0 + 4; y++) for (let x = RULER_X - 1; x <= x1; x++) {
    const frameRow = y === y0 - 1 || y === y0 + 4, frameCol = x === RULER_X - 1 || x === x1;
    let c: number;
    if (frameRow || frameCol) c = LINE;
    else {
      const cell = Math.floor((x - RULER_X) / CELL_W), inCell = (x - RULER_X) % CELL_W;
      if (inCell === CELL_W - 1 && cell < RULER_CELLS - 1) c = WOOD; // divider
      else if (cell === mid && p.split) c = inCell === 0 && y > y0 ? CRACK : WHITE;
      else if (cell === mid) c = y === y0 + 3 ? GOLD : WHITE;
      else if (cell >= lo && cell < hi) c = y === y0 + 3 ? WOOD2 : GOLD;
      else c = y === y0 ? WOOD2 : WOOD;
    }
    g.set(x, y, c);
    if (y >= 0 && y < SIZE && x >= 0 && x < SIZE) parts[y * SIZE + x] = P_RULER;
  }
  // tick marks under every fourth cell
  for (let k = 0; k <= RULER_CELLS; k += 4) g.set(RULER_X + k * CELL_W - 1, y0 + 5, LINE);
}

/** The sounding line from the beak tip down to the lead weight over the midpoint. */
function drawLine(g: Grid, parts: Uint8Array, p: SagePose, ox: number, oy: number): void {
  const lo = p.lo ?? 0, hi = p.hi ?? RULER_CELLS;
  const [hx, hy] = headAt(p);
  const sx = Math.round(ox + hx - 21), sy = Math.round(oy + hy + 2);
  const mid = lo < hi ? sageMid(lo, hi) : Math.min(RULER_CELLS - 1, Math.max(0, lo));
  const wx = RULER_X + mid * CELL_W + 1;
  const restY = RULER_Y + oy - 9;
  const wy = p.slack ? GROUND - 3 : Math.round(restY + (p.drop ?? 0) * 5);
  // a gently sagging line (a straight drop when slack)
  const steps = 60;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = Math.round(sx + (wx - sx) * t);
    const sag = p.slack ? 0 : Math.sin(t * Math.PI) * 3;
    const y = Math.round(sy + (wy - 3 - sy) * t + sag);
    const j = y * SIZE + x;
    if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) continue;
    if (parts[j] === P_BEAK || parts[j] === P_HEAD || parts[j] === P_RULER) continue;
    g.set(x, y, (x + y) % 4 === 0 ? G1 : G3);
  }
  // lead weight: a teardrop sinker with a highlight
  for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) {
    const inside = y < 0 ? Math.abs(x) <= y + 3 : x * x + y * y <= 7;
    if (!inside) continue;
    const px = wx + x, py = wy + y;
    if (px < 0 || py < 0 || px >= SIZE || py >= SIZE) continue;
    const edge = y < 0 ? Math.abs(x) === y + 3 : x * x + y * y > 3.5;
    g.set(px, py, edge ? LINE : x < 0 && y <= 0 ? G3 : G1);
    parts[py * SIZE + px] = P_WEIGHT;
  }
}

export function drawSage(p: SagePose): Grid {
  const g = new Grid(SIZE, SIZE);
  const parts = new Uint8Array(SIZE * SIZE);
  const bob = p.bob ?? 0;
  const sink = p.sink ?? 0;
  const ox = 0, oy = Math.round(bob);

  // wet stone the heron stands on, and ripples in the shallows
  for (let y = -2; y <= 2; y++) for (let x = -14; x <= 14; x++)
    if ((x * x) / 196 + (y * y) / 4 <= 1) g.set(53 + x, GROUND + y, y < 0 ? G1 : G0);
  for (const [rx, ry, w] of [[30, GROUND + 3, 6], [76, GROUND + 3, 8]] as const)
    for (let x = -w; x <= w; x++) if (Math.abs(x) > 1) g.set(rx + x, ry, T1);

  for (let py = 0; py < SIZE; py++) for (let px = 0; px < SIZE; px++) {
    if (py > GROUND - sink + oy) continue;
    const h = sampleBird(px + 0.5 - ox, py + 0.5 - oy, p);
    if (!h) continue;
    g.set(px, py, h.c);
    parts[py * SIZE + px] = h.part;
  }
  // outlines: where a part meets one further back or empty space; the leg and crest are thin, skip them
  const lines: number[] = [];
  for (let py = 0; py < SIZE; py++) for (let px = 0; px < SIZE; px++) {
    const i = py * SIZE + px, part = parts[i];
    if (!part || part === P_LEG || part === P_CREST || part === P_STOLE) continue;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const qx = px + dx, qy = py + dy;
      const out = qx < 0 || qy < 0 || qx >= SIZE || qy >= SIZE;
      const q = out ? 0 : parts[qy * SIZE + qx];
      const behind = !q || (q < part && !(part === P_NECK && q === P_HEAD) && !(part === P_HEAD && q === P_NECK));
      if (behind && !(part === P_BODY && q === P_TAIL)) { lines.push(i); break; }
    }
  }
  for (const i of lines) g.d[i] = LINE;
  // outer outline around the silhouette (not on the ground row)
  for (let py = 1; py < GROUND - 2; py++) for (let px = 1; px < SIZE - 1; px++) {
    const i = py * SIZE + px;
    if (parts[i]) continue;
    const n = [parts[i - 1], parts[i + 1], parts[i - SIZE], parts[i + SIZE]];
    if (n.some((q) => q && q !== P_LEG && q !== P_CREST)) g.d[i] = LINE;
  }

  drawRuler(g, parts, p, Math.round(bob / 2));
  drawLine(g, parts, p, ox, oy);
  return p.white ? silhouette(g, WHITE) : g;
}

const frame = (grid: Grid, ox = 0, oy = 0, alpha = 1): Frame => ({ grid, ox, oy, alpha });

/** The idle loop's search windows: each frame halves the previous one, then the search restarts. */
export const SAGE_IDLE_WINDOWS: ReadonlyArray<readonly [number, number]> = [[0, 16], [8, 16], [8, 12], [10, 12]];

export function buildSage(): SpriteSheet {
  const P = (p: SagePose) => drawSage(p);
  const idle = SAGE_IDLE_WINDOWS.map(([lo, hi], i) =>
    frame(P({ lo, hi, bob: i === 2 ? -1 : 0, sway: i / 4, eyes: i === 3 ? "closed" : "open" })));
  const attack = [
    frame(P({ lo: 8, hi: 12, rear: 4, sway: 0.1, eyes: "wide" })), // rear back
    frame(P({ lo: 8, hi: 12, lean: -4, beakOpen: true, sway: 0.3, eyes: "wide", drop: 0.5 }), -2, 0), // stab
    frame(P({ lo: 8, hi: 12, lean: -7, beakOpen: true, sway: 0.5, eyes: "wide", drop: 1, split: true }), -5, 0), // split the mid
    frame(P({ lo: 10, hi: 12, lean: -2, sway: 0.7 }), -2, 0), // the window halves
  ];
  const hurt = [
    frame(P({ white: true, lo: 8, hi: 16 }), 3, 0),
    frame(P({ eyes: "closed", rear: 2, lean: 3, lo: 8, hi: 16, sway: 0.6, beakOpen: true }), 3, 1),
  ];
  const faint = [
    frame(P({ eyes: "x", lo: 11, hi: 12, sway: 0.2 })), // one cell left
    frame(P({ eyes: "x", lo: 12, hi: 12, slack: true, bob: 2, sink: 2 }), 0, 0, 0.9), // the window empties
    frame(P({ eyes: "x", lo: 12, hi: 11, slack: true, bob: 5, sink: 8, rear: -3 }), 0, 0, 0.7),
    frame(P({ eyes: "x", lo: 12, hi: 11, slack: true, bob: 9, sink: 18, rear: -5 }), 0, 0, 0.4),
    frame(P({ eyes: "x", lo: 12, hi: 11, slack: true, bob: 14, sink: 30, rear: -6 }), 0, 0, 0.12),
  ];
  return {
    w: SIZE, h: SIZE, palette: SAGE_PALETTE,
    anims: { idle, attack, hurt, faint },
    frameMs: { idle: 420, attack: 120, hurt: 120, faint: 220 },
  };
}

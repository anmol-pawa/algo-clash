import { Frame, Grid, SpriteSheet, shade, silhouette } from "./grid";

// Cogsorter Automaton (96x96 gym boss of the Sorting Steppes, front view facing the player on the left). A
// brass clockwork giant with a sorting engine behind a window in its chest: six rods of different lengths.
// The rods are the sprite's algorithm, and every state comes from running it (insertionStates, partition):
//   idle   = insertion sort, one insertion per frame; the sorted prefix glows teal, the key just placed is white
//   attack = a quicksort partition; the hammer falls as the pivot lands in its final slot
//   faint  = the rods fall out of order and drop, the mainspring stops and the giant folds onto its boots
const LINE = 1, B0 = 2, B1 = 3, B2 = 4, B3 = 5; // brass ramp (dark -> light)
const I0 = 6, I1 = 7, I2 = 8; // iron
const C0 = 9, C1 = 10; // copper
const T0 = 11, T1 = 12; // teal glow
const WHITE = 13, AMBER = 14, RED = 15;

export const COGSORTER_PALETTE = [
  "", "#1c1420", "#5c3a1e", "#96642a", "#cf9a3c", "#f6d884",
  "#343246", "#5d6078", "#a3abc0",
  "#8a3a24", "#d06a3a",
  "#14595c", "#4fd6bc",
  "#ffffff", "#ffb52e", "#ff5a5f",
];

const SIZE = 96;
const GROUND = 91;
const BRASS = [B0, B1, B2, B3];
const IRON = [I0, I1, I2];
const COPPER = [C0, C0, C1, C1];

/** Chest window: six 3px rods with 1px gaps, standing on ROD_BASE when the body is not offset. */
export const ROD_X = 33;
export const ROD_PITCH = 4;
export const ROD_BASE = 59;
export const ROD_UNIT = 3; // px of height per unit of value
export const ROD_COLOURS = { key: WHITE, done: T1, waiting: B2, high: C1 } as const;
export type RodState = keyof typeof ROD_COLOURS;
export interface Rods { values: readonly number[]; states: readonly RodState[] }

/** Rods before the sort and after each insertion of insertion sort. */
export function insertionStates(input: readonly number[]): Rods[] {
  const a = [...input];
  const out: Rods[] = [{ values: [...a], states: a.map(() => "waiting") }];
  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let j = i;
    for (; j > 0 && a[j - 1] > key; j--) a[j] = a[j - 1];
    a[j] = key;
    out.push({ values: [...a], states: a.map((_, k) => (k === j ? "key" : k <= i ? "done" : "waiting")) });
  }
  return out;
}

/** Lomuto partition around the last rod: the rods before it, and after the pivot reaches its final slot. */
export function partitionStates(input: readonly number[]): [Rods, Rods] {
  const a = [...input];
  const last = a.length - 1, pivot = a[last];
  const before: Rods = { values: [...a], states: a.map((_, k) => (k === last ? "key" : "waiting")) };
  let slot = 0;
  for (let i = 0; i < last; i++) if (a[i] < pivot) { [a[slot], a[i]] = [a[i], a[slot]]; slot++; }
  [a[slot], a[last]] = [a[last], a[slot]];
  return [before, { values: a, states: a.map((_, k) => (k === slot ? "key" : k < slot ? "done" : "high")) }];
}

type Pt = readonly [number, number];

export interface CogsorterPose {
  bob?: number; // vertical offset of everything above the boots (positive = the legs compress)
  lean?: number; // head shift toward the player (negative = left)
  headDrop?: number; // the head sinks into the collar
  cog?: number; // rotation of the back cog in teeth (0..1 is one tooth)
  eye?: "on" | "blink" | "wide" | "x" | "off";
  hammer?: { elbow: Pt; hand: Pt; angle?: number }; // near arm; angle turns the mallet head (radians)
  claw?: { elbow: Pt; hand: Pt; open?: boolean }; // far arm
  rods?: Rods;
  rodDrop?: number; // the rods fall behind the sill by this many px
  impact?: boolean; // sparks where the hammer lands
  steam?: number; // 0 = none, otherwise the puff's stage 1..3
  crack?: boolean; // the chest glass is broken
  white?: boolean;
}

const REST_HAMMER = { elbow: [14, 53], hand: [15, 62], angle: 0 } as const;
const REST_CLAW = { elbow: [84, 53], hand: [82, 67], open: true } as const;
const REST_RODS: Rods = insertionStates([4, 2, 6, 1, 5, 3])[0];

/** Paint a shape and its 1px outline: `f` returns a colour inside the shape and 0 outside it. */
function stamp(g: Grid, x0: number, y0: number, x1: number, y1: number, f: (x: number, y: number) => number): void {
  const inside = (x: number, y: number): boolean => f(x, y) !== 0;
  for (let y = Math.floor(y0) - 1; y <= y1 + 1; y++) for (let x = Math.floor(x0) - 1; x <= x1 + 1; x++) {
    if (y > GROUND) continue;
    const c = f(x, y);
    if (c) g.set(x, y, c);
    else if (inside(x - 1, y) || inside(x + 1, y) || inside(x, y - 1) || inside(x, y + 1)) g.set(x, y, LINE);
  }
}

const pick = (ramp: readonly number[], t: number, x: number, y: number): number => ramp[shade(t, x, y, ramp.length)];

/** A ball lit from the upper left. */
function ball(g: Grid, cx: number, cy: number, r: number, ramp: readonly number[]): void {
  stamp(g, cx - r, cy - r, cx + r, cy + r, (x, y) => {
    const dx = (x - cx) / r, dy = (y - cy) / r;
    return Math.hypot(x - cx, y - cy) <= r - 0.2 ? pick(ramp, 0.55 - dx * 0.35 - dy * 0.42, x, y) : 0;
  });
}

/** A tube from a to b, lit on its upper-left side, with an optional ribbed (hose) texture. */
function tube(g: Grid, a: Pt, b: Pt, r: number, ramp: readonly number[], ribbed = false): void {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
  const sign = -dy + dx > 0 ? 1 : -1; // which side of the tube faces the light
  stamp(g, Math.min(a[0], b[0]) - r, Math.min(a[1], b[1]) - r, Math.max(a[0], b[0]) + r, Math.max(a[1], b[1]) + r, (x, y) => {
    const along = Math.max(0, Math.min(len, ((x - a[0]) * dx + (y - a[1]) * dy) / len));
    const px = x - a[0] - (dx / len) * along, py = y - a[1] - (dy / len) * along;
    if (px * px + py * py > r * r) return 0;
    const side = ((px * -dy + py * dx) / len / r) * -sign;
    return pick(ramp, 0.5 + side * 0.42 - (ribbed && Math.floor(along) % 3 === 0 ? 0.3 : 0), x, y);
  });
}

/** The great cog behind the shoulders, with square teeth and spokes. */
function drawCog(g: Grid, cx: number, cy: number, r: number, teeth: number, turn: number): void {
  stamp(g, cx - r - 4, cy - r - 4, cx + r + 4, cy + r + 4, (x, y) => {
    const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
    const a = ((Math.atan2(dy, dx) / (Math.PI * 2)) * teeth + turn + teeth * 2) % 1;
    if (d > r + 4 || (d > r && (a < 0.24 || a > 0.76))) return 0;
    if ((d > r - 1.2 && d <= r) || (d > r - 6 && d < r - 4.8)) return C0; // rim and groove
    if (d < r - 6 && (a + 0.5) % 1 < 0.12) return C0; // spokes
    return pick(COPPER, 0.52 - dx / 60 - dy / 45, x, y);
  });
}

function drawBoot(g: Grid, hip: Pt, x: number): void {
  tube(g, hip, [x, GROUND - 9], 4, IRON, true);
  ball(g, x, GROUND - 11, 5, BRASS); // ankle joint
  stamp(g, x - 11, GROUND - 9, x + 8, GROUND, (px, py) => {
    const top = GROUND - 8 + Math.max(0, x - 3 - px) * 0.55; // the toe cap slopes toward the player
    if (px < x - 11 || px > x + 7 || py < top || py > GROUND) return 0;
    if (py >= GROUND - 1) return I0;
    return px < x - 5 ? pick(IRON, 0.85 - (py - top) / 9, px, py) : pick(BRASS, 0.72 - (px - x) / 28 - (py - GROUND + 8) / 13, px, py);
  });
}

/** The mallet: a handle through the fist and an iron head with flared copper faces, turned by `angle`. */
function drawHammer(g: Grid, hand: Pt, angle: number): void {
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const [hx, hy] = hand;
  const along = (v: number): Pt => [hx - v * sin, hy + v * cos];
  tube(g, along(-8), along(9), 1.6, COPPER);
  stamp(g, hx - 21, hy - 21, hx + 21, hy + 21, (x, y) => {
    const u = Math.abs((x - hx) * cos + (y - hy) * sin), v = -(x - hx) * sin + (y - hy) * cos - 12;
    if (u > 12 || Math.abs(v) > (u > 8 ? 6.5 : 4.5)) return 0;
    const t = 0.62 - (x - hx) / 34 - (y - along(12)[1]) / 16;
    if (Math.abs(u - 8) < 0.7) return LINE;
    return u > 8 ? pick(COPPER, t, x, y) : pick(IRON, t, x, y);
  });
  ball(g, hx, hy, 4, BRASS);
}

function drawClaw(g: Grid, hand: Pt, open: boolean): void {
  const [hx, hy] = hand, spread = open ? 5 : 2.5;
  for (const s of [-1, 1]) {
    tube(g, [hx + s * 2, hy + 2], [hx + s * spread, hy + 7], 2, IRON);
    tube(g, [hx + s * spread, hy + 7], [hx + s * (spread - 2.5), hy + 13], 1.6, IRON);
  }
  ball(g, hx, hy, 4, BRASS);
}

function drawTorso(g: Grid, oy: number, p: CogsorterPose): void {
  const cx = 46, cy = 48 + oy;
  // boiler: a rounded barrel (superellipse) with riveted copper hoops
  stamp(g, cx - 23, cy - 21, cx + 23, cy + 21, (x, y) => {
    const dx = (x - cx) / 22.5, dy = (y - cy) / 20.5;
    if (Math.abs(dx) ** 3 + Math.abs(dy) ** 3 > 1) return 0;
    if (Math.abs(y - cy + 15) < 1.5 || Math.abs(y - cy - 16) < 1.5) return (x - cx + 60) % 5 === 0 ? B3 : dx < 0.1 ? C1 : C0;
    return pick(BRASS, 0.62 - dx * 0.42 - dy * 0.3, x, y);
  });
  // window frame, dark glass, then the rods
  const x0 = ROD_X - 2, x1 = ROD_X + ROD_PITCH * 6, base = ROD_BASE + oy, top = base - ROD_UNIT * 6 - 2;
  stamp(g, x0 - 2, top - 2, x1 + 2, base + 3, (x, y) => {
    if (x < x0 - 2 || x > x1 + 1 || y < top - 2 || y > base + 2) return 0;
    if ((x === x0 - 2 || x === x1 + 1) && (y === top - 2 || y === base + 2)) return 0;
    return x < x0 || y < top ? I2 : x > x1 - 1 || y > base ? I1 : LINE;
  });
  const { values, states } = p.rods ?? REST_RODS;
  values.forEach((v, k) => {
    const c = ROD_COLOURS[states[k]];
    const h = v * ROD_UNIT - (p.rodDrop ?? 0);
    for (let j = 0; j < h; j++) for (let i = 0; i < 3; i++) {
      const dark = c === WHITE ? AMBER : c === T1 ? T0 : c === C1 ? C0 : B1;
      g.set(ROD_X + k * ROD_PITCH + i, base - j, i === 2 && j < h - 1 ? dark : c);
    }
  });
  if (p.crack) for (const [x, y] of [[34, 0], [35, 1], [36, 2], [36, 3], [37, 4], [39, 5], [38, 6], [40, 6], [41, 7], [42, 8], [37, 8], [36, 9], [43, 10]])
    g.set(x, top + y, WHITE);
}

function drawHead(g: Grid, oy: number, p: CogsorterPose): void {
  const cx = 42 + (p.lean ?? 0), cy = 17 + oy + (p.headDrop ?? 0);
  // whistle on the back of the dome, then the collar
  tube(g, [cx + 9, cy - 4], [cx + 12, cy - 11], 1.6, COPPER);
  stamp(g, cx + 9, cy - 15, cx + 15, cy - 11, (x, y) => (x >= cx + 9 && x <= cx + 15 && y >= cy - 14 && y <= cy - 12 ? (x < cx + 12 ? C1 : C0) : 0));
  stamp(g, cx - 9, cy + 8, cx + 11, cy + 13, (x, y) =>
    x >= cx - 8 && x <= cx + 10 && y >= cy + 8 && y <= cy + 12 ? pick(IRON, (x - cx + 60) % 4 === 0 ? 0.1 : 0.75 - (x - cx) / 26, x, y) : 0);
  // dome
  stamp(g, cx - 13, cy - 11, cx + 13, cy + 10, (x, y) => {
    const dx = (x - cx) / 12.5, dy = (y - cy) / (y < cy ? 10.5 : 14);
    if (dx * dx + dy * dy > 1 || y > cy + 8) return 0;
    return pick(BRASS, 0.64 - dx * 0.4 - dy * 0.38, x, y);
  });
  // riveted brow plate and jaw grille
  for (let x = cx - 11; x <= cx + 10; x++) g.set(x, cy - 5, x % 4 === 0 ? B3 : B0);
  for (let y = cy + 5; y <= cy + 7; y++) for (let x = cx - 9; x <= cx + 4; x++) g.set(x, y, (x - cx + 60) % 3 === 0 ? B1 : LINE);
  // one big lens toward the player and a small one beside it
  const eye = p.eye ?? "on";
  for (const [ex, ey, r] of [[cx - 5, cy, 4.3], [cx + 5, cy - 0.5, 2.6]] as const) {
    stamp(g, ex - r, ey - r, ex + r, ey + r, (x, y) => {
      const dx = x - ex, dy = y - ey, d = Math.hypot(dx, dy);
      if (d > r) return 0;
      if (d > r - 1) return dx + dy < 0 ? I2 : I1;
      if (eye === "blink") return Math.abs(dy) < 1 ? LINE : B1;
      if (eye === "off") return I0;
      if (eye === "x") return Math.abs(Math.abs(dx) - Math.abs(dy)) < 0.6 ? RED : LINE;
      const hot = eye === "wide";
      if (dx < 0 && dy < 0 && d < r - 1.4) return WHITE;
      return d < r - 2.2 ? (hot ? AMBER : T1) : hot ? RED : T0;
    });
  }
}

function drawSteam(g: Grid, x: number, y: number, stage: number): void {
  for (const [dx, dy, r] of [[0, 0, 2], [3, -3, 2.5], [7, -4, 1.5]] as const) {
    const cx = x + dx + stage, cy = y + dy - stage, rr = r + stage * 0.4;
    for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) {
      if (i * i + j * j > rr * rr || (stage > 2 && (i + j) & 1)) continue;
      g.set(Math.round(cx) + i, Math.round(cy) + j, i + j > 1 ? I2 : WHITE);
    }
  }
}

export function drawCogsorter(p: CogsorterPose): Grid {
  const g = new Grid(SIZE, SIZE);
  const oy = Math.round(p.bob ?? 0);
  const at = (q: Pt): Pt => [q[0], q[1] + oy];
  const hammer = p.hammer ?? REST_HAMMER, claw = p.claw ?? REST_CLAW;

  drawCog(g, 58, 32 + oy, 21, 14, p.cog ?? 0);
  // far arm, legs, body, head, near arm (back to front)
  tube(g, at([69, 40]), at(claw.elbow), 3.5, IRON, true);
  tube(g, at(claw.elbow), at(claw.hand), 3.2, BRASS);
  ball(g, claw.elbow[0], claw.elbow[1] + oy, 4, BRASS);
  drawClaw(g, at(claw.hand), claw.open ?? false);
  drawBoot(g, at([58, 66]), 61);
  drawBoot(g, at([37, 66]), 36);
  drawTorso(g, oy, p);
  ball(g, 69, 38 + oy, 6, BRASS);
  drawHead(g, oy, p);
  tube(g, at([23, 40]), at(hammer.elbow), 4, IRON, true);
  tube(g, at(hammer.elbow), at(hammer.hand), 3.8, BRASS);
  ball(g, hammer.elbow[0], hammer.elbow[1] + oy, 4.5, BRASS);
  drawHammer(g, at(hammer.hand), hammer.angle ?? 0);
  ball(g, 23, 38 + oy, 7.5, BRASS);
  ball(g, 23, 38 + oy, 2.5, COPPER); // shoulder bolt

  if (p.steam) drawSteam(g, 54 + (p.lean ?? 0), 2 + oy + (p.headDrop ?? 0) + 4, p.steam);
  if (p.impact) for (const [dx, dy, c] of [[-14, -2, AMBER], [-13, -5, WHITE], [-11, -9, AMBER], [14, -3, WHITE], [15, -7, AMBER], [13, -11, AMBER], [-15, -8, RED], [17, -2, RED]] as const) {
    const x = Math.round(hammer.hand[0]) + dx, y = GROUND + dy;
    for (const [i, j] of [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1]]) g.set(x + i, y + j, c);
  }
  return p.white ? silhouette(g, WHITE) : g;
}

const frame = (grid: Grid, ox = 0, oy = 0, alpha = 1): Frame => ({ grid, ox, oy, alpha });

/** The rods of the idle loop, one frame per insertion. */
export const COGSORTER_IDLE_RODS = insertionStates([4, 2, 6, 1, 5, 3]);
/** The rods before and after the attack's partition. */
export const COGSORTER_ATTACK_RODS = partitionStates([5, 1, 6, 2, 4, 3]);

export function buildCogsorter(): SpriteSheet {
  const P = drawCogsorter;
  const idle = COGSORTER_IDLE_RODS.map((rods, i) => frame(P({
    rods, cog: i / 6, bob: [0, 0, 1, 1, 1, 0][i], eye: i === 4 ? "blink" : "on",
    claw: { ...REST_CLAW, open: i % 2 === 0 }, steam: i > 2 ? i - 2 : 0,
  })));
  const [before, after] = COGSORTER_ATTACK_RODS;
  const attack = [
    frame(P({ rods: before, cog: 0.2, bob: 2, lean: 1, eye: "wide", hammer: { elbow: [13, 34], hand: [22, 26], angle: 2.6 } }), 2, 0), // wind up
    frame(P({ rods: before, cog: 0.5, bob: -1, eye: "wide", hammer: { elbow: [14, 27], hand: [16, 21], angle: 3.14 }, steam: 1 }), 0, 0), // overhead
    frame(P({ rods: after, cog: 0.9, bob: 3, lean: -3, eye: "wide", hammer: { elbow: [14, 58], hand: [22, 69], angle: 0 }, impact: true, steam: 2 }), -5, 0), // slam
    frame(P({ rods: after, cog: 1.1, bob: 1, lean: -1, steam: 3 }), -2, 0), // recover
  ];
  const sorted = COGSORTER_IDLE_RODS[COGSORTER_IDLE_RODS.length - 1].values;
  const jammed: Rods = { values: [...sorted].reverse(), states: sorted.map(() => "high") };
  const spread = { hammer: { elbow: [11, 48], hand: [20, 57], angle: 0.35 }, claw: { elbow: [84, 47], hand: [84, 59], open: true } } as const;
  const hurt = [
    frame(P({ ...spread, white: true, lean: 3 }), 3, 0),
    frame(P({ ...spread, rods: jammed, lean: 3, headDrop: 1, eye: "x", cog: 0.4, crack: true, steam: 1 }), 3, 0),
    frame(P({ rods: jammed, lean: 1, eye: "blink", cog: 0.3, crack: true, steam: 2 }), 2, 0),
  ];
  const limp = (y: number) => ({ hammer: { elbow: [14, 54], hand: [15, 62 - y / 2], angle: 0.1 }, claw: { elbow: [84, 54], hand: [81, 68 - y], open: false } } as const);
  const down = { rods: jammed, crack: true, cog: 0.5 };
  const faint = [
    frame(P({ ...down, eye: "x", bob: 1, headDrop: 1, steam: 1 })),
    frame(P({ ...down, ...limp(3), eye: "x", bob: 4, headDrop: 3, lean: -1, rodDrop: 5, steam: 2 })),
    frame(P({ ...down, ...limp(7), eye: "off", bob: 9, headDrop: 5, lean: -2, rodDrop: 11, steam: 3 }), 0, 0, 0.85),
    frame(P({ ...down, ...limp(10), eye: "off", bob: 13, headDrop: 7, lean: -3, rodDrop: 18 }), 0, 0, 0.5),
    frame(P({ ...down, ...limp(12), eye: "off", bob: 15, headDrop: 8, lean: -3, rodDrop: 18 }), 0, 0, 0.12),
  ];
  return {
    w: SIZE, h: SIZE, palette: COGSORTER_PALETTE,
    anims: { idle, attack, hurt, faint },
    frameMs: { idle: 360, attack: 130, hurt: 120, faint: 240 },
  };
}

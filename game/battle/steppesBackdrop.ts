// Sorting Steppes battle and gym backdrop (logical 240x135, see backdrop.ts for the shared layout).
import { GYM_PLATFORMS, LH, LW, PLATFORMS, ellipseFill, rect } from "./backdrop";

/** Heights of the standing stones before the sort: a permutation of 1..10. */
export const STONE_INPUT: readonly number[] = [4, 9, 2, 7, 10, 1, 6, 3, 8, 5];
export const STONE_X = 86;
export const STONE_PITCH = 4;
export const STONE_UNIT = 4;
export const STONE_BASE = 71;
export const STONE_COLOURS = { heap: "#c4502e", root: "#ffffff", sorted: "#4fd6bc", waiting: "#857a94" } as const;

export interface HeapState {
  values: readonly number[];
  /** values[0, heap) is a max-heap and values[heap, n) is the sorted suffix; null before heapify. */
  heap: number | null;
}

/** Heap sort: the input, the array after bottom-up heapify, then the array after each extraction of the max. */
export function heapSortStates(input: readonly number[]): HeapState[] {
  const a = [...input];
  const siftDown = (root: number, size: number) => {
    for (;;) {
      let child = 2 * root + 1;
      if (child >= size) return;
      if (child + 1 < size && a[child + 1] > a[child]) child++;
      if (a[root] >= a[child]) return;
      [a[root], a[child]] = [a[child], a[root]];
      root = child;
    }
  };
  const out: HeapState[] = [{ values: [...a], heap: null }];
  for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) siftDown(i, a.length);
  out.push({ values: [...a], heap: a.length });
  for (let size = a.length - 1; size > 0; size--) {
    [a[0], a[size]] = [a[size], a[0]];
    siftDown(0, size);
    out.push({ values: [...a], heap: size });
  }
  return out;
}

const STONE_STATES = heapSortStates(STONE_INPUT);
export const STONE_STEP_MS = 650;

/** The stones' state at `time`: one heap-sort step per beat, then three beats of rest on the sorted row. */
export function stoneState(time: number): HeapState {
  const beat = Math.floor(time / STONE_STEP_MS) % (STONE_STATES.length + 3);
  return STONE_STATES[Math.min(beat, STONE_STATES.length - 1)];
}

const SKY = ["#40406f", "#554a80", "#70568c", "#8f6591", "#b5788c", "#d99080", "#f0b078", "#f8cd88", "#fce4ae"];

function mesaColumn(c: CanvasRenderingContext2D, x: number, top: number, base: number, cols: readonly [string, string, string], cleft: boolean, lit: boolean) {
  rect(c, cleft ? cols[0] : lit ? cols[2] : cols[1], x, top, 1, base - top);
}

/** A toothed wheel turned by `angle`; `rim` and `body` colour the teeth and the disc. */
function cog(c: CanvasRenderingContext2D, cx: number, cy: number, r: number, teeth: number, angle: number, rim: string, body: string, hole: string) {
  for (let k = 0; k < teeth; k++) {
    const a = angle + (k * 2 * Math.PI) / teeth;
    rect(c, rim, Math.round(cx + Math.cos(a) * (r + 1)) - 2, Math.round(cy + Math.sin(a) * (r + 1)) - 2, 4, 4);
  }
  ellipseFill(c, rim, cx, cy, r, r);
  ellipseFill(c, body, cx, cy, r - 2, r - 2);
  for (let k = 0; k < 4; k++) {
    const a = angle + (k * Math.PI) / 2;
    for (let d = 3; d < r - 2; d++) rect(c, rim, Math.round(cx + Math.cos(a) * d), Math.round(cy + Math.sin(a) * d), 2, 2);
  }
  ellipseFill(c, hole, cx, cy, 3, 3);
}

/**
 * Sorting Steppes battle scene: late sun from the left over golden grassland, far mesas, felt tents and a
 * windmill, and a caravan on the horizon. A plum-dark mesa fills the right side, so the brass Cogsorter
 * Automaton stands out against it. Ten standing stones in the middle run a real heap sort (`heapSortStates`):
 * grey stones wait, red stones are the heap with its root lit white, and teal stones have reached their final
 * place. `gym` uses the lower ledges and opens the Automaton's clockworks in the mesa face.
 */
export function drawSteppesBackdrop(c: CanvasRenderingContext2D, time: number, gym = false): void {
  SKY.forEach((b, i) => rect(c, b, 0, i * 8, LW, 8));
  // the low sun with a soft halo: the light source for the whole scene
  ellipseFill(c, "#fbd898", 34, 46, 15, 14);
  ellipseFill(c, "#fff0c4", 34, 46, 11, 10);
  ellipseFill(c, "#ffffff", 34, 46, 7, 7);
  // long evening clouds, lit from below
  const drift = (time / 420) % (LW + 80);
  for (const [k, y, w] of [[10, 9, 44], [104, 19, 34], [190, 13, 52], [250, 28, 30]] as const) {
    const x = Math.round(((k + drift) % (LW + 80)) - 60);
    rect(c, "#a87a9c", x + 4, y - 1, w - 12, 1);
    rect(c, "#c98a98", x, y, w, 2);
    rect(c, "#f4b48c", x + 3, y + 2, w - 8, 1);
  }
  // two hawks circling
  for (const [ox, oy, ph] of [[74, 20, 0], [104, 30, 2.4]] as const) {
    const a = time / 1900 + ph;
    const x = Math.round(ox + Math.cos(a) * 12), y = Math.round(oy + Math.sin(a) * 4);
    const up = Math.floor(time / 340 + ph) % 3 === 0 ? 1 : 0;
    rect(c, "#2c1e34", x - 3, y - up, 3, 1);
    rect(c, "#2c1e34", x, y, 1, 1);
    rect(c, "#2c1e34", x + 1, y - up, 3, 1);
  }
  // far mesas, hazed by the light: flat tops with stepped shoulders
  for (const [x0, w, top] of [[-6, 24, 52], [52, 34, 48], [84, 20, 56], [112, 26, 50]] as const) {
    for (let x = 0; x < w; x++) {
      const edge = Math.min(x, w - 1 - x);
      mesaColumn(c, x0 + x, top + (edge < 2 ? 9 : edge < 5 ? 4 : 0), 74, ["#b0685c", "#c47a62", "#e09a70"], x % 9 === 7, x < 4);
    }
    rect(c, "#d08a68", x0 + 5, top + 6, w - 10, 1);
  }
  // the near mesa: buttresses with dark clefts, sagging strata, a lit western edge and a grass lip
  for (let x = 124; x < LW; x++) {
    const d = x - 124;
    const top = 6 + (d < 4 ? 26 : d < 9 ? 14 : d < 16 ? 6 : 0) + Math.round(Math.sin(x / 9) * 1.4);
    mesaColumn(c, x, top, 82, ["#2c1c36", "#46294a", "#a0563e"], d % 17 === 14 || d % 17 === 15, d < 2 || (d >= 4 && d < 6) || (d >= 9 && d < 11));
    if (d % 17 < 2 && d > 16) rect(c, "#5c3652", x, top, 1, 82 - top);
    for (const [y, col] of [[24, "#5c3652"], [25, "#38213f"], [44, "#5c3652"], [45, "#38213f"], [63, "#38213f"]] as const) {
      const yy = y + Math.round(Math.sin(x / 13 + y) * 1.5);
      if (yy > top + 2 && d % 17 < 14) rect(c, col, x, yy, 1, 1);
    }
    rect(c, "#8a7a3c", x, top - 1, 1, 2);
    if (x % 5 === 0) rect(c, "#c4a848", x, top - 2, 1, 2);
  }
  if (gym) {
    // the clockworks: a dark opening in the mesa with two meshed iron wheels and a row of teal lamps
    rect(c, "#8a5a34", 146, 14, 90, 3);
    rect(c, "#d09a4a", 146, 14, 90, 1);
    rect(c, "#1a1226", 149, 17, 84, 65);
    for (const x of [146, 232] as const) {
      rect(c, "#5c3a2c", x, 17, 4, 65);
      rect(c, "#a06c3c", x, 17, 1, 65);
      for (let y = 22; y < 80; y += 12) rect(c, "#d09a4a", x + 1, y, 2, 2);
    }
    const turn = time / 1500;
    // 12 and 8 teeth: the small wheel turns 12/8 as fast, the other way
    cog(c, 188, 46, 17, 12, turn, "#3d3350", "#2a2140", "#1a1226");
    cog(c, 215, 38, 9, 8, -turn * 1.5 + Math.PI / 8, "#6a5a80", "#42365a", "#1a1226");
    for (let i = 0; i < 6; i++) {
      const on = Math.floor(time / 300) % 6 === i;
      rect(c, on ? "#b8fff0" : "#14595c", 156 + i * 13, 20, 4, 3);
      rect(c, on ? "#4fd6bc" : "#0d3a40", 156 + i * 13, 23, 4, 1);
    }
  }
  // the plain: a dusty far band, then golden grass with wind bands rolling to the right
  rect(c, "#caa258", 0, 72, LW, 6);
  rect(c, "#ecd08a", 0, 72, 124, 1);
  rect(c, "#d6b25a", 0, 78, LW, LH - 78);
  for (let y = 79; y < LH; y += 3) {
    const off = Math.round(time / (160 - y * 0.6)) + y * 11;
    for (let k = 0; k < 5; k++) rect(c, k % 2 ? "#e8cc7c" : "#c29a48", ((k * 53 + off) % (LW + 24)) - 24, y, 24 - k * 2, 1);
  }
  // the mesa's shadow lies over the grass on the right
  for (let i = 0; i < 7; i++) rect(c, i < 5 ? "#8e6c4c" : "#ab8650", 128 + i * 3, 80 + i, LW - 128 - i * 3, 1);
  // a caravan crosses the horizon in front of the far mesas: wagons in order of size
  const cx0 = Math.round((time / 150) % 190) - 60;
  for (let i = 0; i < 5; i++) {
    const h = 2 + i, x = cx0 + i * 10;
    if (x < 0 || x > 116) continue;
    rect(c, "#efe0c0", x, 72 - h, 6, h);
    rect(c, "#b09a80", x + 4, 72 - h, 2, h);
    rect(c, "#4c3024", x - 1, 72, 8, 1);
    rect(c, "#4c3024", x + 1, 73, 1, 1);
    rect(c, "#4c3024", x + 5, 73, 1, 1);
  }
  // felt tents and a windmill on the left
  for (const [tx, s] of [[4, 0], [66, 2]] as const) {
    ellipseFill(c, "#6a4a3c", tx + 9, 78, 10 - s, 9 - s);
    ellipseFill(c, "#efe0c0", tx + 9, 78, 9 - s, 8 - s);
    ellipseFill(c, "#c4ac90", tx + 13, 79, 4 - s, 6 - s);
    rect(c, "#efe0c0", tx + s, 78, 18 - s * 2, 7);
    rect(c, "#c4ac90", tx + 13, 78, 5 - s, 7);
    rect(c, "#c8443c", tx + s, 77, 18 - s * 2, 2);
    rect(c, "#4c3024", tx + 7, 80, 4, 5);
    rect(c, "#94703c", tx, 85, 21, 1);
  }
  rect(c, "#4c3024", 41, 58, 3, 28);
  rect(c, "#8a5a34", 41, 58, 1, 28);
  const spin = time / 900;
  for (let k = 0; k < 4; k++) {
    const a = spin + (k * Math.PI) / 2;
    for (let d = 2; d < 13; d++) {
      const x = 42 + Math.cos(a) * d, y = 58 + Math.sin(a) * d;
      rect(c, "#4c3024", Math.round(x), Math.round(y), 2, 2);
      if (d > 4) rect(c, k % 2 ? "#c8443c" : "#efe0c0", Math.round(x - Math.sin(a) * 2), Math.round(y + Math.cos(a) * 2), 2, 2);
    }
  }
  rect(c, "#d09a4a", 41, 57, 3, 3);
  // the standing stones on their dais, running a heap sort
  const w = STONE_INPUT.length * STONE_PITCH;
  rect(c, "#4c3024", STONE_X - 4, STONE_BASE, w + 7, 6);
  rect(c, "#b09a80", STONE_X - 3, STONE_BASE, w + 5, 4);
  rect(c, "#efe0c0", STONE_X - 3, STONE_BASE, w + 5, 1);
  rect(c, "#94703c", STONE_X - 2, STONE_BASE + 6, w + 9, 1);
  const st = stoneState(time);
  st.values.forEach((v, i) => {
    const x = STONE_X + i * STONE_PITCH, h = v * STONE_UNIT;
    const col = st.heap === null ? STONE_COLOURS.waiting
      : i >= st.heap || st.heap === 1 ? STONE_COLOURS.sorted
      : i === 0 ? STONE_COLOURS.root : STONE_COLOURS.heap;
    rect(c, "#2c1e34", x - 1, STONE_BASE - h - 1, STONE_PITCH + 1, h + 1);
    rect(c, col, x, STONE_BASE - h, STONE_PITCH - 1, h);
  });
  if (!gym) {
    // the wild foe's ledge is higher than the horizon, so it stands on an earthen knoll that rises from the plain
    const { cx, cy, rx } = PLATFORMS.foe;
    for (let x = cx - rx - 6; x < cx + rx + 6; x++) {
      const d = x - (cx - rx - 6), edge = Math.min(d, rx * 2 + 11 - d);
      const top = cy + Math.max(0, 14 - edge * 2), foot = 92 - Math.max(0, 5 - edge) + Math.round(Math.sin(x / 5));
      rect(c, d % 13 === 11 ? "#5e4230" : d < 16 ? "#c08a54" : d > rx * 2 - 8 ? "#74503a" : "#946a44", x, top, 1, foot - top);
      if (d % 13 < 9) rect(c, "#74503a", x, 78 + Math.round(Math.sin(x / 8)), 1, 1);
      rect(c, "#a88440", x, foot, 1, 1);
      if (x % 4 === 0) rect(c, "#e8cc7c", x, foot - 2, 1, 2);
    }
  }
  // tufts of feather grass and poppies, swaying; kept near the edges so the ledges stay clear
  for (let i = 0; i < 34; i++) {
    const x = (i * 71) % LW, y = 90 + ((i * 37) % 44);
    const lean = Math.sin(time / 600 + x / 18) > 0.2 ? 1 : 0;
    // a fan of three blades from one root, pale at the tips
    rect(c, "#94703c", x - 1, y, 4, 1);
    rect(c, "#a07c38", x, y - 2, 2, 2);
    rect(c, "#a07c38", x + lean, y - 5, 1, 3);
    rect(c, "#f4e0a0", x + lean, y - 7, 1, 2);
    rect(c, "#a07c38", x - 1, y - 3, 1, 1);
    rect(c, "#f4e0a0", x - 2 + lean, y - 4, 1, 1);
    rect(c, "#a07c38", x + 2, y - 3, 1, 1);
    rect(c, "#f4e0a0", x + 3 + lean, y - 5, 1, 2);
    if (i % 5 === 0) { rect(c, "#d84c42", x + 6, y - 4, 2, 2); rect(c, "#5c7038", x + 6, y - 2, 1, 3); }
  }
  const plats = gym ? GYM_PLATFORMS : PLATFORMS;
  for (const p of [plats.foe, plats.player]) {
    // a threshing floor of packed earth inside a toothed brass ring
    ellipseFill(c, "#4c3024", p.cx, p.cy + 3, p.rx, p.ry);
    for (let k = 0; k < 28; k++) {
      const a = (k * 2 * Math.PI) / 28;
      rect(c, Math.sin(a) > 0 ? "#8a5a34" : "#d09a4a", Math.round(p.cx + Math.cos(a) * (p.rx - 1)) - 2, Math.round(p.cy + Math.sin(a) * p.ry), 4, 2);
    }
    ellipseFill(c, "#b07c3c", p.cx, p.cy, p.rx - 1, p.ry - 1);
    ellipseFill(c, "#f0c870", p.cx, p.cy - 1, p.rx - 3, p.ry - 2);
    ellipseFill(c, "#a47a4c", p.cx, p.cy, p.rx - 5, p.ry - 3);
    ellipseFill(c, "#c79e6a", p.cx, p.cy, p.rx - 9, Math.max(1, p.ry - 4));
  }
}

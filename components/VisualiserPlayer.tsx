"use client";

import { useEffect, useState } from "react";
import type { ChainView, Frame, MarkKind, RangeView, StripView, Trace, TreeView } from "@/lib/visualiser/types";

const MARK_STYLE: Record<MarkKind, string> = {
  compare: "border-amber-300 bg-amber-400/30",
  swap: "border-rose-300 bg-rose-500/40",
  sorted: "border-emerald-400 bg-emerald-500/25",
  found: "border-emerald-300 bg-emerald-400/50",
  inWindow: "border-sky-300 bg-sky-500/30",
  key: "border-violet-300 bg-violet-500/35",
  no: "border-rose-400/60 bg-rose-950/60 text-rose-200/80",
  yes: "border-cyan-300 bg-cyan-600/35",
};

function Cells({ frame }: { frame: Frame }) {
  return (
    <div className="flex flex-wrap justify-center gap-1.5" role="list" aria-label="Array">
      {frame.array.map((v, i) => {
        const kind = [...frame.marks].reverse().find((m) => m.index === i)?.kind;
        const ptrs = frame.pointers.filter((p) => p.index === i).map((p) => p.label).join("·");
        return (
          <div key={i} role="listitem" className="flex flex-col items-center gap-0.5" aria-label={`index ${i} value ${v}${kind ? ` ${kind}` : ""}`}>
            <div className={`flex h-11 min-w-11 items-center justify-center border-2 px-1 font-mono text-base ${kind ? MARK_STYLE[kind] : "border-white/30"}`} data-mark={kind ?? ""}>{v}</div>
            <span className="text-[10px] opacity-60">{i}</span>
            <span className="h-4 font-display text-xs text-[var(--gold)]">{ptrs}</span>
          </div>
        );
      })}
    </div>
  );
}

const MARK_FILL: Record<MarkKind, [string, string]> = {
  compare: ["#fcd34d", "rgba(251,191,36,0.3)"],
  swap: ["#fda4af", "rgba(244,63,94,0.4)"],
  sorted: ["#34d399", "rgba(16,185,129,0.25)"],
  found: ["#6ee7b7", "rgba(52,211,153,0.5)"],
  inWindow: ["#7dd3fc", "rgba(14,165,233,0.3)"],
  key: ["#c4b5fd", "rgba(139,92,246,0.35)"],
  no: ["#fb7185", "rgba(76,5,25,0.6)"],
  yes: ["#67e8f9", "rgba(8,145,178,0.35)"],
};
const CW = 60; // column pitch
const BW = 40; // box: value part 28 + next part 12
const BH = 26;
const RH = 74; // row pitch: label band, box, curve room

/** Pointer diagram: two-part boxes [value | next], arrows for every next, labels for the named pointers. */
function Chain({ chain }: { chain: ChainView }) {
  const byId = new Map(chain.nodes.map((n) => [n.id, n]));
  const cols = Math.max(1, ...chain.nodes.map((n) => n.col + 1));
  const rows = Math.max(1, ...chain.nodes.map((n) => n.row + 1));
  const W = cols * CW + 32; // right padding so labels on the last box are not clipped
  const H = rows * RH;
  const bx = (col: number) => 6 + col * CW;
  const by = (r: number) => r * RH + 22;
  const nulls = chain.pointers.filter((p) => p.id === null).map((p) => p.label);
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="w-full overflow-x-auto" data-testid="vis-chain">
        {/* Scales to the panel (up to 1.5x on wide screens); never below 0.7x, past that the panel scrolls sideways. */}
        <svg className="mx-auto block" width="100%" style={{ maxWidth: W * 1.5, minWidth: W * 0.7 }} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Linked list: ${chain.nodes.map((n) => `${n.value} points to ${n.next === null ? "null" : byId.get(n.next)?.value}`).join(", ")}`}>
          <defs>
            <marker id="vis-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L8,4 L0,8 z" fill="#e5e7eb" />
            </marker>
          </defs>
          {chain.nodes.map((n) => {
            if (n.next === null) return null;
            const t = byId.get(n.next);
            if (!t) return null;
            const sx = bx(n.col) + BW - 6;
            const sy = by(n.row) + BH / 2;
            const tx = bx(t.col);
            const ty = by(t.row) + BH / 2;
            let d: string;
            if (t.row === n.row && t.col === n.col + 1) d = `M${sx},${sy} L${tx - 1},${ty}`;
            else if (t.row === n.row) {
              // Same row, not the right-hand neighbour: loop under the boxes so the arrow never crosses one.
              const ex = bx(t.col) + BW / 2;
              const dip = by(n.row) + BH + 14 + Math.min(14, Math.abs(t.col - n.col) * 3);
              d = `M${sx},${by(n.row) + BH} C${sx},${dip} ${ex},${dip} ${ex},${by(t.row) + BH + 1}`;
            } else d = `M${sx},${sy} C${sx + 26},${sy} ${tx - 26},${ty} ${tx - 1},${ty}`;
            return <path key={`e${n.id}`} d={d} fill="none" stroke="#e5e7eb" strokeWidth={1.6} markerEnd="url(#vis-arrow)" />;
          })}
          {chain.nodes.map((n) => {
            const [stroke, fill] = n.kind ? MARK_FILL[n.kind] : ["rgba(255,255,255,0.45)", "rgba(0,0,0,0.35)"];
            const x = bx(n.col);
            const y = by(n.row);
            const labels = chain.pointers.filter((p) => p.id === n.id).map((p) => p.label).join("·");
            return (
              <g key={`n${n.id}`} data-node={n.id} data-mark={n.kind ?? ""}>
                <rect x={x} y={y} width={BW} height={BH} fill={fill} stroke={stroke} strokeWidth={2} />
                <line x1={x + BW - 12} y1={y} x2={x + BW - 12} y2={y + BH} stroke={stroke} strokeWidth={1.5} />
                <text x={x + (BW - 12) / 2} y={y + BH / 2 + 5} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize={14} fill="#f9fafb">{n.value}</text>
                {n.next === null
                  ? <line x1={x + BW - 11} y1={y + BH - 1} x2={x + BW - 1} y2={y + 1} stroke="#f87171" strokeWidth={1.6} />
                  : <circle cx={x + BW - 6} cy={y + BH / 2} r={2.2} fill="#e5e7eb" />}
                {labels && <text x={x + BW / 2} y={y - 7} textAnchor="middle" fontSize={11} fill="var(--gold)" fontFamily="var(--font-display, monospace)">{labels}</text>}
              </g>
            );
          })}
        </svg>
      </div>
      {nulls.length > 0 && <p className="text-xs opacity-80" data-testid="vis-null">{nulls.join(", ")} = null</p>}
      <p className="text-[10px] opacity-60">Each box is [value | next]. A red slash is a null next.</p>
    </div>
  );
}

const TX = 40; // tree column pitch
const TY = 54; // tree row pitch
const NW = 34;
const NH = 20;

/** Recursion tree: one box per call, edges to its callees, value under each returned call, memo hits in violet. */
function Tree({ tree }: { tree: TreeView }) {
  const byId = new Map(tree.nodes.map((n) => [n.id, n]));
  const W = Math.max(1, tree.width) * TX + 8;
  const H = tree.depth * TY + 8;
  const cx = (x: number) => 4 + x * TX + TX / 2;
  const cy = (d: number) => 6 + d * TY + NH / 2;
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="w-full overflow-x-auto" data-testid="vis-tree">
        <svg className="mx-auto block" width="100%" style={{ maxWidth: W * 1.6, minWidth: Math.min(W, Math.max(340, W * 0.75)) }} viewBox={`0 0 ${W} ${H}`} role="img"
          aria-label={tree.heap ? `Heap as a tree, level by level: ${tree.nodes.map((n) => n.label).join(", ") || "empty"}` : `Recursion tree with ${tree.nodes.length} calls: ${tree.nodes.map((n) => `${n.label}${n.memo ? " memo hit" : ""}${n.value !== undefined ? ` returns ${n.value}` : " running"}`).join(", ")}`}>
          {tree.nodes.map((n) => {
            const p = n.parent === null ? undefined : byId.get(n.parent);
            if (!p) return null;
            return <line key={`e${n.id}`} x1={cx(p.x)} y1={cy(p.depth) + NH / 2 + (p.value !== undefined ? 13 : 0)} x2={cx(n.x)} y2={cy(n.depth) - NH / 2} stroke={n.memo ? "#c4b5fd" : "rgba(229,231,235,0.7)"} strokeWidth={1.4} strokeDasharray={n.memo ? "3 2" : undefined} />;
          })}
          {tree.nodes.map((n) => {
            const [stroke, fill] = n.kind ? MARK_FILL[n.kind] : ["rgba(255,255,255,0.45)", "rgba(0,0,0,0.35)"];
            const x = cx(n.x) - NW / 2;
            const y = cy(n.depth) - NH / 2;
            const focus = tree.focus === n.id;
            return (
              <g key={`n${n.id}`} data-tree-node={n.id} data-mark={n.kind ?? ""} data-memo={n.memo ? "1" : ""}>
                {focus && <rect x={x - 3} y={y - 3} width={NW + 6} height={NH + 6} fill="none" stroke="var(--gold)" strokeWidth={1.5} />}
                <rect x={x} y={y} width={NW} height={NH} fill={fill} stroke={stroke} strokeWidth={1.8} />
                <text x={cx(n.x)} y={y + NH / 2 + 4} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize={n.label.length > 4 ? 10 : 12} fill="#f9fafb">{n.label}</text>
                {n.value !== undefined && <text x={cx(n.x)} y={y + NH + 11} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize={10} fill={n.memo ? "#c4b5fd" : "#6ee7b7"}>={n.value}</text>}
              </g>
            );
          })}
        </svg>
      </div>
      <p className="text-center text-[10px] opacity-70">{tree.heap ? "The heap part of the array as a tree. No parent is smaller than its children once the heap is built." : "Amber: still running (on the stack). Green: returned, value below. Violet dashed: memo hit, no subtree."}</p>
    </div>
  );
}

/** Number line for a binary search on the answer: [min, lo) fails, [lo, hi) unknown, [hi, max] works, mid ticked. */
function RangeBar({ range }: { range: RangeView }) {
  const W = 320;
  const L = 14;
  const R = W - 14;
  const span = Math.max(1, range.max - range.min + 1);
  // Each candidate value owns one slot; x(v) is the left edge of its slot.
  const x = (v: number) => L + ((v - range.min) / span) * (R - L);
  const midColor = range.verdict === "yes" ? "#67e8f9" : range.verdict === "no" ? "#fb7185" : "#fcd34d";
  const ticks = [...new Set([range.min, range.lo, range.hi, range.max])];
  return (
    <div className="flex flex-col items-center gap-1" data-testid="vis-range">
      <svg className="block w-full max-w-xl" viewBox={`0 0 ${W} 64`} role="img"
        aria-label={`${range.label} range ${range.min} to ${range.max}: below ${range.lo} fails, ${range.hi} and above works${range.lo < range.hi ? `, ${range.lo} to ${range.hi - 1} unknown` : ""}${range.mid !== undefined ? `, probing ${range.mid}` : ""}`}>
        <rect x={L} y={22} width={R - L} height={14} fill="rgba(0,0,0,0.35)" stroke="rgba(255,255,255,0.45)" strokeWidth={1} />
        {range.lo > range.min && <rect x={x(range.min)} y={22} width={x(range.lo) - x(range.min)} height={14} fill="rgba(76,5,25,0.85)" stroke="#fb7185" strokeWidth={1} data-zone="no" />}
        <rect x={x(range.hi)} y={22} width={x(range.max + 1) - x(range.hi)} height={14} fill="rgba(8,145,178,0.55)" stroke="#67e8f9" strokeWidth={1} data-zone="yes" />
        {range.mid !== undefined && (
          <g data-zone="mid">
            <rect x={x(range.mid)} y={18} width={Math.max(2, x(range.mid + 1) - x(range.mid))} height={22} fill={midColor} />
            <text x={Math.min(R - 20, Math.max(L + 20, x(range.mid)))} y={12} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize={11} fill={midColor}>mid {range.mid}</text>
          </g>
        )}
        {ticks.map((t, k) => (
          <text key={t} x={Math.min(R, Math.max(L, x(t) + (t === range.max ? x(range.max + 1) - x(range.max) : 0)))} y={50 + (k % 2) * 11} textAnchor={t === range.max ? "end" : t === range.min ? "start" : "middle"} fontFamily="ui-monospace, monospace" fontSize={10} fill="#e5e7eb">
            {t === range.lo && t === range.hi ? `lo=hi ${t}` : t === range.lo ? `lo ${t}` : t === range.hi ? `hi ${t}` : t}
          </text>
        ))}
      </svg>
      <p className="text-center text-[10px] opacity-70">Red: known to fail. Grey: unknown. Cyan: known to work. The answer is the left edge of cyan.</p>
    </div>
  );
}

/** Compact indexed cells (counters, output array); they wrap, so 16 of them fit on a phone. */
function Strip({ strip }: { strip: StripView }) {
  return (
    <div className="flex flex-col gap-1" data-testid="vis-strip">
      <p className="text-xs uppercase opacity-70">{strip.label}</p>
      <div className="flex flex-wrap gap-1" role="list" aria-label={strip.label}>
        {strip.cells.map((c, i) => (
          <div key={i} role="listitem" className="flex flex-col items-center" aria-label={`${strip.heads[i]}: ${c || "empty"}`}>
            <span className="text-[10px] opacity-70">{strip.heads[i]}</span>
            <span className={`flex h-8 min-w-8 items-center justify-center border-2 px-1 font-mono text-sm ${i === strip.hot ? "border-amber-300 bg-amber-400/30" : "border-white/25"}`} data-hot={i === strip.hot ? "1" : ""}>{c}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Table({ frame }: { frame: Frame }) {
  if (!frame.table?.length) return null;
  return (
    <div className="flex flex-col gap-1" data-testid="vis-table" aria-label={frame.tableTitle ?? "Table"}>
      {frame.tableTitle && <p className="text-xs uppercase opacity-70">{frame.tableTitle}</p>}
      {frame.table.map((row) => (
        <div key={row.label} className={`flex min-h-9 flex-wrap items-center gap-1.5 border-2 px-2 py-1 font-mono text-sm ${row.hot ? "border-amber-300 bg-amber-400/20" : "border-white/20"}`} data-hot={row.hot ? "1" : ""}>
          <span className="w-24 shrink-0 text-xs opacity-70">{row.label}</span>
          {row.items.length === 0 ? <span className="opacity-40">empty</span> : row.items.map((it, n) => (
            <span key={n} className="flex items-center gap-1.5">{n > 0 && <span className="opacity-50">→</span>}<span className="border border-violet-300 bg-violet-500/30 px-1.5">{it}</span></span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Plays a precomputed Trace: step back/forward, autoplay, restart. Pure presentation. */
export default function VisualiserPlayer({ trace }: { trace: Trace }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = trace.frames.length - 1;
  const at = Math.min(step, last);
  useEffect(() => {
    if (!playing || at >= last) return;
    const t = setTimeout(() => setStep(at + 1), 650);
    return () => clearTimeout(t);
  }, [playing, at, last]);
  const frame = trace.frames[at]!;
  return (
    <section className="panel flex flex-col gap-3 p-3" data-testid="vis-player" aria-label="Visualiser">
      {frame.range && <RangeBar range={frame.range} />}
      {frame.tree && !frame.tree.heap ? <Tree tree={frame.tree} /> : frame.chain ? <Chain chain={frame.chain} /> : <Cells frame={frame} />}
      {trace.legend && <p className="text-center text-[10px] opacity-70" data-testid="vis-legend">{trace.legend}</p>}
      {frame.tree?.heap && <Tree tree={frame.tree} />}
      {frame.marks.some((m) => m.kind === "no" || m.kind === "yes") && (
        <p className="text-center text-[10px] opacity-70" data-testid="vis-bisect-legend">Red: proved &quot;no&quot; (left of lo). Cyan: proved &quot;yes&quot; (hi and right). Plain: still unknown. Amber: the probe.</p>
      )}
      {frame.strips?.map((s, i) => <Strip key={i} strip={s} />)}
      <Table frame={frame} />
      {frame.state && (
        <p className="flex flex-wrap justify-center gap-x-4 font-mono text-xs" data-testid="vis-state">
          {Object.entries(frame.state).map(([k, v]) => <span key={k} className="whitespace-nowrap">{k} = {v}</span>)}
        </p>
      )}
      <p className="min-h-12 text-sm leading-snug" data-testid="vis-note" aria-live="polite">{frame.note}</p>
      <div className="flex items-center gap-2">
        <button className="px-btn min-h-11 flex-1" disabled={at === 0} onClick={() => { setPlaying(false); setStep(at - 1); }} data-testid="vis-back">◀ Back</button>
        <button className="px-btn px-btn-primary min-h-11 flex-1" onClick={() => { if (at >= last) setStep(0); setPlaying((p) => !p); }} data-testid="vis-play">{playing && at < last ? "Pause" : at >= last ? "Replay" : "Play"}</button>
        <button className="px-btn min-h-11 flex-1" disabled={at >= last} onClick={() => { setPlaying(false); setStep(at + 1); }} data-testid="vis-next">Step ▶</button>
      </div>
      <p className="text-center text-xs opacity-70" data-testid="vis-count">Step {at + 1} of {trace.frames.length}</p>
    </section>
  );
}

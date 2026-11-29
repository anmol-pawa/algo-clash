import type { ChainNode, ChainView, Frame, MarkKind, Trace } from "./types";

/**
 * Linked-list pointer diagrams (CUR §6, Chainlink Caves). Each frame carries a `chain` view: every node with
 * its grid position and its `next` target, plus the named pointers (prev, curr, slow, fast, tail...). The
 * traces really rewire `next`, so the diagram is the state of the algorithm, not an illustration of it.
 */

type Ptrs = Record<string, number | null>;

const show = (p: number | null, nodes: readonly ChainNode[]): string => (p === null ? "null" : String(nodes[p].value));

function view(nodes: readonly ChainNode[], ptrs: Ptrs, marks: Record<number, MarkKind> = {}): ChainView {
  return {
    nodes: nodes.map((n) => ({ ...n, ...(marks[n.id] ? { kind: marks[n.id] } : {}) })),
    pointers: Object.entries(ptrs).map(([label, id]) => ({ label, id })),
  };
}

function frame(nodes: readonly ChainNode[], ptrs: Ptrs, note: string, marks: Record<number, MarkKind> = {}, extra: Record<string, string | number> = {}): Frame {
  const state: Record<string, string | number> = {};
  for (const [k, v] of Object.entries(ptrs)) state[k] = show(v, nodes);
  return { array: [], marks: [], pointers: [], note, chain: view(nodes, ptrs, marks), state: { ...state, ...extra } };
}

/** Values reached from `head` by following `next`, stopping after `limit` steps (guards against cycles). */
export function walk(nodes: readonly ChainNode[], head: number | null, limit = nodes.length): number[] {
  const out: number[] = [];
  for (let p = head; p !== null && out.length < limit; p = nodes[p].next) out.push(Number(nodes[p].value));
  return out;
}

function row(values: readonly number[], rowIndex = 0, firstId = 0, firstCol = 0): ChainNode[] {
  return values.map((value, i) => ({ id: firstId + i, value, row: rowIndex, col: firstCol + i, next: i + 1 < values.length ? firstId + i + 1 : null }));
}

/** In-place reversal with prev / curr / nxt. result = the values read from the new head. */
export function traceReverse(values: readonly number[]): Trace {
  const nodes = row(values);
  const frames: Frame[] = [];
  if (!nodes.length) {
    frames.push(frame(nodes, { head: null }, "Empty list: head is null, and reversing nothing gives nothing. The loop never runs."));
    return { frames, result: [] };
  }
  let prev: number | null = null;
  let curr: number | null = 0;
  frames.push(frame(nodes, { prev, curr }, "Start: prev = null, curr = head. Invariant: everything behind curr is already reversed and starts at prev."));
  while (curr !== null) {
    const nxt: number | null = nodes[curr].next;
    frames.push(frame(nodes, { prev, curr, nxt }, `Save nxt = curr->next (${show(nxt, nodes)}) first. The next line overwrites curr->next, and without nxt the rest of the list is lost.`, { [curr]: "compare" }));
    nodes[curr].next = prev;
    frames.push(frame(nodes, { prev, curr, nxt }, `Flip: curr->next = prev. Node ${nodes[curr].value} now points ${prev === null ? "to null: it will be the new tail" : `back to ${nodes[prev].value}`}.`, { [curr]: "swap" }));
    prev = curr;
    curr = nxt;
    frames.push(frame(nodes, { prev, curr }, curr === null ? "Advance: prev = curr, curr = nxt. curr is null, so every link has been flipped." : `Advance: prev = curr, curr = nxt. The reversed part now starts at ${nodes[prev].value}.`, { [prev]: "sorted" }));
  }
  const result = walk(nodes, prev);
  frames.push(frame(nodes, { head: prev }, `Return prev as the new head: ${result.join(" -> ")}. One pass, three pointers: O(n) time, O(1) extra space.`, Object.fromEntries(nodes.map((n) => [n.id, "sorted" as MarkKind]))));
  return { frames, result };
}

/**
 * Fast and slow runners (Floyd). `cycleAt` links the tail back to that index (-1 or out of range: no cycle).
 * No cycle: result = index of the middle node (the second middle when the length is even), or null when empty.
 * Cycle: result = index of the node where the cycle starts, found by the two-phase Floyd walk.
 */
export function traceFastSlow(values: readonly number[], cycleAt: number): Trace {
  const nodes = row(values);
  const frames: Frame[] = [];
  const n = nodes.length;
  const hasCycle = n > 0 && cycleAt >= 0 && cycleAt < n;
  if (hasCycle) nodes[n - 1].next = cycleAt;
  if (!n) {
    frames.push(frame(nodes, { head: null }, "Empty list: there is no middle and no cycle. Check head before touching head->next."));
    return { frames, result: null };
  }
  let slow = 0;
  let fast: number | null = 0;
  frames.push(frame(nodes, { slow, fast }, hasCycle
    ? `The tail links back to index ${cycleAt}, so following next never reaches null. slow moves 1 step, fast moves 2.`
    : "slow moves 1 step, fast moves 2. When fast runs off the end, slow has covered half the distance: the middle.", { 0: "compare" }));
  let step = 0;
  while (fast !== null && nodes[fast].next !== null) {
    slow = nodes[slow].next!;
    fast = nodes[nodes[fast].next!].next;
    step++;
    if (fast !== null && slow === fast) {
      frames.push(frame(nodes, { slow, fast }, `They meet at ${nodes[slow].value} after ${step} steps. Inside a loop fast gains one node per step, so it must land on slow: there is a cycle.`, { [slow]: "found" }, { step }));
      break;
    }
    frames.push(frame(nodes, { slow, fast }, fast === null
      ? `fast jumped past the tail to null; slow is at ${nodes[slow].value}.`
      : `Step ${step}: slow at ${nodes[slow].value}, fast at ${nodes[fast].value}. fast is always twice as far from head.`, { [slow]: "compare", ...(fast !== null ? { [fast]: "key" } : {}) }, { step }));
  }
  if (!(fast !== null && slow === fast && nodes[fast].next !== null)) {
    frames.push(frame(nodes, { slow }, `fast cannot take two more steps, so there is no cycle and slow is the middle: ${nodes[slow].value} (index ${slow}).${n % 2 === 0 ? " With an even length this loop stops on the second middle." : ""} O(n) time, O(1) space.`, { [slow]: "found" }));
    return { frames, result: slow };
  }
  // Phase 2: a + b = k*c, so a walker from head and a walker from the meeting point meet at the entry.
  let p = 0;
  let q = slow;
  frames.push(frame(nodes, { p, q }, "Phase 2: put p at head and q at the meeting point, both moving 1 step. The distance head-to-entry equals meeting-point-to-entry plus whole laps, so they arrive together.", { [p]: "compare", [q]: "key" }));
  while (p !== q) {
    p = nodes[p].next!;
    q = nodes[q].next!;
    frames.push(frame(nodes, { p, q }, p === q ? `p and q meet at ${nodes[p].value} (index ${p}): the cycle starts here.` : `p at ${nodes[p].value}, q at ${nodes[q].value}. Not equal yet: step both.`, p === q ? { [p]: "found" } : { [p]: "compare", [q]: "key" }));
  }
  frames.push(frame(nodes, { entry: p }, `Cycle entry: index ${p}. Two phases, each at most O(n) steps, and no visited set: O(1) extra space.`, { [p]: "found" }));
  return { frames, result: p };
}

/**
 * Merge two sorted lists with a dummy node. The first `firstLength` values (sorted) form list A, the rest
 * (sorted) form list B. Ties take from A, which keeps the merge stable. result = the merged values.
 */
export function traceMerge(values: readonly number[], firstLength: number): Trace {
  const k = Math.max(0, Math.min(values.length, Math.trunc(firstLength)));
  const a = values.slice(0, k).sort((x, y) => x - y);
  const b = values.slice(k).sort((x, y) => x - y);
  const nodes: ChainNode[] = [...row(a, 0, 0, 1), ...row(b, 2, a.length, 1)];
  const dummy = nodes.length;
  nodes.push({ id: dummy, value: "d", row: 1, col: 0, next: null });
  const frames: Frame[] = [];
  let pa: number | null = a.length ? 0 : null;
  let pb: number | null = b.length ? a.length : null;
  let tail = dummy;
  frames.push(frame(nodes, { a: pa, b: pb, tail }, `A = [${a.join(" ")}], B = [${b.join(" ")}]. A dummy node "d" gives tail somewhere to start, so the first pick needs no special case.`, { [dummy]: "key" }));
  while (pa !== null && pb !== null) {
    const takeA = Number(nodes[pa].value) <= Number(nodes[pb].value);
    const pick: number = takeA ? pa : pb;
    const note = takeA
      ? `${nodes[pa].value} <= ${nodes[pb].value}: link tail->next = a and advance a.${nodes[pa].value === nodes[pb].value ? " On a tie take A first, so equal values keep their order (stable)." : ""}`
      : `${nodes[pb].value} < ${nodes[pa].value}: link tail->next = b and advance b.`;
    nodes[tail].next = pick;
    if (takeA) pa = nodes[pa].next; else pb = nodes[pb].next;
    tail = pick;
    frames.push(frame(nodes, { a: pa, b: pb, tail }, `${note} tail moves to ${nodes[tail].value}.`, { [tail]: "found" }));
  }
  const rest = pa ?? pb;
  nodes[tail].next = rest;
  const result = walk(nodes, nodes[dummy].next);
  const marks: Record<number, MarkKind> = {};
  let p: number | null = nodes[dummy].next;
  while (p !== null) { marks[p] = "sorted"; p = nodes[p].next; }
  frames.push(frame(nodes, { head: nodes[dummy].next }, `${rest === null ? "Both lists are used up." : `One list is empty, so attach the rest of the other in one step (tail->next = ${nodes[rest].value}); it is already sorted.`} Return dummy.next: ${result.length ? result.join(" -> ") : "null"}. O(n + m) time, O(1) extra space: no node is copied.`, marks));
  return { frames, result };
}

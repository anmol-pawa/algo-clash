/** A visualiser is a pure function from user input to a list of frames; the UI only plays frames. */
/** `no` / `yes`: a binary search has proved which side of the boundary this index is on. */
export type MarkKind = "compare" | "swap" | "sorted" | "found" | "inWindow" | "key" | "no" | "yes";

export interface Mark {
  index: number;
  kind: MarkKind;
}

export interface Pointer {
  label: string;
  index: number;
}

export interface Frame {
  /** The array as it is at this step. */
  array: number[];
  marks: Mark[];
  pointers: Pointer[];
  /** Inclusive window [lo, hi], when the algorithm keeps one. */
  window?: [number, number];
  /** One plain sentence about what just happened and why. */
  note: string;
  /** Named running values, e.g. the current sum. */
  state?: Record<string, number | string>;
  /** Optional rows drawn under the array (hash buckets, seen-hash index...). `hot` highlights the row being touched. */
  table?: TableRow[];
  tableTitle?: string;
  /** Optional linked-list pointer diagram; when present the player draws it instead of the array. */
  chain?: ChainView;
  /** Optional recursion tree; when present the player draws it instead of the array. */
  tree?: TreeView;
  /** Optional rows of small indexed cells under the array (counters, an output array). */
  strips?: StripView[];
  /** Optional number line for a binary search on the answer, drawn above the array. */
  range?: RangeView;
}

/** One row of cells; `heads[i]` is the small caption above `cells[i]`, `hot` the cell being touched. */
export interface StripView {
  label: string;
  heads: string[];
  cells: string[];
  hot?: number;
}

/** A searched answer range [min, max]: values below lo are known to fail, values from hi on are known to work. */
export interface RangeView {
  min: number;
  max: number;
  lo: number;
  hi: number;
  mid?: number;
  /** Outcome of the check at mid in this frame. */
  verdict?: "yes" | "no";
  label: string;
}

export interface TreeNodeView {
  id: number;
  label: string;
  /** Returned value, once known (memo hits know it at once). */
  value?: string;
  parent: number | null;
  /** Layout column (leaves are whole numbers, parents sit midway) and row. */
  x: number;
  depth: number;
  kind?: MarkKind;
  memo?: boolean;
}

export interface TreeView {
  /** The nodes are the array read as a binary heap: the array is drawn too, and the call-tree wording is dropped. */
  heap?: boolean;
  nodes: TreeNodeView[];
  /** Leaf columns and rows of the finished tree, so the layout never moves between frames. */
  width: number;
  depth: number;
  /** The call this frame is about. */
  focus: number | null;
}

export interface ChainNode {
  id: number;
  value: number | string;
  /** Grid position in the diagram. */
  row: number;
  col: number;
  /** id of the node this one points to, or null. */
  next: number | null;
  kind?: MarkKind;
}

export interface ChainView {
  nodes: ChainNode[];
  /** Named pointer variables; id null means the variable holds nullptr. */
  pointers: { label: string; id: number | null }[];
}

export interface TableRow {
  label: string;
  items: string[];
  hot?: boolean;
}

export interface Trace {
  frames: Frame[];
  /** The final answer, so tests can compare it with an independent brute force. */
  result: number | string | number[] | null;
  /** What the cell colours mean, shown under the array in every frame. */
  legend?: string;
}

export const MAX_VIS_LENGTH = 16;

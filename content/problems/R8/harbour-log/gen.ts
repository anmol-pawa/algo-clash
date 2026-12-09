import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";

type Arg = string | number;
interface Call { op: string; args: Arg[] }
const fmt = (a: Arg) => (typeof a === "string" ? JSON.stringify(a) : String(a));
const enc = (calls: Call[]): string[] => [`[${calls.map((c) => `"${c.op}"`).join(",")}]`, `[${calls.map((c) => `[${c.args.map(fmt).join(",")}]`).join(",")}]`];
const E = (op: string, ...args: Arg[]): Call => ({ op, args });
const NAME = "HarbourLog";
const MAX_TIME = 1000000000;

const word = (r: Rng, maxLen: number): string => {
  const len = r.int(1, maxLen);
  let s = "";
  for (let i = 0; i < len; ++i) s += String.fromCharCode(97 + r.int(0, 25));
  return s;
};
const pool = (r: Rng, size: number, maxLen: number): string[] => {
  const seen = new Set<string>();
  while (seen.size < size) seen.add(word(r, maxLen));
  return [...seen];
};

/**
 * Random session: `n` calls over `shipCount` ships, record times strictly increasing with gaps in
 * [1, maxGap]. Lookup times are random up to a little past the latest record, so they hit exact
 * entry times, gaps between entries, and times before a ship's first entry.
 */
const session = (r: Rng, n: number, shipCount: number, portCount: number, maxGap: number, pRecord: number, exactBias = 0.3): string[] => {
  const ships = pool(r, shipCount, 10);
  const ports = pool(r, portCount, 10);
  const times: number[] = [];
  const calls: Call[] = [E(NAME)];
  let now = 0;
  for (let i = 0; i < n; ++i) {
    if (times.length === 0 || r.next() < pRecord) {
      now += r.int(1, maxGap);
      times.push(now);
      calls.push(E("record", r.pick(ships), r.pick(ports), now));
    } else {
      const t = r.next() < exactBias ? r.pick(times) : r.int(1, Math.min(MAX_TIME, now + maxGap));
      // An unknown ship now and then.
      const ship = r.next() < 0.05 ? word(r, 10) : r.pick(ships);
      calls.push(E("lookup", ship, t));
    }
  }
  return enc(calls);
};

/** One ship with a long history, then many questions about its earliest moments (scanning back from the newest entry is O(n)). */
const longHistoryEarlyQuestions = (r: Rng, records: number, lookups: number): string[] => {
  const calls: Call[] = [E(NAME)];
  const ports = pool(r, 50, 10);
  for (let i = 0; i < records; ++i) calls.push(E("record", "drifter", r.pick(ports), 2 * (i + 1)));
  for (let i = 0; i < lookups; ++i) calls.push(E("lookup", "drifter", r.int(1, 40)));
  return enc(calls);
};

export const gen: GenModule = {
  small: (r) => session(r, r.int(2, 16), r.int(1, 3), r.int(1, 3), 4, 0.5, 0.3),
  groups: {
    basic: [
      enc([E(NAME), E("record", "gull", "north", 3), E("record", "tern", "east", 5), E("record", "gull", "south", 8), E("lookup", "gull", 2), E("lookup", "gull", 3), E("lookup", "gull", 7), E("lookup", "gull", 8), E("lookup", "gull", 100), E("lookup", "tern", 4), E("lookup", "skua", 9)]),
      enc([E(NAME), E("record", "ark", "cove", 10), E("lookup", "ark", 10), E("lookup", "ark", 9), E("record", "ark", "reef", 20), E("lookup", "ark", 15), E("lookup", "ark", 25)]),
      (r) => session(r, 30, 3, 4, 5, 0.5),
    ],
    edge: [
      // Lookups before anything is logged, and on a ship that never appears.
      enc([E(NAME), E("lookup", "gull", 1), E("lookup", "gull", MAX_TIME), E("record", "gull", "a", 1), E("lookup", "gull", 1), E("lookup", "gull", MAX_TIME), E("lookup", "tern", MAX_TIME)]),
      // The same port recorded twice in a row, and times at both ends of the range.
      enc([E(NAME), E("record", "x", "dock", 1), E("record", "x", "dock", 2), E("record", "x", "pier", MAX_TIME), E("lookup", "x", 2), E("lookup", "x", MAX_TIME - 1), E("lookup", "x", MAX_TIME)]),
      // Two ships whose entries interleave: each history has gaps where the other ship was logged.
      enc([E(NAME), E("record", "a", "p1", 1), E("record", "b", "q1", 2), E("record", "a", "p2", 3), E("record", "b", "q2", 4), E("lookup", "a", 2), E("lookup", "b", 3), E("lookup", "a", 4), E("lookup", "b", 1)]),
      // Ship names that are prefixes of each other.
      enc([E(NAME), E("record", "ab", "one", 5), E("record", "a", "two", 6), E("record", "abc", "three", 7), E("lookup", "a", 5), E("lookup", "ab", 6), E("lookup", "abc", 6), E("lookup", "abc", 7)]),
      (r) => session(r, 40, 1, 2, 3, 0.5, 0.5),
    ],
    adversarial: [
      // Every lookup is between two entries or before the first one: exact-match and at-or-after answers fail.
      (r) => session(r, 600, 5, 8, 100, 0.4, 0),
      (r) => session(r, 600, 1, 30, 2, 0.5, 0.2),
      (r) => session(r, 800, 40, 40, 1000, 0.5),
      (r) => longHistoryEarlyQuestions(r, 300, 300),
      (r) => session(r, 500, 200, 5, 10, 0.7),
    ],
    perf: [
      (r) => longHistoryEarlyQuestions(r, 60000, 60000),
      (r) => session(r, 120000, 1000, 500, 8000, 0.5),
      (r) => session(r, 120000, 30000, 2000, 8000, 0.6),
    ],
  },
};


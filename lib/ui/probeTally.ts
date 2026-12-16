/** The interactive round's probe tally (GDD §5.5, Bisect Sage): what the arena shows above the verdict. Pure, DOM-free. */
import type { ProbeUsage } from "../judge/judge";

export interface ProbeTally {
  /** One cell per probe the tightest test allowed; `true` cells were used. Capped at 40 cells for the screen. */
  cells: boolean[];
  /** "31 of 31 probes on test 4: exactly on budget." */
  text: string;
  tone: "win" | "warn";
}

const MAX_CELLS = 40;

/** Summarises the judge's tightest test; undefined before the first judged run of an interactive problem. */
export function probeTally(p: ProbeUsage | undefined): ProbeTally | undefined {
  if (!p) return undefined;
  const shown = Math.min(p.budget, MAX_CELLS);
  const used = Math.min(p.used, shown);
  const cells = Array.from({ length: shown }, (_, i) => i < used);
  const spare = p.budget - p.used;
  const verdict = spare === 0 ? "exactly on budget" : spare > 0 ? `${spare} to spare` : `${-spare} over budget`;
  return {
    cells,
    text: `${p.used} of ${p.budget} probe${p.budget === 1 ? "" : "s"} on test ${p.test + 1}: ${verdict}.`,
    tone: spare >= 0 ? "win" : "warn",
  };
}

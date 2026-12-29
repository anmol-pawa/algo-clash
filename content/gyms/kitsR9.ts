import { kitFromCatalog } from "./kitsR2";
import type { GymKit } from "./kits";

/** The Cogsorter Automaton's two battles (short name, so it fits the nameplate): a medium solved by counting, then the linear-time bucket round under the Stopped comparator twist. */
export const steppesGymKits: Record<string, GymKit> = {
  "trail-rank": kitFromCatalog("trail-rank", "Cogsorter", 52),
  "dry-stretch": kitFromCatalog("dry-stretch", "Cogsorter", 56),
};

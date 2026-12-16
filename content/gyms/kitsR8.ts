import { kitFromCatalog } from "./kitsR2";
import type { GymKit } from "./kits";

/** The Bisect Sage's two battles: a medium (first and last copy with two boundary searches) and the interactive round under the Counted probes twist. */
export const bayGymKits: Record<string, GymKit> = {
  "tide-span": kitFromCatalog("tide-span", "Bisect Sage", 48),
  "first-flood": kitFromCatalog("first-flood", "Bisect Sage", 52),
};

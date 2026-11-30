import { kitFromCatalog } from "./kitsR2";
import type { GymKit } from "./kits";

/** The Matriarch's two battles: a medium (fast/slow + reverse + weave) and a hard (k-group reversal under the Bound links twist). */
export const chainGymKits: Record<string, GymKit> = {
  "weave-ends": kitFromCatalog("weave-ends", "Chainwyrm Matriarch", 32),
  "relay-flip": kitFromCatalog("relay-flip", "Chainwyrm Matriarch", 36),
};

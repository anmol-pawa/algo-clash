import { kitFromCatalog } from "./kitsR2";
import type { GymKit } from "./kits";

/** The Mirror Wraith's two battles: a medium (inversions counted in the merge) and a hard (scaled pairs under the No borrowed mirrors twist). */
export const ruinsGymKits: Record<string, GymKit> = {
  "toppled-pillars": kitFromCatalog("toppled-pillars", "Mirror Wraith", 44),
  "shattered-mirrors": kitFromCatalog("shattered-mirrors", "Mirror Wraith", 48),
};

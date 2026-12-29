"use client";

import { GymRunner, type GymConfig } from "@/components/GymScreen";
import { steppesGymKits } from "@/content/gyms/kitsR9";
import { sortingSteppesGym, stoppedComparatorRules } from "@/content/gyms/r9";
import { buildCogsorter } from "@/game/sprites/cogsorter";

const STEPPES: GymConfig = {
  gym: sortingSteppesGym, kits: steppesGymKits, buildLeader: buildCogsorter, scene: "steppes-gym", region: "sorting-steppes",
  signatureRules: stoppedComparatorRules, placeName: "the Cogsorter Works", challenge: "the Cogsorter Automaton",
};

/** The Cogsorter Automaton's gym (GDD §5.5): blitz, Trail Rank, then Dry Stretch under the Stopped comparator rule. */
export default function SteppesGymScreen() {
  return <GymRunner config={STEPPES} />;
}

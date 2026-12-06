"use client";

import { GymRunner, type GymConfig } from "@/components/GymScreen";
import { ruinsGymKits } from "@/content/gyms/kitsR7";
import { noBorrowedMirrorsRules, recursionRuinsGym } from "@/content/gyms/r7";
import { buildWraith } from "@/game/sprites/wraith";

const RUINS: GymConfig = {
  gym: recursionRuinsGym, kits: ruinsGymKits, buildLeader: buildWraith, scene: "ruins-gym", region: "recursion-ruins",
  signatureRules: noBorrowedMirrorsRules, placeName: "the Wraith's sanctum", challenge: "the Mirror Wraith",
};

/** The Mirror Wraith's gym (GDD §5.5): blitz, Toppled Pillars, then Shattered Mirrors under the No borrowed mirrors rule. */
export default function RuinsGymScreen() {
  return <GymRunner config={RUINS} />;
}

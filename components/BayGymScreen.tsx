"use client";

import { GymRunner, type GymConfig } from "@/components/GymScreen";
import { bayGymKits } from "@/content/gyms/kitsR8";
import { bisectBayGym, countedProbesRules } from "@/content/gyms/r8";
import { buildSage } from "@/game/sprites/sage";

const BAY: GymConfig = {
  gym: bisectBayGym, kits: bayGymKits, buildLeader: buildSage, scene: "bay-gym", region: "bisect-bay",
  signatureRules: countedProbesRules, placeName: "the Sage's tidehouse", challenge: "the Bisect Sage",
};

/** The Bisect Sage's gym (GDD §5.5): blitz, Tide Span, then First Flood (interactive) under the Counted probes rule. */
export default function BayGymScreen() {
  return <GymRunner config={BAY} />;
}

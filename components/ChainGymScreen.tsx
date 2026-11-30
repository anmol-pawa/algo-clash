"use client";

import { GymRunner, type GymConfig } from "@/components/GymScreen";
import { chainGymKits } from "@/content/gyms/kitsR5";
import { boundLinksRules, chainlinkGym } from "@/content/gyms/r5";
import { buildMatriarch } from "@/game/sprites/matriarch";

const CHAIN: GymConfig = {
  gym: chainlinkGym, kits: chainGymKits, buildLeader: buildMatriarch, scene: "chain-gym", region: "chainlink-caves",
  signatureRules: boundLinksRules, placeName: "the Matriarch's lair", challenge: "the Matriarch",
};

/** The Chainwyrm Matriarch's gym (GDD §5.5): blitz, Weave Ends, then Relay Flip under the Bound links rule. */
export default function ChainGymScreen() {
  return <GymRunner config={CHAIN} />;
}

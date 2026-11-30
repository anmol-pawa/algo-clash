import type { Metadata } from "next";
import ChainGymScreen from "@/components/ChainGymScreen";

export const metadata: Metadata = { title: "Matriarch Gym" };

export default function ChainGymPage() {
  return <ChainGymScreen />;
}

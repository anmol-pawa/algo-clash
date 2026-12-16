import type { Metadata } from "next";
import BayGymScreen from "@/components/BayGymScreen";

export const metadata: Metadata = { title: "Sage's Tidehouse" };

export default function BayGymPage() {
  return <BayGymScreen />;
}

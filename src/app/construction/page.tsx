import type { Metadata } from "next";
import { ConstructionStory } from "@/components/features/ConstructionStory";

export const metadata: Metadata = {
  title: "How the Pyramids Were Built — Engineering & Logistics",
  description:
    "Explore the six archaeological stages of pyramid construction: astronomical orientation, quarrying, Nile harbor transport, workforce organization at Heit el-Ghurab, ramp debates, and Tura casing polish.",
};

export default function ConstructionPage() {
  return <ConstructionStory />;
}

import type { Metadata } from "next";
import { MysteriesExperience } from "@/components/features/MysteriesExperience";

export const metadata: Metadata = {
  title: "Mysteries, ScanPyramids Discoveries & Interactive Labs",
  description:
    "Explore cosmic-ray muon discoveries, the Wadi al-Jarf Merer papyri, Sphinx stratigraphy, plus interactive hieroglyphics, Nile map, artifact gallery, and quiz.",
};

export default function MysteriesPage() {
  return <MysteriesExperience />;
}

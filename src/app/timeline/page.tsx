import type { Metadata } from "next";
import { TimelineExperience } from "@/components/features/TimelineExperience";

export const metadata: Metadata = {
  title: "Historical Timeline — 3100 BCE to Modern Muon Science",
  description:
    "Interactive chronological timeline of Egyptian pyramid building, including Djoser, Sneferu, Khufu's Great Pyramid, New Kingdom restorations, and ScanPyramids.",
};

export default function TimelinePage() {
  return <TimelineExperience />;
}

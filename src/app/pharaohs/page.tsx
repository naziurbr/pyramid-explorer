import type { Metadata } from "next";
import { PharaohsGallery } from "@/components/features/PharaohsGallery";

export const metadata: Metadata = {
  title: "Pharaohs of Ancient Egypt — Djoser, Sneferu, Khufu, Khafre & Menkaure",
  description:
    "Explore the biographies, Horus names, Shenu cartouches, viziers, and monumental legacies of the Third and Fourth Dynasty pyramid builders.",
};

export default function PharaohsPage() {
  return <PharaohsGallery />;
}

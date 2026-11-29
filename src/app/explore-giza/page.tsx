import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Layers } from "lucide-react";
import { GizaExplorerExperience } from "@/components/three/GizaExplorerExperience";
import { GIZA_MONUMENTS } from "@/data/giza-monuments";
import { SectionHeader, EpistemicBadge } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Explore Giza 3D Plateau — Interactive Necropolis",
  description:
    "Interactive 3D Giza Plateau explorer featuring Khufu, Khafre, Menkaure, the Great Sphinx, Valley Temple causeway, Solar Boat pits, and royal mastaba fields.",
};

export default function ExploreGizaPage() {
  return (
    <div className="pt-28 pb-24 space-y-20">
      {/* Page Header */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Wing I · Interactive 3D Necropolis"
            title="Explore the Giza Plateau in Real Time"
            subtitle="Navigate the complete Fourth Dynasty ceremonial landscape: three royal pyramids, the rock-cut Great Sphinx, Khafre's causeway, Solar Boat pits, and planned mastaba streets."
          />

          <div className="flex flex-wrap gap-3">
            <Link
              href="/inside-great-pyramid"
              className="inline-flex items-center gap-2 px-5 py-3 rounded border border-gold/45 bg-charcoal text-xs uppercase tracking-inscription text-warmwhite hover:bg-gold hover:text-obsidian font-semibold transition-colors"
            >
              <Layers className="w-4 h-4" />
              <span>Enter Khufu Interior Cutaway</span>
            </Link>
          </div>
        </div>

        {/* Main 3D Experience */}
        <GizaExplorerExperience />
      </section>

      {/* Complete Accessible Archaeological Register Table & Cards */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-10 pt-8 border-t border-white/10">
        <SectionHeader
          eyebrow="Accessible Topographical Register"
          title="Complete Giza Monument Survey Catalog"
          subtitle="Full text and architectural data parity for keyboard, touch, and screen-reader navigation."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GIZA_MONUMENTS.map((monument) => (
            <article
              key={monument.id}
              className="p-6 rounded-xl border border-gold/20 bg-charcoal/85 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-wider text-gold">
                    {monument.category}
                  </span>
                  <EpistemicBadge category={monument.epistemicStatus} />
                </div>

                <h3 className="font-display text-xl text-warmwhite">
                  {monument.name}
                </h3>
                <p className="font-editorial italic text-base text-gold-light">
                  {monument.egyptianName}
                </p>

                <p className="text-xs text-sandstone/90 leading-relaxed">
                  {monument.historicalSignificance}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between text-xs text-desert">
                  <span>{monument.ruler}</span>
                  <span className="font-mono text-gold">{monument.dateRange}</span>
                </div>
                <Link
                  href={monument.exploreHref}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-inscription text-gold hover:text-warmwhite font-medium"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Continue Related Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

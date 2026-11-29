"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MYSTERIES_AND_DISCOVERIES } from "@/data/educational-features";
import { SectionHeader, EpistemicBadge } from "@/components/ui/SectionHeader";
import { HieroglyphicsLab } from "@/components/features/HieroglyphicsLab";
import { AncientEgyptMap } from "@/components/features/AncientEgyptMap";
import {
  ArtifactDiscoveryGallery,
  ArchaeologicalQuiz,
} from "@/components/features/ArtifactAndQuiz";
import { ConstructionSimulator } from "@/components/features/ConstructionSimulator";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_FILTERS = [
  "All Topics",
  "Established Fact",
  "Historical Interpretation",
  "Debated Theory",
  "Myth & Legend",
];

export function MysteriesExperience() {
  const [statusFilter, setStatusFilter] = useState<string>("All Topics");

  const visibleTopics =
    statusFilter === "All Topics"
      ? MYSTERIES_AND_DISCOVERIES
      : MYSTERIES_AND_DISCOVERIES.filter(
          (t) => t.epistemicStatus === statusFilter
        );

  return (
    <div className="pt-28 pb-24 space-y-24">
      {/* Section 1: Historical Discovery Cards & Epistemic Classification */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-10">
        <div className="space-y-6">
          <SectionHeader
            eyebrow="Wing VI · Modern Science & Epistemic Rigor"
            title="Mysteries, Muon Breakthroughs & Debunked Myths"
            subtitle="Separating peer-reviewed physics and Fourth Dynasty papyri from debated geological hypotheses and folklore."
          />

          <div
            role="tablist"
            aria-label="Filter by Epistemic Status"
            className="flex flex-wrap gap-2"
          >
            {STATUS_FILTERS.map((f) => (
              <button
                key={f}
                role="tab"
                type="button"
                aria-selected={statusFilter === f}
                onClick={() => setStatusFilter(f)}
                className={cn(
                  "px-3.5 py-2 rounded text-xs uppercase tracking-wider border transition-colors",
                  statusFilter === f
                    ? "bg-gold text-obsidian border-gold font-semibold"
                    : "bg-charcoal text-desert border-white/10 hover:border-gold/40"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visibleTopics.map((topic) => (
            <article
              key={topic.id}
              className="rounded-2xl border border-gold/25 bg-charcoal/95 overflow-hidden shadow-museum-card flex flex-col justify-between"
            >
              <div>
                <div className="relative h-60 w-full bg-obsidian">
                  <Image
                    src={topic.image}
                    alt={topic.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
                  <div className="absolute top-4 right-4">
                    <EpistemicBadge category={topic.epistemicStatus} />
                  </div>
                  <span className="absolute bottom-3 left-6 text-xs font-mono text-gold">
                    {topic.yearOrEra}
                  </span>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <h2 className="font-display text-2xl text-warmwhite leading-snug">
                    {topic.title}
                  </h2>

                  <div className="p-3.5 rounded-lg bg-obsidian/80 border border-gold/25 text-xs text-desert leading-relaxed">
                    <strong className="text-gold">Evidence Verdict: </strong>
                    {topic.verdictSummary}
                  </div>

                  <p className="text-sm text-sandstone/95 leading-relaxed">
                    {topic.scientificAnalysis}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-7 pt-4 border-t border-white/10 space-y-2">
                <span className="text-[11px] uppercase tracking-inscription text-gold font-medium">
                  Key Empirical Indicators:
                </span>
                <ul className="space-y-1.5 text-xs text-sandstone">
                  {topic.evidencePoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 2: Interactive Educational Laboratories */}
      <section
        id="interactive-labs"
        className="scroll-mt-24 bg-charcoal/50 border-y border-gold/20 py-20 px-6 lg:px-10"
      >
        <div className="max-w-[1440px] mx-auto space-y-20">
          <SectionHeader
            eyebrow="Interactive Field Laboratories"
            title="Hands-On Epigraphy, Cartography, Artifacts & Assessment"
            subtitle="Decode Old Kingdom hieroglyphs, trace the 860 km Nile quarry supply chain, inspect museum artifacts, and test your archaeological mastery."
          />

          {/* 1. Hieroglyphics Learning & Cartouche Studio */}
          <HieroglyphicsLab />

          {/* 2. Ancient Egypt Logistics & Quarry Map */}
          <AncientEgyptMap />

          {/* 3. Artifact Discovery Gallery */}
          <div className="space-y-8">
            <SectionHeader
              eyebrow="Curatorial Vault"
              title="Primary Fourth Dynasty Artifacts"
              subtitle="Select any artifact to open its conservation record, provenance, and museum catalog data."
            />
            <ArtifactDiscoveryGallery />
          </div>

          {/* 4. Megalithic Sledge & Ramp Physics Simulator */}
          <ConstructionSimulator />

          {/* 5. Educational Field Assessment Quiz */}
          <ArchaeologicalQuiz />
        </div>
      </section>
    </div>
  );
}

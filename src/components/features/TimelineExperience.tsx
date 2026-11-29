"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HISTORICAL_TIMELINE } from "@/data/timeline";
import { ACADEMIC_SOURCES } from "@/data/sources";
import { SectionHeader, EpistemicBadge } from "@/components/ui/SectionHeader";
import {
  ChapterRibbonNav,
  ChapterAnchorItem,
} from "@/components/storytelling/ChapterRibbonNav";
import { BookOpen, Calendar, Landmark, User } from "lucide-react";
import { cn } from "@/lib/utils";

const ERA_FILTERS = [
  "All Eras",
  "Predynastic & Early Dynastic",
  "Old Kingdom",
  "Middle & New Kingdom",
  "Classical & Medieval",
  "Modern Archaeology",
];

export function TimelineExperience() {
  const [selectedEraGroup, setSelectedEraGroup] = useState<string>("All Eras");
  const [expandedId, setExpandedId] = useState<string>("khufu-akhet-giza");

  const filteredEntries =
    selectedEraGroup === "All Eras"
      ? HISTORICAL_TIMELINE
      : HISTORICAL_TIMELINE.filter((e) => e.eraGroup === selectedEraGroup);

  const timelineChapters: ChapterAnchorItem[] = filteredEntries.map((e, idx) => ({
    id: e.id,
    number: String(idx + 1).padStart(2, "0"),
    shortTitle: e.title.split(":")[0],
    era: e.dateRange.split("–")[0].trim(),
  }));

  return (
    <div className="pt-28 pb-24 max-w-[1440px] mx-auto px-6 lg:px-10 space-y-14 stone-grain">
      <ChapterRibbonNav chapters={timelineChapters} />
      <div className="space-y-8">
        <SectionHeader
          eyebrow="Wing IV · Five Millennia of Chronology"
          title="Historical Timeline of the Pyramid Age"
          subtitle="Trace the architectural, theological, and scientific arc from Early Dynastic unification (c. 3100 BCE) to 2023 cosmic-ray muon imaging."
        />

        {/* Interactive Era Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter Timeline by Historical Era"
          className="flex flex-wrap gap-2 pt-2"
        >
          {ERA_FILTERS.map((era) => (
            <button
              key={era}
              role="tab"
              type="button"
              aria-selected={selectedEraGroup === era}
              onClick={() => setSelectedEraGroup(era)}
              className={cn(
                "px-4 py-2 rounded text-xs uppercase tracking-wider border transition-colors",
                selectedEraGroup === era
                  ? "bg-gold text-obsidian border-gold font-semibold"
                  : "bg-charcoal text-desert border-white/10 hover:border-gold/45"
              )}
            >
              {era}
            </button>
          ))}
        </div>
      </div>

      {/* Vertical Chronological Spine */}
      <div className="relative space-y-10 before:hidden lg:before:block before:absolute before:top-0 before:bottom-0 before:left-[230px] before:w-px before:bg-gold/30">
        {filteredEntries.map((entry, idx) => {
          const isExpanded = expandedId === entry.id;
          const citedSources = ACADEMIC_SOURCES.filter((s) =>
            entry.sources.includes(s.id)
          );

          return (
            <article
              key={entry.id}
              id={entry.id}
              className="scroll-mt-28 relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Date & Chapter Number Column */}
              <div className="lg:col-span-2 lg:text-right pt-2 space-y-1">
                <span className="block font-editorial italic text-3xl text-gold leading-none mb-1">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-charcoal border border-gold/35 font-mono text-xs text-gold">
                  <Calendar className="w-3 h-3" />
                  {entry.dateRange}
                </span>
                <p className="text-[11px] uppercase tracking-wider text-sandstone/75">
                  {entry.period}
                </p>
              </div>

              {/* Timeline Card */}
              <div
                className={cn(
                  "lg:col-span-10 rounded-2xl border transition-all overflow-hidden shadow-museum-card",
                  isExpanded
                    ? "border-gold/55 bg-charcoal/95"
                    : "border-white/10 bg-charcoal/75 hover:border-gold/35"
                )}
              >
                <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-4 relative min-h-[220px] bg-obsidian">
                    <Image
                      src={entry.image}
                      alt={entry.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="md:col-span-8 p-6 sm:p-8 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs uppercase tracking-inscription text-gold">
                        {entry.eraGroup}
                      </span>
                      <EpistemicBadge category={entry.epistemicStatus} />
                    </div>

                    <h2 className="font-display text-2xl text-warmwhite">
                      {entry.title}
                    </h2>

                    <div className="flex flex-wrap gap-4 text-xs text-desert/90">
                      <span className="inline-flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-gold" />
                        {entry.rulerOrFigure}
                      </span>
                    </div>

                    <p className="text-sm text-sandstone/95 leading-relaxed">
                      {entry.summary}
                    </p>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedId(isExpanded ? "" : entry.id)
                      }
                      className="text-xs uppercase tracking-inscription text-gold hover:text-warmwhite font-semibold"
                    >
                      {isExpanded
                        ? "Hide Detailed Archaeological Record ↑"
                        : "Read Detailed Archaeological Record & Citations ↓"}
                    </button>

                    {isExpanded && (
                      <div className="pt-4 border-t border-white/10 space-y-4">
                        <p className="text-sm text-desert/90 leading-relaxed">
                          {entry.historicalExplanation}
                        </p>

                        <div className="space-y-1.5">
                          <span className="text-[11px] uppercase tracking-wider text-gold flex items-center gap-1.5">
                            <Landmark className="w-3.5 h-3.5" />
                            Associated Monuments &amp; Excavations:
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {entry.monuments.map((m, idx) => (
                              <span
                                key={idx}
                                className="px-2.5 py-1 rounded bg-obsidian border border-white/10 text-xs text-sandstone"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="p-3.5 rounded bg-obsidian/80 border border-gold/20 space-y-1">
                          <span className="text-[11px] uppercase tracking-wider text-gold flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5" />
                            Primary Academic References:
                          </span>
                          <ul className="text-xs text-sandstone/85 space-y-1">
                            {citedSources.map((src) => (
                              <li key={src.id}>
                                • <strong>{src.institution}:</strong> {src.title} (
                                {src.year})
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="p-6 rounded-xl border border-gold/25 bg-charcoal/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-sm text-desert">
          Explore the complete institutional bibliography and source links in the
          archive reference hall.
        </p>
        <Link
          href="/about"
          className="px-5 py-2.5 rounded bg-gold text-obsidian text-xs uppercase tracking-inscription font-semibold shrink-0"
        >
          View Full Bibliography
        </Link>
      </div>
    </div>
  );
}

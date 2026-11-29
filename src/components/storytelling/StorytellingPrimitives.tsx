"use client";

import React, { useState } from "react";
import Image from "next/image";
import { HelpCircle, X, Sparkles } from "lucide-react";
import { cn, EpistemicCategory } from "@/lib/utils";
import { EpistemicBadge } from "@/components/ui/SectionHeader";

export interface PortraitHotspot {
  id: string;
  xPercent: number;
  yPercent: number;
  title: string;
  detail: string;
  source?: string;
}

interface HistoricalFigureStageProps {
  name: string;
  roleTitle: string;
  eraDate: string;
  portraitSrc: string;
  portraitAlt: string;
  frameShape?: "archival-rect" | "royal-oval";
  tiltDirection?: "left" | "right" | "none";
  scribeQuote?: string;
  scribeAttribution?: string;
  glyphSeal?: string;
  hotspots?: PortraitHotspot[];
  epistemicStatus?: EpistemicCategory;
  className?: string;
}

export function HistoricalFigureStage({
  name,
  roleTitle,
  eraDate,
  portraitSrc,
  portraitAlt,
  frameShape = "archival-rect",
  tiltDirection = "left",
  scribeQuote,
  scribeAttribution,
  glyphSeal,
  hotspots = [],
  epistemicStatus,
  className,
}: HistoricalFigureStageProps) {
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(
    hotspots[0]?.id ?? null
  );

  const activeHotspot = hotspots.find((h) => h.id === activeHotspotId) || null;

  const tiltClass =
    tiltDirection === "left"
      ? "md:-rotate-[1.6deg] hover:rotate-0"
      : tiltDirection === "right"
      ? "md:rotate-[1.6deg] hover:rotate-0"
      : "";

  return (
    <div className={cn("relative mx-auto max-w-[440px] py-6", className)}>
      {/* Subtle Ambient Gold Aura Behind Figure */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-full bg-gold/10 blur-3xl opacity-70"
      />

      {/* Framed Portrait Container */}
      <div
        className={cn(
          "relative museum-portrait-frame p-2.5 transition-transform duration-500 ease-out",
          frameShape === "royal-oval" ? "rounded-[999px]" : "rounded-xl",
          tiltClass
        )}
      >
        <div
          className={cn(
            "relative w-full aspect-[3/4] overflow-hidden bg-obsidian border border-obsidian",
            frameShape === "royal-oval" ? "rounded-[999px]" : "rounded-lg"
          )}
        >
          <Image
            src={portraitSrc}
            alt={portraitAlt}
            fill
            sizes="(max-width: 768px) 90vw, 420px"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-transparent to-obsidian/15 pointer-events-none" />

          {/* Interactive '?' Artifact / Detail Hotspots */}
          {hotspots.map((spot) => {
            const isOpen = activeHotspotId === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                aria-label={`Inspect ${spot.title}`}
                aria-expanded={isOpen}
                onClick={() =>
                  setActiveHotspotId(isOpen ? null : spot.id)
                }
                style={{
                  left: `${spot.xPercent}%`,
                  top: `${spot.yPercent}%`,
                }}
                className={cn(
                  "hotspot-pulse absolute -translate-x-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-lg border",
                  isOpen
                    ? "bg-gold text-obsidian border-warmwhite scale-110 font-bold"
                    : "bg-obsidian/90 text-gold border-gold/70 hover:bg-gold hover:text-obsidian"
                )}
              >
                <HelpCircle className="w-4 h-4" />
              </button>
            );
          })}

          {/* Epistemic Status Top-Left Tag */}
          {epistemicStatus && (
            <div className="absolute top-3 left-3 z-10">
              <EpistemicBadge
                category={epistemicStatus}
                className="bg-obsidian/85 backdrop-blur-sm"
              />
            </div>
          )}
        </div>

        {/* Torn-Papyrus Nameplate Ribbon Overlapping Frame Edge */}
        <div className="papyrus-strip absolute -right-3 sm:-right-6 bottom-8 z-20 px-5 py-3 max-w-[260px]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-display text-sm sm:text-base font-bold tracking-wider uppercase text-obsidian leading-tight">
                {name}
              </p>
              <p className="text-[11px] font-medium text-[#4A3820] leading-snug mt-0.5">
                {roleTitle}
              </p>
              <p className="font-mono text-[10px] text-[#6B5030] mt-0.5">
                {eraDate}
              </p>
            </div>
            {glyphSeal && (
              <span
                aria-hidden="true"
                className="text-2xl text-[#6A4A1C] select-none shrink-0"
              >
                {glyphSeal}
              </span>
            )}
          </div>
        </div>

        {/* Scribe Speech / Marginalia Callout Bubble */}
        {scribeQuote && (
          <div className="hidden sm:block absolute -left-8 -top-5 z-20 max-w-[235px] rounded-2xl rounded-br-none border border-gold/45 bg-charcoal/95 backdrop-blur-md px-4 py-3 shadow-2xl">
            <p className="font-editorial italic text-base text-warmwhite leading-snug">
              &ldquo;{scribeQuote}&rdquo;
            </p>
            {scribeAttribution && (
              <span className="block text-[10px] uppercase tracking-wider text-gold mt-1">
                — {scribeAttribution}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Mobile Scribe Quote */}
      {scribeQuote && (
        <div className="sm:hidden mt-4 rounded-xl border border-gold/35 bg-charcoal/90 px-4 py-3">
          <p className="font-editorial italic text-base text-warmwhite">
            &ldquo;{scribeQuote}&rdquo;
          </p>
          {scribeAttribution && (
            <span className="block text-[10px] uppercase tracking-wider text-gold mt-1">
              — {scribeAttribution}
            </span>
          )}
        </div>
      )}

      {/* Active '?' Hotspot Inspection Drawer Below Portrait */}
      {activeHotspot && (
        <div
          role="region"
          aria-live="polite"
          className="mt-5 rounded-xl border border-gold/40 bg-charcoal/95 p-4 shadow-xl space-y-1.5 relative"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-inscription text-gold font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Artifact / Detail Note: {activeHotspot.title}
            </span>
            <button
              type="button"
              aria-label="Close detail note"
              onClick={() => setActiveHotspotId(null)}
              className="text-sandstone/70 hover:text-warmwhite"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-xs text-desert/95 leading-relaxed">
            {activeHotspot.detail}
          </p>
          {activeHotspot.source && (
            <p className="text-[10px] text-sandstone/70 italic pt-0.5">
              Source: {activeHotspot.source}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

interface ChapterBannerProps {
  number: string;
  eraLabel: string;
  kicker: string;
  headlineStart: string;
  headlineAccent: string;
  headlineEnd?: string;
  lead: string;
  align?: "center" | "left";
}

export function MonumentalChapterHeader({
  number,
  eraLabel,
  kicker,
  headlineStart,
  headlineAccent,
  headlineEnd,
  lead,
  align = "center",
}: ChapterBannerProps) {
  return (
    <div
      className={cn(
        "space-y-5 relative",
        align === "center" ? "text-center max-w-4xl mx-auto" : "max-w-4xl"
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-3",
          align === "center" && "justify-center"
        )}
      >
        <span className="font-editorial italic text-3xl sm:text-4xl text-gold leading-none">
          {number}
        </span>
        <span className="h-5 w-px bg-gold/40" aria-hidden="true" />
        <div className="text-left">
          <span className="block text-[10px] uppercase tracking-monumental text-gold font-semibold">
            {kicker}
          </span>
          <span className="block font-mono text-[11px] text-sandstone/85">
            {eraLabel}
          </span>
        </div>
      </div>

      <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] text-warmwhite leading-[1.08] tracking-wide uppercase">
        {headlineStart}{" "}
        <span className="text-gold">{headlineAccent}</span>
        {headlineEnd ? ` ${headlineEnd}` : ""}
      </h2>

      <p
        className={cn(
          "font-editorial text-xl sm:text-2xl text-desert/90 leading-relaxed",
          align === "center" ? "max-w-2xl mx-auto" : "max-w-2xl"
        )}
      >
        {lead}
      </p>
    </div>
  );
}

export function HistoricalFactCallout({
  statHighlight,
  unitOrContext,
  explanation,
  glyph = "𓏠",
}: {
  statHighlight: string;
  unitOrContext: string;
  explanation: string;
  glyph?: string;
}) {
  return (
    <div className="relative rounded-2xl border border-gold/35 bg-gradient-to-br from-charcoal via-obsidian to-charcoal p-6 sm:p-8 shadow-museum-card overflow-hidden">
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-3 -bottom-5 text-8xl text-gold/10"
      >
        {glyph}
      </span>
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-5 space-y-1 border-b md:border-b-0 md:border-r border-gold/25 pb-4 md:pb-0 md:pr-6">
          <span className="text-[10px] uppercase tracking-monumental text-gold font-semibold">
            Verified Archaeological Fact
          </span>
          <p className="font-display text-3xl sm:text-4xl lg:text-5xl text-gold leading-none pt-1">
            {statHighlight}
          </p>
          <p className="font-display text-xs sm:text-sm uppercase tracking-wider text-warmwhite pt-1">
            {unitOrContext}
          </p>
        </div>
        <div className="md:col-span-7">
          <p className="text-sm sm:text-base text-desert/95 leading-relaxed">
            {explanation}
          </p>
        </div>
      </div>
    </div>
  );
}

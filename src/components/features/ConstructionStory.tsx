"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CheckCircle2, HelpCircle, Pickaxe } from "lucide-react";
import { CONSTRUCTION_STAGES } from "@/data/construction-stages";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeader, EpistemicBadge } from "@/components/ui/SectionHeader";
import { ConstructionSimulator } from "@/components/features/ConstructionSimulator";
import {
  ChapterRibbonNav,
  ChapterAnchorItem,
} from "@/components/storytelling/ChapterRibbonNav";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function ArchitecturalStageDiagram({ type }: { type: string }) {
  switch (type) {
    case "orientation":
      return (
        <svg viewBox="0 0 320 150" className="w-full h-36" aria-hidden="true">
          <rect x="70" y="25" width="180" height="100" fill="none" stroke="#C69B50" strokeWidth="1.5" />
          <line x1="160" y1="8" x2="160" y2="142" stroke="#58D5C9" strokeDasharray="4 3" />
          <circle cx="160" cy="14" r="3" fill="#58D5C9" />
          <text x="168" y="18" fill="#E6D3B2" fontSize="9">True North (0°03&apos;)</text>
          <text x="80" y="116" fill="#D4B98C" fontSize="9">Water-Trench Socket Pavement (±2.1 cm)</text>
        </svg>
      );
    case "quarry":
      return (
        <svg viewBox="0 0 320 150" className="w-full h-36" aria-hidden="true">
          <path d="M20 40 H120 V75 H210 V115 H300" fill="none" stroke="#C69B50" strokeWidth="2" />
          <rect x="130" y="45" width="34" height="24" fill="rgba(198,155,80,0.25)" stroke="#E6D3B2" />
          <rect x="170" y="45" width="34" height="24" fill="rgba(198,155,80,0.25)" stroke="#E6D3B2" />
          <text x="28" y="30" fill="#E6D3B2" fontSize="9">Giza Central Field Quarry Grid Trenches</text>
          <text x="130" y="102" fill="#D4B98C" fontSize="9">85% Local Core · 15% Tura &amp; Aswan</text>
        </svg>
      );
    case "transport":
      return (
        <svg viewBox="0 0 320 150" className="w-full h-36" aria-hidden="true">
          <path d="M10 115 Q90 105 170 115 T310 115" fill="none" stroke="#4B869E" strokeWidth="3" />
          <path d="M60 95 Q110 112 160 95 Z" fill="#C69B50" />
          <rect x="92" y="80" width="36" height="14" fill="#EFE4CE" />
          <text x="35" y="45" fill="#E6D3B2" fontSize="9">Tura → Ahramat Canal → Ro-She Khufu Basin</text>
          <text x="35" y="62" fill="#58D5C9" fontSize="9">Papyrus Jarf A/B: 2–3 Round Trips / 10-Day Week</text>
        </svg>
      );
    case "workforce":
      return (
        <svg viewBox="0 0 320 150" className="w-full h-36" aria-hidden="true">
          {[0, 1, 2, 3].map((g) => (
            <rect
              key={g}
              x={30 + g * 68}
              y="48"
              width="52"
              height="68"
              fill="rgba(198,155,80,0.16)"
              stroke="#C69B50"
            />
          ))}
          <text x="30" y="32" fill="#E6D3B2" fontSize="9">Heit el-Ghurab Royal Gallery Barracks (4 Phyles)</text>
          <text x="30" y="135" fill="#D4B98C" fontSize="9">~20,000–25,000 Skilled &amp; Rotating Egyptian Crewmen</text>
        </svg>
      );
    case "ramps":
      return (
        <svg viewBox="0 0 320 150" className="w-full h-36" aria-hidden="true">
          <polygon points="80,125 160,25 240,125" fill="rgba(198,155,80,0.15)" stroke="#C69B50" strokeWidth="1.5" />
          <polyline points="25,125 195,95 130,68 178,48" fill="none" stroke="#58D5C9" strokeWidth="2.2" />
          <text x="24" y="24" fill="#E6D3B2" fontSize="9">Straight Lower Quarry Ramp → Wrap/Stepped Debate</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 150" className="w-full h-36" aria-hidden="true">
          <polygon points="90,125 160,30 230,125" fill="rgba(239,228,206,0.22)" stroke="#EFE4CE" strokeWidth="1.6" />
          <polygon points="147,48 160,30 173,48" fill="#C69B50" />
          <text x="45" y="22" fill="#E6D3B2" fontSize="9">Benbenet Capstone &amp; Top-Down 0.5mm Casing Dressing</text>
        </svg>
      );
  }
}

export function ConstructionStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [rampTheoryTab, setRampTheoryTab] = useState<"external" | "wrap" | "internal">("wrap");

  useGSAP(
    () => {
      if (prefersReducedMotion) return;
      gsap.utils.toArray<HTMLElement>(".stage-card").forEach((card) => {
        gsap.from(card, {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 84%",
          },
        });
      });
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] }
  );

  const stageChapters: ChapterAnchorItem[] = CONSTRUCTION_STAGES.map((s) => ({
    id: s.id,
    number: `0${s.stageNumber}`,
    shortTitle: s.title,
    era: `Stage 0${s.stageNumber}`,
  }));

  return (
    <div ref={containerRef} className="pt-28 pb-24 space-y-24 stone-grain">
      <ChapterRibbonNav chapters={stageChapters} />
      {/* Intro Header */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-8">
        <SectionHeader
          eyebrow="Wing III · Fourth Dynasty Civil Engineering"
          title="How the Pyramids Were Built"
          subtitle="Six documented stages of Old Kingdom construction—explicitly separating excavated archaeological fact from active engineering hypotheses."
        />

        {/* Stage Quick-Jump Navigation */}
        <nav
          aria-label="Construction Stages"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
        >
          {CONSTRUCTION_STAGES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="p-3 rounded-lg border border-gold/25 bg-charcoal/85 hover:border-gold transition-colors"
            >
              <span className="block text-[10px] font-mono text-gold">
                STAGE 0{s.stageNumber}
              </span>
              <span className="text-xs font-medium text-warmwhite line-clamp-1">
                {s.title}
              </span>
            </a>
          ))}
        </nav>
      </section>

      {/* Scroll-Driven 6 Stages */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-16">
        {CONSTRUCTION_STAGES.map((stage) => (
          <article
            key={stage.id}
            id={stage.id}
            className="stage-card scroll-mt-28 rounded-2xl border border-gold/25 bg-charcoal/90 overflow-hidden shadow-museum-card"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Narrative & Evidence vs. Theory */}
              <div className="lg:col-span-7 p-7 sm:p-10 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-inscription text-gold">
                    <Pickaxe className="w-3.5 h-3.5" />
                    Stage 0{stage.stageNumber} · {stage.egyptianTerm}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-2xl sm:text-4xl text-warmwhite">
                    {stage.title}
                  </h2>
                  <p className="font-editorial italic text-xl text-gold-light mt-1">
                    {stage.subtitle}
                  </p>
                </div>

                {/* Split Evidence vs. Debated Theory Cards */}
                <div className="grid grid-cols-1 gap-4">
                  <div className="p-5 rounded-lg border border-gold/35 bg-obsidian/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-gold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        Archaeological Evidence
                      </span>
                      <EpistemicBadge category="Established Fact" />
                    </div>
                    <p className="text-sm text-desert/95 leading-relaxed">
                      {stage.establishedEvidence}
                    </p>
                  </div>

                  <div className="p-5 rounded-lg border border-amber-500/30 bg-obsidian/65 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-amber-200 flex items-center gap-1.5">
                        <HelpCircle className="w-4 h-4" />
                        Active Engineering Debate
                      </span>
                      <EpistemicBadge category="Debated Theory" />
                    </div>
                    <p className="text-sm text-sandstone leading-relaxed">
                      {stage.debatedHypotheses}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded bg-obsidian/55 border border-white/10 text-xs text-sandstone">
                  <strong className="text-warmwhite">Primary Material Proof: </strong>
                  {stage.archaeologicalProof}
                </div>
              </div>

              {/* Right Image + Technical Schematic + Metrics */}
              <div className="lg:col-span-5 bg-obsidian/85 border-t lg:border-t-0 lg:border-l border-white/10 p-7 flex flex-col justify-between space-y-6">
                {stage.image && (
                  <div className="relative h-56 w-full rounded-lg overflow-hidden border border-gold/25">
                    <Image
                      src={stage.image}
                      alt={stage.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="rounded-lg border border-white/10 bg-charcoal/80 p-3">
                  <ArchitecturalStageDiagram type={stage.diagramType} />
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {stage.keyMetrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="px-3.5 py-2.5 rounded bg-charcoal/70 border border-white/10 flex items-center justify-between text-xs"
                    >
                      <span className="text-sandstone">{m.label}</span>
                      <strong className="text-warmwhite font-mono">
                        {m.value}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Interactive Ramp Hypothesis Comparator */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-8">
        <div className="rounded-xl border border-gold/25 bg-charcoal/90 p-7 sm:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-monumental text-gold">
                Comparative Engineering Analysis
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-warmwhite mt-1">
                Evaluating the Three Leading Ramp Hypotheses
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "external", label: "Single Straight Ramp" },
                  { id: "wrap", label: "Quarry + Wrap-Around Ramp (Lehner)" },
                  { id: "internal", label: "Internal Tunnel Hypothesis (Houdin)" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRampTheoryTab(tab.id)}
                  className={cn(
                    "px-3.5 py-2 rounded text-xs border transition-colors",
                    rampTheoryTab === tab.id
                      ? "bg-gold text-obsidian border-gold font-semibold"
                      : "bg-obsidian text-sandstone border-white/10 hover:border-gold/40"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {rampTheoryTab === "external" && (
            <div className="p-6 rounded-lg bg-obsidian/80 border border-white/10 space-y-2 text-sm text-desert">
              <p className="font-semibold text-warmwhite">
                1. Single Linear External Ramp (Proven for Lower Third Only)
              </p>
              <p className="text-sandstone leading-relaxed">
                Effective for raising the bottom 30–45 meters (which contains nearly
                two-thirds of the pyramid&apos;s stone mass). However, extending a
                single 7% straight ramp all the way to 146.6 meters would require
                a ramp over 1.6 kilometers long whose rubble volume would exceed
                the Great Pyramid itself and overshoot the Giza quarries.
              </p>
            </div>
          )}

          {rampTheoryTab === "wrap" && (
            <div className="p-6 rounded-lg bg-obsidian/80 border border-gold/30 space-y-2 text-sm text-desert">
              <p className="font-semibold text-gold">
                2. Wide Southern Quarry Ramp + Enveloping Spiral Ramp (Mainstream Archaeological Consensus)
              </p>
              <p className="text-sandstone leading-relaxed">
                Supported by Mark Lehner&apos;s Giza quarry topography: a broad
                tafla-and-gypsum roadbed carried heavy stones from the southern
                quarry onto the lower pyramid, then wrapped around the stepped
                core faces to reach the apex before being dismantled from top down
                as Tura casing stones were dressed smooth.
              </p>
            </div>
          )}

          {rampTheoryTab === "internal" && (
            <div className="p-6 rounded-lg bg-obsidian/80 border border-amber-500/30 space-y-2 text-sm text-desert">
              <p className="font-semibold text-amber-200">
                3. Internal Corkscrew Gallery Hypothesis (Unproven Proposal)
              </p>
              <p className="text-sandstone leading-relaxed">
                French architect Jean-Pierre Houdin proposed an external ramp to
                43m (King&apos;s Chamber height) paired with a 7% corkscrew ramp
                built inside the outer perimeter core with open corner turning
                notches. While creative, 2017–2023 ScanPyramids cosmic-ray muon
                surveys have not detected continuous perimeter spiral tunnels.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Physics Simulator */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <ConstructionSimulator />
      </section>
    </div>
  );
}

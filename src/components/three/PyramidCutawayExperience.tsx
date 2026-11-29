"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  Compass,
  Layers,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Sliders,
} from "lucide-react";
import { GREAT_PYRAMID_CHAMBERS } from "@/data/pyramid-interior";
import { useExplorerStore } from "@/store/useExplorerStore";
import { checkWebGLAvailable, cn } from "@/lib/utils";
import { EpistemicBadge } from "@/components/ui/SectionHeader";

const DynamicCutawayCanvas = dynamic(
  () =>
    import("./PyramidCutawayScene").then((mod) => ({
      default: mod.PyramidCutawayCanvas,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[540px] flex flex-col items-center justify-center bg-charcoal text-desert gap-3">
        <div className="w-10 h-10 border-2 border-gold border-t-transparent rounded-full animate-spin" />
        <p className="font-display text-xs uppercase tracking-monumental text-gold">
          Loading Architectural Section Model…
        </p>
      </div>
    ),
  }
);

export function PyramidCutawayExperience({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [webglSupported, setWebglSupported] = useState(true);
  const {
    selectedChamberId,
    selectChamber,
    cutawayOpacity,
    setCutawayOpacity,
    showMasonryShell,
    toggleMasonryShell,
    showBedrockStrata,
    toggleBedrockStrata,
    showStarShafts,
    toggleStarShafts,
    showScanPyramidsVoids,
    toggleScanPyramidsVoids,
    triggerCutawayReset,
  } = useExplorerStore();

  useEffect(() => {
    setWebglSupported(checkWebGLAvailable());
  }, []);

  const activeChamber =
    GREAT_PYRAMID_CHAMBERS.find((c) => c.id === selectedChamberId) ||
    GREAT_PYRAMID_CHAMBERS[4];

  return (
    <div className="space-y-6">
      {/* Layer & Transparency Controls Bar */}
      <div className="p-4 rounded-lg border border-gold/25 bg-charcoal/90 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-inscription text-gold font-medium mr-1 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            Architectural Layers:
          </span>

          <button
            type="button"
            onClick={toggleMasonryShell}
            aria-pressed={showMasonryShell}
            className={cn(
              "px-3 py-1.5 rounded text-xs border transition-colors",
              showMasonryShell
                ? "border-gold/60 bg-gold/20 text-warmwhite"
                : "border-white/10 bg-obsidian/60 text-sandstone/70"
            )}
          >
            Masonry Core
          </button>

          <button
            type="button"
            onClick={toggleBedrockStrata}
            aria-pressed={showBedrockStrata}
            className={cn(
              "px-3 py-1.5 rounded text-xs border transition-colors",
              showBedrockStrata
                ? "border-gold/60 bg-gold/20 text-warmwhite"
                : "border-white/10 bg-obsidian/60 text-sandstone/70"
            )}
          >
            Mokattam Bedrock
          </button>

          <button
            type="button"
            onClick={toggleStarShafts}
            aria-pressed={showStarShafts}
            className={cn(
              "px-3 py-1.5 rounded text-xs border transition-colors",
              showStarShafts
                ? "border-sky-400/60 bg-sky-500/15 text-sky-100"
                : "border-white/10 bg-obsidian/60 text-sandstone/70"
            )}
          >
            4 Narrow Shafts
          </button>

          <button
            type="button"
            onClick={toggleScanPyramidsVoids}
            aria-pressed={showScanPyramidsVoids}
            className={cn(
              "px-3 py-1.5 rounded text-xs border transition-colors",
              showScanPyramidsVoids
                ? "border-teal-400/60 bg-teal-500/15 text-teal-100"
                : "border-white/10 bg-obsidian/60 text-sandstone/70"
            )}
          >
            ScanPyramids Muon Voids
          </button>
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-xs text-sandstone">
            <Sliders className="w-3.5 h-3.5 text-gold" />
            <span>Shell X-Ray:</span>
            <input
              type="range"
              min={0.05}
              max={0.7}
              step={0.05}
              value={cutawayOpacity}
              onChange={(e) => setCutawayOpacity(parseFloat(e.target.value))}
              aria-label="Outer pyramid shell transparency"
              className="w-24 accent-[#C69B50] cursor-pointer"
            />
          </label>

          <button
            type="button"
            onClick={triggerCutawayReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-gold/40 bg-gold/10 text-warmwhite hover:bg-gold hover:text-obsidian text-xs font-medium transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Section</span>
          </button>
        </div>
      </div>

      {/* Main Split Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* 3D Cross-Section Viewport */}
        <div className="lg:col-span-7 rounded-lg border border-gold/25 bg-obsidian overflow-hidden flex flex-col shadow-museum-card">
          <div
            className={cn(
              "relative w-full",
              compact ? "h-[460px]" : "h-[520px] sm:h-[620px]"
            )}
          >
            {webglSupported ? (
              <DynamicCutawayCanvas />
            ) : (
              <div className="w-full h-full p-8 flex flex-col items-center justify-center text-center bg-charcoal space-y-4">
                <Compass className="w-10 h-10 text-gold" />
                <h3 className="font-display text-xl text-warmwhite">
                  2D Architectural Elevation Register (WebGL Fallback)
                </h3>
                <p className="text-sm text-sandstone max-w-md">
                  Select any documented chamber below to inspect exact Petrie
                  metrology, elevations relative to the Giza socket pavement,
                  and structural engineering notes.
                </p>
              </div>
            )}

            {/* Color Legend Overlay */}
            <div className="pointer-events-none absolute top-3 left-3 p-2.5 rounded bg-obsidian/85 border border-white/10 text-[11px] space-y-1 text-sandstone">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#C4715E]" />
                <span>Aswan Pink Granite (King&apos;s Chamber &amp; Plugs)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#58D5C9]" />
                <span>ScanPyramids Voids (2017 &amp; 2023 Muon Data)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#7CC6FE]" />
                <span>Astronomical / Model Shafts</span>
              </div>
            </div>
          </div>

          {/* Accessible Chamber Selector Buttons */}
          <div
            role="tablist"
            aria-label="Documented Interior Spaces of Khufu's Great Pyramid"
            className="p-3 bg-charcoal border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-2"
          >
            {GREAT_PYRAMID_CHAMBERS.map((chamber) => {
              const active = activeChamber.id === chamber.id;
              return (
                <button
                  key={chamber.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => selectChamber(chamber.id)}
                  className={cn(
                    "px-3 py-2 rounded text-left text-xs border transition-all",
                    active
                      ? "border-gold bg-gold/20 text-warmwhite font-semibold"
                      : "border-white/10 bg-obsidian/65 text-sandstone hover:border-gold/40 hover:text-warmwhite"
                  )}
                >
                  <span className="block truncate">{chamber.name.split("&")[0]}</span>
                  <span className="text-[10px] text-gold/80">
                    {chamber.elevationMeters > 0
                      ? `+${chamber.elevationMeters}m`
                      : `${chamber.elevationMeters}m`}{" "}
                    elev.
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Architectural Dossier */}
        <aside
          aria-live="polite"
          className="lg:col-span-5 rounded-lg border border-gold/30 bg-charcoal/95 p-6 sm:p-7 flex flex-col justify-between shadow-museum-card space-y-6"
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-inscription text-gold font-medium">
                Documented Architectural Space
              </span>
              <EpistemicBadge category={activeChamber.epistemicNote.status} />
            </div>

            <div>
              <h3 className="font-display text-2xl sm:text-3xl text-warmwhite leading-tight">
                {activeChamber.name}
              </h3>
              {activeChamber.arabicOrHistoricalName && (
                <p className="font-editorial italic text-lg text-gold-light mt-1">
                  {activeChamber.arabicOrHistoricalName}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded bg-obsidian/75 border border-white/10">
                <span className="block text-[10px] uppercase tracking-wider text-sandstone/70">
                  Surveyed Dimensions
                </span>
                <span className="text-xs font-medium text-warmwhite">
                  {activeChamber.dimensions}
                </span>
              </div>
              <div className="p-3 rounded bg-obsidian/75 border border-white/10">
                <span className="block text-[10px] uppercase tracking-wider text-sandstone/70">
                  Elevation vs. Base Pavement
                </span>
                <span className="text-xs font-medium text-warmwhite">
                  {activeChamber.elevationMeters > 0
                    ? `+${activeChamber.elevationMeters} meters above base`
                    : `${activeChamber.elevationMeters} meters into bedrock`}
                </span>
              </div>
            </div>

            <p className="text-sm text-desert/90 leading-relaxed">
              {activeChamber.description}
            </p>

            <div className="space-y-2.5">
              <h4 className="text-xs uppercase tracking-inscription text-gold font-medium">
                Structural &amp; Archaeological Evidence
              </h4>
              <ul className="space-y-2 text-xs text-sandstone/95 leading-relaxed">
                {activeChamber.engineeringHighlights.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 rounded border border-gold/25 bg-obsidian/80 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-gold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Historiographical Note ({activeChamber.epistemicNote.status})</span>
            </div>
            <p className="text-xs text-sandstone/90 leading-relaxed">
              {activeChamber.epistemicNote.explanation}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

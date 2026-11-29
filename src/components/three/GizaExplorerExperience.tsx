"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Compass,
  Eye,
  EyeOff,
  Info,
  Moon,
  RotateCcw,
  Sun,
  Sunset,
  ArrowUpRight,
  Layers,
} from "lucide-react";
import { GIZA_MONUMENTS } from "@/data/giza-monuments";
import { useExplorerStore, LightingPreset } from "@/store/useExplorerStore";
import { checkWebGLAvailable, cn } from "@/lib/utils";
import { EpistemicBadge } from "@/components/ui/SectionHeader";

const DynamicGizaCanvas = dynamic(
  () =>
    import("./GizaPlateauScene").then((mod) => ({
      default: mod.GizaPlateauCanvas,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[540px] flex flex-col items-center justify-center bg-charcoal text-desert gap-3">
        <div className="w-10 h-10 border-2 border-gold border-t-transparent rounded-full animate-spin" />
        <p className="font-display text-xs uppercase tracking-monumental text-gold">
          Reconstructing 3D Giza Plateau Topography…
        </p>
      </div>
    ),
  }
);

const PRESET_BUTTONS = [
  { key: "overview", label: "Plateau Overview" },
  { key: "diagonal", label: "SW–NE Diagonal" },
  { key: "khufu", label: "Akhet-Khufu" },
  { key: "sphinx", label: "Sphinx & Causeway" },
  { key: "aerial", label: "Survey Plan View" },
];

const LIGHTING_OPTIONS: { key: LightingPreset; label: string; icon: React.ReactNode }[] = [
  { key: "golden-hour", label: "Golden Dusk", icon: <Sunset className="w-3.5 h-3.5" /> },
  { key: "high-noon", label: "Solar Noon", icon: <Sun className="w-3.5 h-3.5" /> },
  { key: "starry-night", label: "Stellar Night", icon: <Moon className="w-3.5 h-3.5" /> },
];

export function GizaExplorerExperience({
  embeddedPreview = false,
}: {
  embeddedPreview?: boolean;
}) {
  const [webglSupported, setWebglSupported] = useState(true);
  const {
    selectedMonumentId,
    selectMonument,
    lightingPreset,
    setLightingPreset,
    showPlateauLabels,
    togglePlateauLabels,
    cameraPresetKey,
    setCameraPresetKey,
    triggerCameraReset,
  } = useExplorerStore();

  useEffect(() => {
    setWebglSupported(checkWebGLAvailable());
  }, []);

  const activeMonument =
    GIZA_MONUMENTS.find((m) => m.id === selectedMonumentId) || GIZA_MONUMENTS[0];

  return (
    <div className="space-y-6">
      {/* Reconstruction Transparency Notice */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded border border-gold/25 bg-charcoal/80 text-xs text-sandstone">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-gold shrink-0" />
          <span>
            <strong className="text-warmwhite">Interactive 3D Architectural Reconstruction:</strong>{" "}
            Scaled procedural masonry topography aligned to the Harvard Digital Giza &amp; Petrie trigonometric survey. Drag to orbit, scroll to zoom, right-drag to pan, or select any monument.
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlateauLabels}
            aria-pressed={showPlateauLabels}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded border border-gold/30 bg-obsidian/70 text-desert hover:border-gold transition-colors"
          >
            {showPlateauLabels ? (
              <>
                <Eye className="w-3.5 h-3.5 text-gold" />
                <span>Labels On</span>
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5 text-sandstone" />
                <span>Labels Off</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={triggerCameraReset}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded border border-gold/40 bg-gold/10 text-warmwhite hover:bg-gold hover:text-obsidian transition-colors font-medium"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Camera</span>
          </button>
        </div>
      </div>

      {/* Main Split Grid: 3D Viewport + Curatorial Inspector Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left/Center 3D Viewport */}
        <div className="lg:col-span-8 flex flex-col rounded-lg border border-gold/25 bg-charcoal overflow-hidden shadow-museum-card">
          {/* Top Camera & Time-of-Day Control Bar */}
          <div className="p-3 bg-obsidian/90 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Camera Presets"
              className="flex flex-wrap items-center gap-1.5"
            >
              {PRESET_BUTTONS.map((preset) => (
                <button
                  key={preset.key}
                  type="button"
                  onClick={() => setCameraPresetKey(preset.key)}
                  className={cn(
                    "px-2.5 py-1.5 rounded text-xs transition-colors border",
                    cameraPresetKey === preset.key
                      ? "bg-gold text-obsidian border-gold font-semibold"
                      : "bg-charcoal/80 text-desert/85 border-white/10 hover:border-gold/40"
                  )}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Atmospheric Lighting"
              className="flex items-center gap-1 bg-charcoal p-1 rounded border border-white/10"
            >
              {LIGHTING_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setLightingPreset(opt.key)}
                  aria-pressed={lightingPreset === opt.key}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs transition-colors",
                    lightingPreset === opt.key
                      ? "bg-gold/25 text-gold font-medium border border-gold/40"
                      : "text-sandstone/80 hover:text-warmwhite"
                  )}
                >
                  {opt.icon}
                  <span className="hidden sm:inline">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 3D Canvas or Graceful WebGL Fallback */}
          <div
            className={cn(
              "relative w-full",
              embeddedPreview ? "h-[460px] sm:h-[520px]" : "h-[500px] sm:h-[620px]"
            )}
          >
            {webglSupported ? (
              <DynamicGizaCanvas isCompactPreview={embeddedPreview} />
            ) : (
              <div className="w-full h-full p-8 flex flex-col justify-center items-center text-center bg-charcoal space-y-4">
                <Compass className="w-10 h-10 text-gold" />
                <h3 className="font-display text-xl text-warmwhite">
                  Interactive Topographical Atlas Mode (WebGL Unavailable)
                </h3>
                <p className="text-sm text-sandstone max-w-lg">
                  Hardware 3D acceleration is disabled in your current browser
                  environment. Use the accessible monument selector buttons
                  below to inspect full architectural measurements, elevations,
                  and historical records for all seven Giza structures.
                </p>
              </div>
            )}

            {/* North Cardinal Compass Overlay */}
            <div className="pointer-events-none absolute bottom-3 left-3 px-3 py-1.5 rounded bg-obsidian/80 border border-gold/30 text-[11px] text-desert flex items-center gap-2">
              <Compass className="w-3.5 h-3.5 text-gold" />
              <span>True North (-Z) · 0°03&apos; Alignment</span>
            </div>
          </div>

          {/* Accessible Keyboard Monument Selector Strip */}
          <div
            role="tablist"
            aria-label="Select Giza Plateau Monument"
            className="p-3 bg-obsidian/95 border-t border-white/10 flex items-center gap-2 overflow-x-auto"
          >
            {GIZA_MONUMENTS.map((monument) => {
              const selected = activeMonument.id === monument.id;
              return (
                <button
                  key={monument.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => selectMonument(monument.id)}
                  className={cn(
                    "px-3 py-2 rounded text-xs whitespace-nowrap transition-all border shrink-0",
                    selected
                      ? "border-gold bg-gold/20 text-warmwhite font-medium"
                      : "border-white/10 bg-charcoal/60 text-sandstone hover:border-gold/40 hover:text-warmwhite"
                  )}
                >
                  {monument.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Monument Inspector Panel */}
        <aside
          aria-live="polite"
          className="lg:col-span-4 rounded-lg border border-gold/30 bg-charcoal/95 p-6 flex flex-col justify-between shadow-museum-card space-y-6"
        >
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-2">
              <span className="text-[11px] uppercase tracking-inscription text-gold font-medium">
                {activeMonument.category}
              </span>
              <EpistemicBadge category={activeMonument.epistemicStatus} />
            </div>

            <div>
              <h3 className="font-display text-2xl text-warmwhite leading-snug">
                {activeMonument.name}
              </h3>
              <p className="font-editorial italic text-lg text-gold-light mt-0.5">
                {activeMonument.egyptianName}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="p-2.5 rounded bg-obsidian/70 border border-white/10">
                <span className="block text-[10px] uppercase tracking-wider text-sandstone/70">
                  Ruler / Attribution
                </span>
                <span className="text-xs font-medium text-warmwhite">
                  {activeMonument.ruler}
                </span>
              </div>
              <div className="p-2.5 rounded bg-obsidian/70 border border-white/10">
                <span className="block text-[10px] uppercase tracking-wider text-sandstone/70">
                  Chronology
                </span>
                <span className="text-xs font-medium text-warmwhite">
                  {activeMonument.dateRange}
                </span>
              </div>
              {activeMonument.originalHeightMeters && (
                <div className="p-2.5 rounded bg-obsidian/70 border border-white/10">
                  <span className="block text-[10px] uppercase tracking-wider text-sandstone/70">
                    Height (Orig. / Now)
                  </span>
                  <span className="text-xs font-medium text-warmwhite">
                    {activeMonument.originalHeightMeters}m /{" "}
                    {activeMonument.currentHeightMeters}m
                  </span>
                </div>
              )}
              {activeMonument.baseLengthMeters && (
                <div className="p-2.5 rounded bg-obsidian/70 border border-white/10">
                  <span className="block text-[10px] uppercase tracking-wider text-sandstone/70">
                    Base / Length
                  </span>
                  <span className="text-xs font-medium text-warmwhite">
                    {activeMonument.baseLengthMeters} meters
                  </span>
                </div>
              )}
            </div>

            <p className="text-sm text-desert/90 leading-relaxed">
              {activeMonument.summary}
            </p>

            <div className="space-y-2">
              <h4 className="text-xs uppercase tracking-inscription text-gold flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" />
                Architectural Specifications
              </h4>
              <ul className="space-y-2 text-xs text-sandstone/90 leading-relaxed">
                {activeMonument.architecturalDetails.map((detail, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-gold mt-0.5">◆</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
            <div className="text-[11px] text-sandstone/70">
              <strong className="text-desert">Materiality:</strong>{" "}
              {activeMonument.primaryMaterial}
            </div>
            <Link
              href={activeMonument.exploreHref}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-gold text-obsidian font-semibold text-xs uppercase tracking-inscription hover:bg-gold-light transition-colors"
            >
              <span>Explore {activeMonument.name} In-Depth</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

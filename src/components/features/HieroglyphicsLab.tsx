"use client";

import React, { useState } from "react";
import { HIEROGLYPH_SIGNS } from "@/data/educational-features";
import { PHARAOH_PROFILES } from "@/data/pharaohs";
import { RotateCcw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function HieroglyphicsLab() {
  const [selectedSignId, setSelectedSignId] = useState(HIEROGLYPH_SIGNS[0].id);
  const [cartoucheSequence, setCartoucheSequence] = useState<string[]>([
    "kh",
    "w-chick",
    "f-viper",
    "w-chick",
  ]);
  const [categoryFilter, setCategoryFilter] = useState<string>("All");

  const activeSign =
    HIEROGLYPH_SIGNS.find((s) => s.id === selectedSignId) || HIEROGLYPH_SIGNS[0];

  const filteredSigns =
    categoryFilter === "All"
      ? HIEROGLYPH_SIGNS
      : HIEROGLYPH_SIGNS.filter((s) => s.category === categoryFilter);

  const composedSigns = cartoucheSequence
    .map((id) => HIEROGLYPH_SIGNS.find((s) => s.id === id))
    .filter(Boolean);

  const loadRoyalPreset = (preset: "khufu" | "khafre" | "menkaure" | "akhet") => {
    if (preset === "khufu") setCartoucheSequence(["kh", "w-chick", "f-viper", "w-chick"]);
    if (preset === "khafre") setCartoucheSequence(["ra", "kh", "f-viper"]);
    if (preset === "menkaure") setCartoucheSequence(["ra", "mn-board", "ka"]);
    if (preset === "akhet") setCartoucheSequence(["akhet", "mer", "ankh", "djed"]);
  };

  return (
    <div className="rounded-xl border border-gold/25 bg-charcoal/95 p-6 sm:p-8 shadow-museum-card space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="text-xs uppercase tracking-monumental text-gold">
            Interactive Epigraphy Studio
          </span>
          <h3 className="font-display text-2xl sm:text-3xl text-warmwhite mt-1">
            Medju Netjer — Sacred Hieroglyphics &amp; Royal Cartouche Decoder
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", "Architectural Term", "Royal & Sacred Ideogram", "Uniliteral Phonogram"].map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={cn(
                  "px-3 py-1.5 rounded text-xs border transition-colors",
                  categoryFilter === cat
                    ? "bg-gold text-obsidian border-gold font-semibold"
                    : "bg-obsidian/70 text-sandstone border-white/10 hover:border-gold/40"
                )}
              >
                {cat}
              </button>
            )
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sign Lexicon Grid */}
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs text-sandstone">
            Click any Old Kingdom Gardiner sign to inspect its phonetic value, or{" "}
            <strong className="text-warmwhite">double-click / press &ldquo;+ Inscribe&rdquo;</strong> to
            add it to the royal cartouche ring.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {filteredSigns.map((sign) => {
              const isSelected = sign.id === activeSign.id;
              return (
                <div
                  key={sign.id}
                  onClick={() => setSelectedSignId(sign.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedSignId(sign.id);
                    }
                  }}
                  className={cn(
                    "p-3.5 rounded-lg border transition-all cursor-pointer flex flex-col justify-between gap-2",
                    isSelected
                      ? "border-gold bg-gold/15 shadow-gold-glow"
                      : "border-white/10 bg-obsidian/70 hover:border-gold/40"
                  )}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-3xl text-warmwhite leading-none select-none">
                      {sign.glyph}
                    </span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-charcoal text-gold border border-gold/25">
                      {sign.gardinerCode}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-warmwhite">
                      {sign.meaning}
                    </p>
                    <p className="text-[11px] text-sandstone/80">
                      {sign.transliteration}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSignId(sign.id);
                      if (cartoucheSequence.length < 7) {
                        setCartoucheSequence((prev) => [...prev, sign.id]);
                      }
                    }}
                    className="mt-1 w-full py-1 rounded text-[11px] uppercase tracking-wider border border-gold/35 bg-charcoal hover:bg-gold hover:text-obsidian text-desert transition-colors"
                  >
                    + Inscribe in Shenu
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Active Sign Analysis + Live Royal Cartouche */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          {/* Active Sign Inspector */}
          <div className="p-5 rounded-lg border border-gold/30 bg-obsidian/85 space-y-3">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg border border-gold/40 bg-charcoal flex items-center justify-center text-4xl text-gold">
                {activeSign.glyph}
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-inscription text-gold">
                  Gardiner {activeSign.gardinerCode} · {activeSign.category}
                </span>
                <h4 className="font-display text-xl text-warmwhite">
                  {activeSign.meaning}
                </h4>
                <p className="text-xs text-desert">
                  Transliteration: <strong>{activeSign.transliteration}</strong>
                </p>
              </div>
            </div>
            <p className="text-xs text-sandstone/90 leading-relaxed">
              {activeSign.symbolDescription}
            </p>
          </div>

          {/* Interactive Royal Shenu Cartouche Builder */}
          <div className="p-5 rounded-lg border border-gold/30 bg-obsidian/90 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-inscription text-gold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Live Shenu Cartouche Ring
              </span>
              <button
                type="button"
                onClick={() => setCartoucheSequence([])}
                className="inline-flex items-center gap-1 text-[11px] text-sandstone hover:text-warmwhite"
              >
                <RotateCcw className="w-3 h-3" />
                Clear
              </button>
            </div>

            {/* Golden Oval Cartouche Representation */}
            <div className="flex items-center justify-center py-4">
              <div className="inline-flex items-center px-6 py-3 rounded-full border-2 border-gold bg-charcoal shadow-gold-glow min-h-[68px] min-w-[230px] justify-center gap-3 relative">
                {composedSigns.length === 0 ? (
                  <span className="text-xs text-sandstone/60 italic">
                    Select signs to inscribe royal cartouche…
                  </span>
                ) : (
                  composedSigns.map((s, idx) => (
                    <button
                      key={`${s!.id}-${idx}`}
                      type="button"
                      title="Click to remove glyph"
                      onClick={() =>
                        setCartoucheSequence((prev) =>
                          prev.filter((_, i) => i !== idx)
                        )
                      }
                      className="text-3xl text-warmwhite hover:text-gold transition-colors"
                    >
                      {s!.glyph}
                    </button>
                  ))
                )}
                {/* Vertical knot bar of the Shenu cartouche */}
                <span
                  aria-hidden="true"
                  className="ml-2 w-1.5 h-10 bg-gold rounded-full"
                />
              </div>
            </div>

            {/* Phonetic Reading Output */}
            <div className="text-center space-y-1">
              <p className="text-xs uppercase tracking-wider text-gold">
                Phonetic Reading:{" "}
                <span className="text-warmwhite font-semibold">
                  {composedSigns.length > 0
                    ? composedSigns.map((s) => s!.phoneticValue).join(" · ")
                    : "—"}
                </span>
              </p>
              <p className="text-[11px] text-sandstone/80">
                Meaning Gloss:{" "}
                {composedSigns.length > 0
                  ? composedSigns.map((s) => s!.meaning.split("/")[0].trim()).join(" + ")
                  : "Empty cartouche"}
              </p>
            </div>

            {/* Historical Royal Presets */}
            <div className="pt-3 border-t border-white/10 space-y-2">
              <span className="block text-[10px] uppercase tracking-wider text-sandstone/75">
                Load Fourth Dynasty Inscription Preset:
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => loadRoyalPreset("khufu")}
                  className="px-2.5 py-1 rounded text-[11px] border border-gold/30 bg-charcoal text-desert hover:border-gold"
                >
                  Khufu (Kh-w-f-w)
                </button>
                <button
                  type="button"
                  onClick={() => loadRoyalPreset("khafre")}
                  className="px-2.5 py-1 rounded text-[11px] border border-gold/30 bg-charcoal text-desert hover:border-gold"
                >
                  Khafre (Ra-Kh-f)
                </button>
                <button
                  type="button"
                  onClick={() => loadRoyalPreset("menkaure")}
                  className="px-2.5 py-1 rounded text-[11px] border border-gold/30 bg-charcoal text-desert hover:border-gold"
                >
                  Menkaure (Ra-Mn-Ka)
                </button>
                <button
                  type="button"
                  onClick={() => loadRoyalPreset("akhet")}
                  className="px-2.5 py-1 rounded text-[11px] border border-gold/30 bg-charcoal text-desert hover:border-gold"
                >
                  Akhet-Mer Blessing
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Authentic Royal Cartouches Strip */}
      <div className="pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-5 gap-3">
        {PHARAOH_PROFILES.map((p) => (
          <div
            key={p.id}
            className="p-3 rounded border border-white/10 bg-obsidian/60 text-center space-y-1"
          >
            <p className="text-xl text-gold tracking-widest">
              {p.cartoucheGlyphs.join("")}
            </p>
            <p className="font-display text-xs text-warmwhite">{p.name}</p>
            <p className="text-[10px] text-sandstone/70">{p.reignDates}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

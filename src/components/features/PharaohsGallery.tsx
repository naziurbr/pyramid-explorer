"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PHARAOH_PROFILES } from "@/data/pharaohs";
import { EpistemicBadge } from "@/components/ui/SectionHeader";
import {
  HistoricalFigureStage,
  MonumentalChapterHeader,
  PortraitHotspot,
} from "@/components/storytelling/StorytellingPrimitives";
import {
  ChapterRibbonNav,
  ChapterAnchorItem,
} from "@/components/storytelling/ChapterRibbonNav";
import { Crown, Landmark, ScrollText, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const PHARAOH_HOTSPOTS: Record<string, PortraitHotspot[]> = {
  djoser: [
    {
      id: "djoser-plan",
      xPercent: 52,
      yPercent: 68,
      title: "Imhotep's Papyrus Blueprint",
      detail:
        "Statue base JE 49889 at Saqqara pairs King Netjerikhet Djoser directly with Chancellor Imhotep—celebrating the first monumental stone enclosure in human history.",
      source: "Egyptian Museum Cairo (JE 49889)",
    },
  ],
  sneferu: [
    {
      id: "sneferu-crown",
      xPercent: 49,
      yPercent: 35,
      title: "3.6 Million m³ Quarried Across Three Pyramids",
      detail:
        "Sneferu's engineers solved settlement cracking mid-build at the Bent Pyramid (54° → 43°), paving the way for the Red Pyramid and Giza.",
      source: "Rainer Stadelmann & Palermo Stone",
    },
  ],
  khufu: [
    {
      id: "khufu-ivory",
      xPercent: 48,
      yPercent: 42,
      title: "7.5 cm Abydos Ivory Statuette (JE 36143)",
      detail:
        "Excavated by Flinders Petrie in 1903; workmen sieved temple mud for three weeks to reunite Khufu's tiny 2.5 cm head with his inscribed throne.",
      source: "Petrie (1903) / Cairo Museum",
    },
  ],
  khafre: [
    {
      id: "khafre-horus",
      xPercent: 27,
      yPercent: 20,
      title: "Protective Falcon of Horus",
      detail:
        "Carved in Nubian anorthosite gneiss; Horus's wings stay hidden from frontal view, revealing king and god united when viewed in profile.",
      source: "Auguste Mariette (1860) / Cairo JE 10062",
    },
  ],
  menkaure: [
    {
      id: "menkaure-granite",
      xPercent: 58,
      yPercent: 38,
      title: "Sixteen Courses of Aswan Red Granite",
      detail:
        "Rather than competing in sheer limestone bulk, Menkaure sheathed his pyramid's lower courses in polished Aswan granite and commissioned luminous greywacke triads.",
      source: "Harvard–MFA Boston Expedition (George Reisner)",
    },
  ],
};

const PHARAOH_QUOTES: Record<string, { quote: string; attr: string }> = {
  djoser: {
    quote: "Raise six steps of white stone above Saqqara so the King may ascend among the Imperishable Stars.",
    attr: "Third Dynasty Royal Theology",
  },
  sneferu: {
    quote: "Lower the angle from 54 to 43 degrees—we learn from the desert rock until geometry holds.",
    attr: "Dahshur Engineering Shift",
  },
  khufu: {
    quote: "Six million tons on the Giza horizon, yet posterity shall know my face from three inches of carved ivory.",
    attr: "Abydos Statuette JE 36143",
  },
  khafre: {
    quote: "Carve the quarry bedrock beside my Valley Temple into a living lion facing the rising sun.",
    attr: "Shesep-ankh (Great Sphinx)",
  },
  menkaure: {
    quote: "Clad the base in rose granite from Aswan—eternal perfection outshines raw mass.",
    attr: "Netjer-er-Menkaure Complex",
  },
};

const PAGE_CHAPTERS: ChapterAnchorItem[] = [
  { id: "monarchs-stage", number: "01", shortTitle: "Royal Sovereigns", era: "2670–2503 BCE" },
  { id: "architects-stage", number: "02", shortTitle: "Viziers & Captains", era: "2580–2566 BCE" },
];

export function PharaohsGallery() {
  const [selectedId, setSelectedId] = useState<string>("khufu");
  const activePharaoh =
    PHARAOH_PROFILES.find((p) => p.id === selectedId) || PHARAOH_PROFILES[2];

  const quoteData = PHARAOH_QUOTES[activePharaoh.id] || PHARAOH_QUOTES.khufu;
  const hotspots = PHARAOH_HOTSPOTS[activePharaoh.id] || [];

  return (
    <div className="pt-28 pb-24 max-w-[1420px] mx-auto px-6 lg:px-10 space-y-24 stone-grain">
      <ChapterRibbonNav chapters={PAGE_CHAPTERS} />

      {/* CHAPTER 01: ROYAL SOVEREIGNS */}
      <section id="monarchs-stage" className="scroll-mt-28 space-y-14">
        <MonumentalChapterHeader
          number="01"
          eraLabel="Third & Fourth Dynasties · c. 2670–2503 BCE"
          kicker="Sovereigns of the Old Kingdom"
          headlineStart="PHARAOHS WHO TURNED"
          headlineAccent="LIMESTONE & GRANITE"
          headlineEnd="INTO COSMIC ORDER"
          lead="Select any monarch to inspect his royal portrait, Shenu cartouche, '?' sculptural details, and architectural legacy."
        />

        {/* Interactive Monarch Selector Strip */}
        <div
          role="tablist"
          aria-label="Select Old Kingdom Pharaoh"
          className="grid grid-cols-2 sm:grid-cols-5 gap-3"
        >
          {PHARAOH_PROFILES.map((p) => {
            const active = p.id === activePharaoh.id;
            return (
              <button
                key={p.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedId(p.id)}
                className={cn(
                  "p-4 rounded-xl border text-left transition-all space-y-1.5",
                  active
                    ? "border-gold bg-gold/15 shadow-gold-glow"
                    : "border-white/10 bg-charcoal/80 hover:border-gold/40"
                )}
              >
                <span className="block text-xl text-gold">
                  {p.cartoucheGlyphs.join("")}
                </span>
                <span className="block font-display text-sm sm:text-base text-warmwhite">
                  {p.name}
                </span>
                <span className="block text-[11px] font-mono text-sandstone/80">
                  {p.reignDates.split("(")[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Expressive Portrait Stage + Royal Dossier */}
        <article
          aria-live="polite"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center rounded-2xl border border-gold/30 bg-charcoal/85 p-7 sm:p-12 shadow-museum-card"
        >
          <div className="lg:col-span-5">
            <HistoricalFigureStage
              key={activePharaoh.id}
              name={activePharaoh.name}
              roleTitle={`${activePharaoh.horusName} · Greek: ${activePharaoh.greekName}`}
              eraDate={activePharaoh.reignDates}
              portraitSrc={activePharaoh.image}
              portraitAlt={activePharaoh.imageAlt}
              frameShape={activePharaoh.id === "sneferu" ? "royal-oval" : "archival-rect"}
              tiltDirection="left"
              glyphSeal={activePharaoh.cartoucheGlyphs[1] || "𓇳"}
              epistemicStatus={activePharaoh.epistemicStatus}
              scribeQuote={quoteData.quote}
              scribeAttribution={quoteData.attr}
              hotspots={hotspots}
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-inscription text-gold font-medium">
                <Crown className="w-4 h-4" />
                {activePharaoh.dynasty}
              </span>
              <div className="flex items-center gap-3">
                <span className="text-xl text-gold tracking-widest px-3 py-1 rounded-full border border-gold/35 bg-obsidian">
                  {activePharaoh.cartoucheGlyphs.join("")}
                </span>
                <EpistemicBadge category={activePharaoh.epistemicStatus} />
              </div>
            </div>

            <div>
              <h2 className="font-display text-3xl sm:text-5xl text-warmwhite">
                {activePharaoh.name}
              </h2>
              <p className="font-editorial italic text-xl text-gold-light mt-1">
                {activePharaoh.royalTitle}
              </p>
            </div>

            <p className="text-sm sm:text-base text-desert/95 leading-relaxed">
              {activePharaoh.biography}
            </p>

            <div className="p-5 rounded-lg border border-gold/25 bg-obsidian/80 space-y-2">
              <h3 className="text-xs uppercase tracking-inscription text-gold flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5" />
                Architectural &amp; Engineering Legacy
              </h3>
              <p className="text-sm text-sandstone leading-relaxed">
                {activePharaoh.architecturalLegacy}
              </p>
            </div>

            <div className="p-5 rounded-lg border border-white/10 bg-obsidian/55 space-y-2">
              <h3 className="text-xs uppercase tracking-inscription text-desert flex items-center gap-1.5">
                <ScrollText className="w-3.5 h-3.5 text-gold" />
                Historiography &amp; Primary Sources
              </h3>
              <p className="text-xs text-sandstone/90 leading-relaxed">
                {activePharaoh.historiographyNote}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {activePharaoh.majorMonuments.map((m, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded bg-obsidian border border-gold/20 text-xs text-desert"
                  >
                    {m}
                  </span>
                ))}
              </div>
              <Link
                href="/explore-giza"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-inscription text-gold font-semibold hover:text-warmwhite"
              >
                <span>Inspect Giza Monuments in 3D</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </article>
      </section>

      {/* CHAPTER 02: THE ARCHITECTS, VIZIERS & EXPEDITION CAPTAINS */}
      <section
        id="architects-stage"
        className="scroll-mt-28 space-y-14 pt-12 border-t border-gold/20"
      >
        <MonumentalChapterHeader
          number="02"
          eraLabel="Fourth Dynasty Civil Administration · c. 2585–2560 BCE"
          kicker="The Masterminds Behind the Pharaohs"
          headlineStart="MEET THE ARCHITECTS, VIZIERS &amp;"
          headlineAccent="RIVER CAPTAINS"
          headlineEnd="WHO BUILT GIZA"
          lead="Pyramids were engineered by flesh-and-blood people whose portraits, tombs, and handwritten logbooks survive to this day."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <HistoricalFigureStage
            name="Vizier Hemiunu"
            roleTitle="Overseer of All Construction Projects of Khufu"
            eraDate="Western Cemetery Mastaba G 4000"
            portraitSrc="/images/hemiunu-vizier-portrait.jpg"
            portraitAlt="Painted limestone portrait of Vizier Hemiunu"
            tiltDirection="left"
            glyphSeal="𓉴"
            epistemicStatus="Established Fact"
            scribeQuote="Every granite beam in the King's Chamber crossed my planning boards."
            scribeAttribution="Nephew of Khufu"
            hotspots={[
              {
                id: "h-statue",
                xPercent: 50,
                yPercent: 34,
                title: "Mastaba G 4000 Portrait",
                detail:
                  "Excavated in 1912 by Hermann Junker; Hemiunu's realistic portrait once had inlaid rock-crystal eyes framed in copper.",
                source: "Pelizaeus-Museum Hildesheim",
              },
            ]}
          />

          <HistoricalFigureStage
            name="Vizier Ankhhaf"
            roleTitle="Half-Brother of Khufu & Director of Ro-She Khufu Harbor"
            eraDate="Eastern Cemetery Mastaba G 7510"
            portraitSrc="/images/ankhhaf-bust-portrait.jpg"
            portraitAlt="Painted limestone bust of Vizier Ankhhaf"
            frameShape="royal-oval"
            tiltDirection="none"
            glyphSeal="𓋹"
            epistemicStatus="Established Fact"
            scribeQuote="Unload the Tura casing barges before the Nile flood recedes!"
            scribeAttribution="Named in Merer's Papyri"
            hotspots={[
              {
                id: "a-bust",
                xPercent: 52,
                yPercent: 40,
                title: "Plaster-Modeled Individualism",
                detail:
                  "Sculpted in thin gypsum plaster over limestone and painted warm ochre, Ankhhaf's bust shows receding hair, subtle eye bags, and calm authority.",
                source: "MFA Boston 27.442 / Digital Giza",
              },
            ]}
          />

          <HistoricalFigureStage
            name="Inspector Merer"
            roleTitle="Commander of the 40-Man Boat Phyle 'Ta-Wer'"
            eraDate="Wadi al-Jarf Papyrus Jarf A & B"
            portraitSrc="/images/inspector-merer-portrait.jpg"
            portraitAlt="Documentary reconstruction of Inspector Merer with papyrus logbooks"
            tiltDirection="right"
            glyphSeal="𓊝"
            epistemicStatus="Established Fact"
            scribeQuote="Two to three round trips from Tura to Giza every ten-day week."
            scribeAttribution="Year 27 Logbook"
            hotspots={[
              {
                id: "m-log",
                xPercent: 75,
                yPercent: 70,
                title: "Eyewitness Stone-Hauling Logs",
                detail:
                  "Merer's surviving papyrus spreadsheets prove fine Tura casing stone traveled entirely by river and artificial canal right up to Giza's docks.",
                source: "Pierre Tallet, IFAO (2017)",
              },
            ]}
          />
        </div>
      </section>
    </div>
  );
}

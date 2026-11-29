"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowDown,
  ArrowRight,
  Compass,
  HelpCircle,
  Layers,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EpistemicBadge } from "@/components/ui/SectionHeader";
import { GIZA_MONUMENTS } from "@/data/giza-monuments";
import { GizaExplorerExperience } from "@/components/three/GizaExplorerExperience";
import { PyramidCutawayExperience } from "@/components/three/PyramidCutawayExperience";
import {
  HistoricalFigureStage,
  MonumentalChapterHeader,
  HistoricalFactCallout,
} from "@/components/storytelling/StorytellingPrimitives";
import {
  ChapterRibbonNav,
  ChapterAnchorItem,
} from "@/components/storytelling/ChapterRibbonNav";
import { EraTransitionBridge } from "@/components/storytelling/EraTransitionBridge";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const HOME_CHAPTERS: ChapterAnchorItem[] = [
  { id: "prologue-hero", number: "00", shortTitle: "Prologue: Akhet-Khufu", era: "2560 BCE" },
  { id: "chapter-01-imhotep", number: "01", shortTitle: "Imhotep's Stone Revolution", era: "c. 2670 BCE" },
  { id: "chapter-02-sneferu", number: "02", shortTitle: "Sneferu's 9-Million-Ton Lab", era: "c. 2600 BCE" },
  { id: "chapter-03-khufu", number: "03", shortTitle: "Khufu & Vizier Hemiunu", era: "c. 2589 BCE" },
  { id: "chapter-04-plateau-3d", number: "04", shortTitle: "3D Giza Necropolis", era: "c. 2550 BCE" },
  { id: "chapter-05-merer", number: "05", shortTitle: "Inspector Merer's Logbook", era: "Year 27 Khufu" },
  { id: "chapter-06-interior-3d", number: "06", shortTitle: "Inside the Great Pyramid", era: "+43m Core" },
  { id: "chapter-07-khafre", number: "07", shortTitle: "Khafre, Horus & the Sphinx", era: "c. 2540 BCE" },
  { id: "chapter-08-petrie", number: "08", shortTitle: "Petrie's Theodolite Survey", era: "1880–1882 CE" },
  { id: "chapter-09-muons", number: "09", shortTitle: "Cosmic-Ray Muon Voids", era: "2017–2023 CE" },
];

export function HomeExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [selectedToolSpot, setSelectedToolSpot] = useState<
    "chisel" | "pounder" | "plumb"
  >("pounder");

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      gsap.from(".hero-reveal", {
        y: 28,
        opacity: 0,
        duration: 1.05,
        stagger: 0.13,
        ease: "power3.out",
      });

      gsap.to(".hero-backdrop-img", {
        scale: 1.08,
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".chapter-reveal").forEach((section) => {
        gsap.from(section, {
          y: 38,
          opacity: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 84%",
            toggleActions: "play none none none",
          },
        });
      });
    },
    { scope: rootRef, dependencies: [prefersReducedMotion] }
  );

  const threePyramids = GIZA_MONUMENTS.slice(0, 3);

  return (
    <div ref={rootRef} className="relative overflow-hidden stone-grain">
      {/* Persistent Right-Edge Chronological Era Pennant & Chapter Drawer */}
      <ChapterRibbonNav chapters={HOME_CHAPTERS} />

      {/* =====================================================================
          PROLOGUE (00): CINEMATIC FULL-SCREEN GIZA HERO
         ===================================================================== */}
      <section
        id="prologue-hero"
        className="hero-section relative min-h-[96vh] flex items-center justify-center pt-24 pb-16 px-6 lg:px-12 overflow-hidden border-b border-gold/25"
      >
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/images/giza-hero-sunset.jpg"
            alt="The three Great Pyramids of Giza illuminated by golden dusk light across the desert plateau"
            fill
            priority
            sizes="100vw"
            className="hero-backdrop-img object-cover object-center scale-102"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-obsidian/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/92 via-obsidian/45 to-obsidian/75" />
        </div>

        <div className="relative z-10 max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-6">
            <div className="hero-reveal inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-gold/45 bg-obsidian/80 backdrop-blur-sm">
              <span className="text-gold text-sm" aria-hidden="true">
                𓈌
              </span>
              <span className="text-[11px] uppercase tracking-monumental text-desert font-medium">
                9-Chapter Interactive Museum Chronicle · Giza Necropolis
              </span>
            </div>

            <h1 className="hero-reveal font-display text-4xl sm:text-6xl lg:text-7xl text-warmwhite leading-[1.05] tracking-wide uppercase">
              DISCOVER THE{" "}
              <span className="text-gold">LIVING HORIZON</span> OF ANCIENT
              EGYPT
            </h1>

            <p className="hero-reveal font-editorial text-2xl sm:text-3xl text-desert/95 max-w-2xl leading-relaxed">
              Not a static textbook—an unfolding 4,700-year visual journey
              through the architects, river captains, pharaohs, and physicists
              who shaped and decoded the Pyramids of Giza.
            </p>

            {/* Intriguing Opening Teaser Questions (Inspired by Reference Curatorial Hook) */}
            <div className="hero-reveal grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 max-w-2xl">
              <a
                href="#chapter-03-khufu"
                className="p-3 rounded-lg border border-gold/30 bg-obsidian/75 hover:border-gold transition-colors text-xs text-desert/90"
              >
                <strong className="block text-gold font-display uppercase text-[10px] tracking-wider mb-0.5">
                  Ch. 03 Paradox
                </strong>
                Why is the builder of a 6-million-ton pyramid known from a 7.5 cm
                ivory statuette?
              </a>
              <a
                href="#chapter-05-merer"
                className="p-3 rounded-lg border border-gold/30 bg-obsidian/75 hover:border-gold transition-colors text-xs text-desert/90"
              >
                <strong className="block text-gold font-display uppercase text-[10px] tracking-wider mb-0.5">
                  Ch. 05 Eyewitness
                </strong>
                How did Inspector Merer&apos;s 40-man boat crew log every Tura
                limestone voyage?
              </a>
              <a
                href="#chapter-06-interior-3d"
                className="p-3 rounded-lg border border-gold/30 bg-obsidian/75 hover:border-gold transition-colors text-xs text-desert/90"
              >
                <strong className="block text-gold font-display uppercase text-[10px] tracking-wider mb-0.5">
                  Ch. 06 3D Cutaway
                </strong>
                What lies above the 8.6-meter corbelled vault of the Grand
                Gallery?
              </a>
            </div>

            <div className="hero-reveal pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#chapter-01-imhotep"
                className="inline-flex items-center gap-3 px-7 py-4 rounded bg-gold text-obsidian font-semibold text-xs sm:text-sm uppercase tracking-inscription hover:bg-gold-light transition-all shadow-gold-glow"
              >
                <span>Begin Chapter 01</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <Link
                href="/explore-giza"
                className="inline-flex items-center gap-3 px-7 py-4 rounded border border-gold/55 bg-obsidian/75 backdrop-blur-sm text-warmwhite font-medium text-xs sm:text-sm uppercase tracking-inscription hover:border-gold hover:bg-gold/15 transition-all"
              >
                <Compass className="w-4 h-4 text-gold" />
                <span>Jump to 3D Plateau</span>
              </Link>
            </div>
          </div>

          {/* Right Torn-Papyrus Curatorial Charter */}
          <div className="hero-reveal lg:col-span-4 space-y-4">
            <div className="rounded-xl border border-gold/35 bg-obsidian/85 backdrop-blur-md p-6 space-y-4 shadow-museum-card">
              <div className="flex items-center justify-between text-xs text-gold uppercase tracking-inscription">
                <span>Survey Anchor</span>
                <span>29°58&apos;45&quot;N · 31°08&apos;03&quot;E</span>
              </div>
              <p className="text-sm text-desert/90 leading-relaxed">
                Every portrait, artifact hotspot, and 3D cross-section in{" "}
                <strong className="text-warmwhite">Pyramid Explorer</strong>{" "}
                distinguishes verified Old Kingdom archaeology from scholarly
                interpretation and myth.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="papyrus-strip px-3 py-1 text-[10px] font-display font-bold uppercase tracking-wider">
                  Harvard Digital Giza
                </span>
                <span className="papyrus-strip px-3 py-1 text-[10px] font-display font-bold uppercase tracking-wider">
                  Wadi al-Jarf Papyri
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 01: IMHOTEP & THE BIRTH OF MONUMENTAL STONE (c. 2670 BCE)
          Composition: Asymmetric Editorial Portrait Stage + Saqqara Step Study
         ===================================================================== */}
      <section
        id="chapter-01-imhotep"
        className="chapter-reveal scroll-mt-24 py-24 lg:py-32 px-6 lg:px-12 max-w-[1380px] mx-auto space-y-16"
      >
        <MonumentalChapterHeader
          number="01"
          eraLabel="Third Dynasty · c. 2670 BCE · Saqqara"
          kicker="The First Architect in Recorded History"
          headlineStart="BEFORE IMHOTEP, ROYAL TOMBS WERE"
          headlineAccent="MUDBRICK"
          headlineEnd="AND TIMBER"
          lead="On the desert plateau overlooking Memphis, Chancellor Imhotep dared to stack six limestone mastabas into a 62.5-meter stairway to the Imperishable Stars."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Framed Portrait Stage with '?' Artifact Hotspots */}
          <div className="lg:col-span-5">
            <HistoricalFigureStage
              name="Chancellor Imhotep"
              roleTitle="Chief Sculptor, High Priest of Ra & Royal Architect"
              eraDate="Reign of Netjerikhet Djoser · c. 2670 BCE"
              portraitSrc="/images/imhotep-architect-portrait.jpg"
              portraitAlt="Limestone portrait sculpture of seated Old Kingdom architect Imhotep holding an unrolled architectural papyrus plan"
              tiltDirection="left"
              glyphSeal="𓊹"
              epistemicStatus="Established Fact"
              scribeQuote="What happens if we petrify reed, palm log, and mudbrick into eternal white limestone?"
              scribeAttribution="Saqqara Architectural Innovation"
              hotspots={[
                {
                  id: "papyrus-scroll",
                  xPercent: 52,
                  yPercent: 68,
                  title: "Unrolled Papyrus Temple Plan",
                  detail:
                    "Egyptian master builders drafted scaled orthogonal ground plans and curved vault coordinates in black and red ink on papyrus and limestone ostraca—one Third Dynasty curve-coordinate ostracon survives directly from Saqqara.",
                  source: "Jean-Philippe Lauer & Digital Giza",
                },
                {
                  id: "royal-statue-base",
                  xPercent: 28,
                  yPercent: 86,
                  title: "Imhotep's Name on Djoser's Statue Base",
                  detail:
                    "Excavated in 1926 at Saqqara (JE 49889), the base of King Djoser's own royal statue bears Imhotep's name and titles: 'Chancellor of the King of Lower Egypt, First after the King, Overseer of Sculptors.'",
                  source: "Egyptian Museum Cairo (JE 49889)",
                },
              ]}
            />
          </div>

          {/* Right: Editorial Narrative + Step Pyramid Plate */}
          <div className="lg:col-span-7 space-y-7">
            <div className="space-y-4 text-base text-desert/95 leading-relaxed">
              <p>
                For four hundred years after Egypt&apos;s unification, kings were
                buried beneath flat, rectangular mudbrick benches known today as{" "}
                <strong className="text-warmwhite">mastabas</strong>. Perishable
                beams rotted; desert winds scoured mud plaster; tomb robbers
                tunneled effortlessly through sun-dried clay.
              </p>
              <p className="text-sandstone">
                Commissioned by Pharaoh{" "}
                <strong className="text-warmwhite">Netjerikhet Djoser</strong>,
                Imhotep began with a square stone mastaba—then expanded it five
                times upward and outward until 330,400 cubic meters of dressed
                limestone rose in six monumental steps above Saqqara. Around it,
                he carved fluted stone columns imitating bundled Nile reeds and
                limestone doors Frozen forever ajar on stone hinges.
              </p>
            </div>

            <div className="relative h-64 sm:h-72 rounded-xl overflow-hidden border border-gold/30 shadow-museum-card">
              <Image
                src="/images/step-pyramid-saqqara.jpg"
                alt="The six-tiered Step Pyramid of Djoser at Saqqara with limestone colonnade"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-display text-warmwhite uppercase tracking-wider">
                  Step Pyramid Complex at Saqqara (62.5 meters · 6 Tiers)
                </span>
                <Link
                  href="/timeline"
                  className="text-gold hover:underline inline-flex items-center gap-1"
                >
                  <span>Full Third Dynasty Chronicle</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EraTransitionBridge
        fromEra="c. 2650 BCE (Saqqara Steps)"
        toEra="c. 2613 BCE (Dahshur Proving Ground)"
        caption="Within two generations, stepped stairways gave way to an audacious new goal: smooth geometric rays of stone."
        glyphs="𓉴 · 𓄤 · 𓇳"
      />

      {/* =====================================================================
          CHAPTER 02: SNEFERU'S 3-PYRAMID ENGINEERING LABORATORY (c. 2613–2589 BCE)
          Composition: Reversed Portrait + Interactive Slope Evolution Comparison
         ===================================================================== */}
      <section
        id="chapter-02-sneferu"
        className="chapter-reveal scroll-mt-24 py-20 lg:py-28 px-6 lg:px-12 bg-charcoal/55 border-y border-gold/20"
      >
        <div className="max-w-[1380px] mx-auto space-y-16">
          <MonumentalChapterHeader
            number="02"
            eraLabel="Early Fourth Dynasty · c. 2613–2589 BCE · Meidum & Dahshur"
            kicker="Trial, Settlement Cracks, and Structural Mastery"
            headlineStart="ONE PHARAOH QUARRIED"
            headlineAccent="9 MILLION TONS"
            headlineEnd="TO PERFECT THE TRUE PYRAMID"
            lead="Khufu did not invent smooth-sided pyramid engineering out of thin air. His father Sneferu built three colossal pyramids—learning directly from structural failure."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Evolution of Slope Geometry */}
            <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    step: "Attempt I · Meidum",
                    slope: "51° 50'",
                    outcome: "Begun as an 8-stepped pyramid, later encased smooth on unbonded sand/casing beds that partially sheared away.",
                  },
                  {
                    step: "Attempt II · Bent Pyramid",
                    slope: "54° → 43°",
                    outcome: "Built on desert clay shale; when ominous cracks opened inside the corridors, engineers lowered the angle mid-build!",
                  },
                  {
                    step: "Attempt III · Red Pyramid",
                    slope: "43° 22'",
                    outcome: "Laid in flat horizontal courses at a gentle 43° slope—humanity's first completed, crack-free smooth true pyramid.",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl border border-gold/25 bg-obsidian/85 space-y-2.5"
                  >
                    <span className="text-[10px] font-mono uppercase text-gold">
                      {item.step}
                    </span>
                    <p className="font-display text-2xl text-warmwhite">
                      {item.slope}
                    </p>
                    <p className="text-xs text-sandstone/90 leading-relaxed">
                      {item.outcome}
                    </p>
                  </div>
                ))}
              </div>

              <HistoricalFactCallout
                statHighlight="3.6M m³"
                unitOrContext="Total Stone Volume Quarried Under Sneferu"
                explanation="Across Meidum, the Bent Pyramid, and the Red Pyramid, Sneferu's masons extracted roughly 1 million cubic meters MORE stone than Khufu's Great Pyramid—handing Khufu a battle-tested corps of quarrymen, shipwrights, and surveyors."
                glyph="𓄤"
              />
            </div>

            {/* Right: Royal Oval Portrait of Sneferu */}
            <div className="lg:col-span-5 order-1 lg:order-2">
              <HistoricalFigureStage
                name="Pharaoh Sneferu"
                roleTitle="Founder of the Fourth Dynasty · Horus Nebmaat"
                eraDate="c. 2613–2589 BCE"
                portraitSrc="/images/sneferu-red-crown-portrait.jpg"
                portraitAlt="Carved limestone royal portrait of Pharaoh Sneferu wearing royal crown with cobra uraeus"
                frameShape="royal-oval"
                tiltDirection="right"
                glyphSeal="𓄤"
                epistemicStatus="Established Fact"
                scribeQuote="43 degrees holds the mountain firm—my son Khufu will build on solid Giza bedrock."
                scribeAttribution="Dahshur Structural Lesson"
                hotspots={[
                  {
                    id: "uraeus-crown",
                    xPercent: 49,
                    yPercent: 35,
                    title: "Royal Regalia & Palermo Stone Annals",
                    detail:
                      "Fifth Dynasty annals on the Palermo Stone record Sneferu dispatching 40 seagoing ships to Byblos in Lebanon to import massive cedar timbers—some placed directly inside the Bent Pyramid to brace cracked walls.",
                    source: "Palermo Stone & Rainer Stadelmann Excavations",
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <EraTransitionBridge
        fromEra="c. 2589 BCE (Dahshur)"
        toEra="c. 2575 BCE (Giza Promontory)"
        caption="Seeking unyielding foundation rock, Sneferu's son Khufu moved 26 kilometers north to the Mokattam limestone plateau of Giza."
        glyphs="𓐍 · 𓅱 · 𓆑 · 𓅱"
      />

      {/* =====================================================================
          CHAPTER 03: THE PARADOX OF KHUFU & MASTER ARCHITECT HEMIUNU
          Composition: Dual Character Dialogue Stage + Proportional Triad
         ===================================================================== */}
      <section
        id="chapter-03-khufu"
        className="chapter-reveal scroll-mt-24 py-20 lg:py-28 px-6 lg:px-12 max-w-[1380px] mx-auto space-y-16"
      >
        <MonumentalChapterHeader
          number="03"
          eraLabel="Fourth Dynasty Peak · c. 2589–2566 BCE · Akhet-Khufu"
          kicker="A 146.6-Meter Mountain & A 7.5-Centimeter Portrait"
          headlineStart="THE LARGEST PYRAMID ON EARTH, THE"
          headlineAccent="TINY IVORY KING"
          headlineEnd="AND HIS ARCHITECT"
          lead="History's supreme irony: Pharaoh Khufu raised 2.3 million stone blocks toward the sun, yet his only surviving 3D portrait fits inside the palm of a human hand."
        />

        {/* Dual Portrait Ensemble: Khufu & Vizier Hemiunu */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <HistoricalFigureStage
              name="Khnum-Khufu"
              roleTitle="Sovereign of Akhet-Khufu · 2nd King of Dynasty IV"
              eraDate="c. 2589–2566 BCE"
              portraitSrc="/images/khufu-ivory-portrait.jpg"
              portraitAlt="The 7.5 cm carved elephant ivory statuette of Pharaoh Khufu from Abydos"
              tiltDirection="left"
              glyphSeal="𓇳"
              epistemicStatus="Established Fact"
              scribeQuote="Search the entire floor with fine sieves—the tiny head must still lie in the mud!"
              scribeAttribution="Flinders Petrie at Abydos, 1903"
              hotspots={[
                {
                  id: "ivory-scale",
                  xPercent: 48,
                  yPercent: 42,
                  title: "Only 7.5 Centimeters Tall (JE 36143)",
                  detail:
                    "In 1903 at Abydos, Flinders Petrie found a headless ivory figurine bearing Khufu's Horus name Medjedu on the throne. Realizing its priceless value, Petrie halted digging for three weeks to sieve every basket of mud until workmen recovered the microscopic 2.5 cm head intact.",
                  source: "Egyptian Museum Cairo JE 36143 / Petrie (1903)",
                },
              ]}
            />
          </div>

          <div className="lg:col-span-2 hidden lg:flex flex-col items-center justify-center pt-40 text-center space-y-3">
            <span className="text-xs uppercase tracking-monumental text-gold font-semibold">
              Royal Nephew &amp; Vizier
            </span>
            <div className="w-full h-px bg-gold-hairline" />
            <span className="font-editorial italic text-lg text-sandstone">
              Entrusted with &ldquo;All Works of the King&rdquo;
            </span>
          </div>

          <div className="lg:col-span-5">
            <HistoricalFigureStage
              name="Vizier Hemiunu"
              roleTitle="Master Architect of the Great Pyramid (Tomb G 4000)"
              eraDate="Active c. 2580 BCE"
              portraitSrc="/images/hemiunu-vizier-portrait.jpg"
              portraitAlt="Realistic painted limestone statue portrait of Vizier Hemiunu, Master Architect of the Great Pyramid"
              tiltDirection="right"
              glyphSeal="𓉴"
              epistemicStatus="Established Fact"
              scribeQuote="Align the 230-meter socket baseline within three arcminutes of the Imperishable Stars."
              scribeAttribution="Western Cemetery Mastaba G 4000"
              hotspots={[
                {
                  id: "hemiunu-realism",
                  xPercent: 52,
                  yPercent: 32,
                  title: "Unflinching Fourth Dynasty Portrait Realism",
                  detail:
                    "Unlike idealized athletic statues, Hemiunu's life-sized limestone statue (excavated in Mastaba G 4000 directly west of Khufu's pyramid) depicts an aquiline nose, stern gaze, and prosperous build—the unmistakable badge of Egypt's highest intellectual and administrative official.",
                  source: "Roemer- und Pelizaeus-Museum Hildesheim / Digital Giza",
                },
              ]}
            />
          </div>
        </div>

        {/* Three Giza Pyramids Proportional Architectural Triad */}
        <div className="pt-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs uppercase tracking-monumental text-gold">
                The Royal Giza Diagonal
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-warmwhite mt-1">
                Khufu, Khafre &amp; Menkaure Compared to Scale
              </h3>
            </div>
            <Link
              href="/pharaohs"
              className="text-xs uppercase tracking-inscription text-gold hover:text-warmwhite inline-flex items-center gap-1.5 font-semibold"
            >
              <span>Explore All 5 Royal Biographies</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {threePyramids.map((pyr, index) => (
              <article
                key={pyr.id}
                className="rounded-xl border border-gold/25 bg-charcoal/90 p-6 flex flex-col justify-between shadow-museum-card space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-gold">
                      G{index + 1} · {pyr.dateRange}
                    </span>
                    <EpistemicBadge category={pyr.epistemicStatus} />
                  </div>

                  <div className="h-32 rounded-lg bg-obsidian/80 border border-white/10 flex items-end justify-center p-4">
                    <svg
                      viewBox="0 0 200 110"
                      className="w-full h-full"
                      aria-label={`Proportional architectural silhouette of ${pyr.name}`}
                    >
                      <line
                        x1="10"
                        y1="100"
                        x2="190"
                        y2="100"
                        stroke="#80633D"
                        strokeWidth="1"
                      />
                      {(() => {
                        const scaleBase =
                          ((pyr.baseLengthMeters || 230) / 230.33) * 150;
                        const scaleH =
                          ((pyr.originalHeightMeters || 146) / 146.6) * 86;
                        const xLeft = 100 - scaleBase / 2;
                        const xRight = 100 + scaleBase / 2;
                        const yPeak = 100 - scaleH;
                        return (
                          <>
                            <polygon
                              points={`${xLeft},100 100,${yPeak} ${xRight},100`}
                              fill="rgba(198,155,80,0.22)"
                              stroke="#C69B50"
                              strokeWidth="1.6"
                            />
                            <line
                              x1="100"
                              y1={yPeak}
                              x2="100"
                              y2="100"
                              stroke="rgba(244,239,230,0.3)"
                              strokeDasharray="3 3"
                            />
                          </>
                        );
                      })()}
                    </svg>
                  </div>

                  <div>
                    <h4 className="font-display text-xl text-warmwhite">
                      {pyr.name}
                    </h4>
                    <p className="font-editorial italic text-base text-gold-light">
                      {pyr.egyptianName}
                    </p>
                  </div>
                  <p className="text-xs text-sandstone/95 leading-relaxed">
                    {pyr.summary}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center pt-3 border-t border-white/10">
                  <div className="p-2 rounded bg-obsidian/70">
                    <span className="block text-[10px] text-sandstone/70 uppercase">
                      Orig. Height
                    </span>
                    <span className="text-xs font-semibold text-warmwhite">
                      {pyr.originalHeightMeters}m
                    </span>
                  </div>
                  <div className="p-2 rounded bg-obsidian/70">
                    <span className="block text-[10px] text-sandstone/70 uppercase">
                      Base
                    </span>
                    <span className="text-xs font-semibold text-warmwhite">
                      {pyr.baseLengthMeters}m
                    </span>
                  </div>
                  <div className="p-2 rounded bg-obsidian/70">
                    <span className="block text-[10px] text-sandstone/70 uppercase">
                      Slope
                    </span>
                    <span className="text-xs font-semibold text-warmwhite">
                      {pyr.slopeAngle?.split("(")[0].trim()}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 04: INTERACTIVE 3D GIZA NECROPOLIS (KEY 3D CLIMAX #1)
         ===================================================================== */}
      <section
        id="chapter-04-plateau-3d"
        className="chapter-reveal scroll-mt-24 py-24 bg-charcoal/70 border-y border-gold/25 px-6 lg:px-12"
      >
        <div className="max-w-[1420px] mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <MonumentalChapterHeader
              number="04"
              eraLabel="Fourth Dynasty Ceremonial Landscape · Interactive 3D"
              kicker="Step onto the Plateau Yourself"
              headlineStart="EXPLORE THE COMPLETE"
              headlineAccent="GIZA NECROPOLIS"
              headlineEnd="IN REAL TIME"
              lead="Orbit across all three royal pyramids, the Great Sphinx, Khafre's 495-meter causeway, Khufu's Solar Boat pits, and the planned streets of royal mastabas."
              align="left"
            />
            <Link
              href="/explore-giza"
              className="self-start lg:self-end inline-flex items-center gap-2 px-5 py-3 rounded bg-gold text-obsidian font-semibold text-xs uppercase tracking-inscription hover:bg-gold-light transition-colors shrink-0"
            >
              <span>Open Dedicated 3D Giza Wing</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <GizaExplorerExperience embeddedPreview />
        </div>
      </section>

      <EraTransitionBridge
        fromEra="2,300,000 Quarried Stones"
        toEra="Year 27 of Khufu (c. 2566 BCE)"
        caption="For twenty-five centuries legends claimed enslaved multitudes dragged stones through dry sand—until a Red Sea cave opened in 2013."
        glyphs="𓊝 · 𓈗 · 𓏟"
      />

      {/* =====================================================================
          CHAPTER 05: INSPECTOR MERER, VIZIER ANKHHAF & BUILDER RELICS
          Composition: Human Logistics Story + Interactive Tool Relic Table
         ===================================================================== */}
      <section
        id="chapter-05-merer"
        className="chapter-reveal scroll-mt-24 py-20 lg:py-28 px-6 lg:px-12 max-w-[1380px] mx-auto space-y-16"
      >
        <MonumentalChapterHeader
          number="05"
          eraLabel="Year 26–27 of Khufu · Wadi al-Jarf & Ro-She Khufu Harbor"
          kicker="The Eyewitness Papyrus Spreadsheets"
          headlineStart="40 BOATMEN, WET SAND, AND"
          headlineAccent="1,800 KG OF BEEF"
          headlineEnd="EVERY SINGLE DAY"
          lead="Meet the real human workforce behind Akhet-Khufu: Inspector Merer logging Tura limestone barges and Vizier Ankhhaf directing Giza's harbor docks."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Inspector Merer Portrait Stage */}
          <div className="lg:col-span-5">
            <HistoricalFigureStage
              name="Inspector Merer"
              roleTitle="Commander of the 40-Man Boat Crew 'Ta-Wer'"
              eraDate="Papyrus Jarf A & B · c. 2566 BCE"
              portraitSrc="/images/inspector-merer-portrait.jpg"
              portraitAlt="Historical documentary portrait reconstruction of Inspector Merer recording limestone shipments on papyrus at the Nile harbor"
              tiltDirection="left"
              glyphSeal="𓊝"
              epistemicStatus="Established Fact"
              scribeQuote="Day 25: Inspector Merer spent the day with his phyle hauling fine stones in Tura North; sailed for Akhet-Khufu."
              scribeAttribution="Actual Entry, Papyrus Jarf B"
              hotspots={[
                {
                  id: "merer-rolls",
                  xPercent: 78,
                  yPercent: 72,
                  title: "Oldest Inscribed Papyri Ever Found (2013)",
                  detail:
                    "Unearthed by Pierre Tallet inside sealed boat-storage caves on the Red Sea at Wadi al-Jarf, Merer's two-column hieratic logs prove his crew completed 2 to 3 round-trip limestone deliveries from Tura to Giza every 10-day Egyptian week.",
                  source: "Pierre Tallet, IFAO (2017)",
                },
                {
                  id: "ankhhaf-harbor",
                  xPercent: 22,
                  yPercent: 32,
                  title: "Reporting Directly to Vizier Ankhhaf",
                  detail:
                    "Merer explicitly records delivering white casing stone to 'Ro-She Khufu' ('Entrance to the Basin of Khufu') under the authority of Noble Ankhhaf—Khufu's half-brother.",
                  source: "Papyrus Jarf A & Mastaba G 7510",
                },
              ]}
            />
          </div>

          {/* Right: Ankhhaf Miniature + Interactive Builder Tool Relics */}
          <div className="lg:col-span-7 space-y-6">
            {/* Vizier Ankhhaf Companion Card */}
            <div className="p-5 rounded-xl border border-gold/30 bg-charcoal/90 flex flex-col sm:flex-row items-center gap-5">
              <div className="relative w-24 h-28 rounded-lg overflow-hidden border border-gold/45 shrink-0">
                <Image
                  src="/images/ankhhaf-bust-portrait.jpg"
                  alt="Painted limestone bust portrait of Prince and Vizier Ankhhaf"
                  fill
                  sizes="120px"
                  className="object-cover object-top"
                />
              </div>
              <div className="space-y-1.5">
                <span className="papyrus-strip inline-block px-2.5 py-0.5 text-[10px] font-display font-bold uppercase">
                  Vizier Ankhhaf · Harbor Director
                </span>
                <h3 className="font-display text-lg text-warmwhite">
                  When Tomb Sculpture &amp; Papyrus Converge
                </h3>
                <p className="text-xs text-sandstone leading-relaxed">
                  For a century, the lifelike painted bust of{" "}
                  <strong className="text-warmwhite">Prince Ankhhaf</strong>{" "}
                  (excavated in Giza Mastaba G 7510) was admired in Boston—then
                  in 2013, Merer&apos;s papyri named Ankhhaf personally running
                  Giza&apos;s harbor basin as casing stones arrived!
                </p>
              </div>
            </div>

            {/* Interactive '?' Artifact Plate: Old Kingdom Builder Tools */}
            <div className="rounded-xl border border-gold/30 bg-obsidian/90 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-inscription text-gold font-semibold">
                  Interactive Artifact Table · Click Any `?` Pin
                </span>
                <Link
                  href="/construction"
                  className="text-xs text-gold hover:underline inline-flex items-center gap-1"
                >
                  <span>All 6 Construction Stages &amp; Physics Sim</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="relative h-56 sm:h-64 w-full rounded-lg overflow-hidden border border-white/10">
                <Image
                  src="/images/builder-tools-relics.jpg"
                  alt="Old Kingdom Egyptian arsenical copper chisel, black dolerite pounder ball, and wooden A-frame plumb level"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />

                {/* Chisel Pin */}
                <button
                  type="button"
                  aria-label="Inspect Arsenical Copper Chisel"
                  onClick={() => setSelectedToolSpot("chisel")}
                  style={{ left: "23%", top: "48%" }}
                  className={`hotspot-pulse absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center border shadow-lg ${
                    selectedToolSpot === "chisel"
                      ? "bg-gold text-obsidian border-warmwhite font-bold scale-110"
                      : "bg-obsidian/90 text-gold border-gold/70"
                  }`}
                >
                  <HelpCircle className="w-4 h-4" />
                </button>

                {/* Dolerite Pounder Pin */}
                <button
                  type="button"
                  aria-label="Inspect Black Dolerite Pounder Stone"
                  onClick={() => setSelectedToolSpot("pounder")}
                  style={{ left: "48%", top: "46%" }}
                  className={`hotspot-pulse absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center border shadow-lg ${
                    selectedToolSpot === "pounder"
                      ? "bg-gold text-obsidian border-warmwhite font-bold scale-110"
                      : "bg-obsidian/90 text-gold border-gold/70"
                  }`}
                >
                  <HelpCircle className="w-4 h-4" />
                </button>

                {/* A-Frame Plumb Level Pin */}
                <button
                  type="button"
                  aria-label="Inspect Wooden A-Frame Plumb Level"
                  onClick={() => setSelectedToolSpot("plumb")}
                  style={{ left: "77%", top: "46%" }}
                  className={`hotspot-pulse absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center border shadow-lg ${
                    selectedToolSpot === "plumb"
                      ? "bg-gold text-obsidian border-warmwhite font-bold scale-110"
                      : "bg-obsidian/90 text-gold border-gold/70"
                  }`}
                >
                  <HelpCircle className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 rounded-lg bg-charcoal border border-gold/25 text-xs text-desert leading-relaxed">
                {selectedToolSpot === "chisel" && (
                  <p>
                    <strong className="text-gold">
                      Arsenical Copper Chisel (Sinai Ore):
                    </strong>{" "}
                    Hardened by hammering cold copper naturally alloyed with
                    arsenic, stonecutters rapidly dressed soft Tura and Giza
                    limestone—requiring constant resharpening teams tracked by
                    weight so no precious metal was pilfered.
                  </p>
                )}
                {selectedToolSpot === "pounder" && (
                  <p>
                    <strong className="text-gold">
                      5-Kilogram Dolerite Pounder Sphere (Aswan):
                    </strong>{" "}
                    Copper chisels bounce off hard Aswan granite. Instead,
                    quarrymen pulverized trenches around 70-ton King&apos;s
                    Chamber beams using tough volcanic dolerite balls and
                    toothless copper saws fed with wet quartz sand abrasive.
                  </p>
                )}
                {selectedToolSpot === "plumb" && (
                  <p>
                    <strong className="text-gold">
                      Wooden A-Frame Level &amp; Limestone Plumb Bob:
                    </strong>{" "}
                    Combined with water-filled bedrock trenches, this deceptively
                    simple surveyor&apos;s instrument leveled the Great
                    Pyramid&apos;s 230.3-meter base to within 2.1 centimeters!
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 06: INSIDE THE GREAT PYRAMID 3D CUTAWAY (KEY 3D CLIMAX #2)
         ===================================================================== */}
      <section
        id="chapter-06-interior-3d"
        className="chapter-reveal scroll-mt-24 py-24 bg-charcoal/70 border-y border-gold/25 px-6 lg:px-12"
      >
        <div className="max-w-[1420px] mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <MonumentalChapterHeader
              number="06"
              eraLabel="-30m Bedrock Pit to +43m Granite Sanctuary · Interactive 3D"
              kicker="Cross-Sectional Architectural Anatomy"
              headlineStart="PEER INSIDE KHUFU'S"
              headlineAccent="HIDDEN CORRIDORS"
              headlineEnd="AND GRANITE VAULTS"
              lead="Rotate the cutaway shell, inspect the 8.6-meter corbelled Grand Gallery, and toggle the 30-meter ScanPyramids muon void overhead."
              align="left"
            />
            <Link
              href="/inside-great-pyramid"
              className="self-start lg:self-end inline-flex items-center gap-2 px-5 py-3 rounded border border-gold/55 text-warmwhite hover:bg-gold hover:text-obsidian font-semibold text-xs uppercase tracking-inscription transition-colors shrink-0"
            >
              <Layers className="w-4 h-4 text-gold" />
              <span>Full Interior Metrology Study</span>
            </Link>
          </div>

          <PyramidCutawayExperience compact />
        </div>
      </section>

      <EraTransitionBridge
        fromEra="c. 2558 BCE (Son of Khufu)"
        toEra="c. 2532 BCE (Solar Theocracy)"
        caption="Where Khufu engineered hidden interior complexity, his son Khafre fused royal statuary and living bedrock into an eternal horizon guardian."
        glyphs="𓇳 · 𓅃 · 𓋹"
      />

      {/* =====================================================================
          CHAPTER 07: KHAFRE, THE FALCON OF HORUS & THE GREAT SPHINX
          Composition: Gneiss Sculpture Stage + Sphinx Geological Quarry Link
         ===================================================================== */}
      <section
        id="chapter-07-khafre"
        className="chapter-reveal scroll-mt-24 py-20 lg:py-28 px-6 lg:px-12 max-w-[1380px] mx-auto space-y-16"
      >
        <MonumentalChapterHeader
          number="07"
          eraLabel="Mid-Fourth Dynasty · c. 2558–2532 BCE · Wer-Khafre"
          kicker="Divine Kingship Carved in Living Stone"
          headlineStart="BEHIND THE PHARAOH'S CROWN, THE"
          headlineAccent="WINGS OF HORUS"
          headlineEnd="ENFOLD ETERNITY"
          lead="Stand directly in front of Khafre's enthroned statue and the falcon god remains invisible—walk beside him and king and sky-god merge into one silhouette."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
            <div className="space-y-4 text-base text-desert/95 leading-relaxed">
              <p>
                In 1860, excavating a deep shaft inside the alabaster-floored
                Valley Temple beside the Sphinx, Auguste Mariette unearthed a
                168-centimeter masterpiece carved from dark Nubian anorthosite
                gneiss hauled nearly 1,000 kilometers from the Western Desert.
              </p>
              <p className="text-sandstone">
                Outside the temple walls, Khafre&apos;s quarrymen did not leave
                an empty pit after cutting 100-ton limestone blocks for the
                Sphinx Temple: they sculpted the remaining bedrock knob into{" "}
                <strong className="text-warmwhite">Shesep-ankh</strong>—the
                73-meter Great Sphinx—gazing due east toward the equinoctial
                sunrise.
              </p>
            </div>

            <div className="relative h-64 rounded-xl overflow-hidden border border-gold/30 shadow-museum-card">
              <Image
                src="/images/sphinx-dawn-editorial.jpg"
                alt="The Great Sphinx of Giza and Khafre's Pyramid at dawn"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-desert">
                <span>
                  Stratigraphic Match: Sphinx Ditch Stones Built the Adjacent
                  Temples
                </span>
                <EpistemicBadge category="Established Fact" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <HistoricalFigureStage
              name="Pharaoh Khafre"
              roleTitle="Builder of Wer-Khafre & The Great Sphinx"
              eraDate="c. 2558–2532 BCE · Cairo JE 10062"
              portraitSrc="/images/khafre-diorite-statue.jpg"
              portraitAlt="Enthroned dark gneiss diorite statue of Pharaoh Khafre with the Horus falcon behind his nemes headdress"
              tiltDirection="right"
              glyphSeal="𓅃"
              epistemicStatus="Established Fact"
              scribeQuote="From the front, a mortal sovereign; in profile, Horus himself enthroned."
              scribeAttribution="Valley Temple Statue Pit, 1860"
              hotspots={[
                {
                  id: "horus-falcon",
                  xPercent: 27,
                  yPercent: 20,
                  title: "Optical Illusion of the Horus Falcon",
                  detail:
                    "The royal sculptor positioned the falcon's wingtips flush with the outer edges of Khafre's pleated nemes headcloth so viewers approaching frontally in the temple hall saw only the king until stepping alongside the throne.",
                  source: "Egyptian Museum Cairo (JE 10062)",
                },
                {
                  id: "sema-tawy",
                  xPercent: 18,
                  yPercent: 78,
                  title: "Sema-Tawy Unification Emblem on Throne",
                  detail:
                    "Carved into the side of the throne, the lotus of Upper Egypt and papyrus of the Nile Delta are knotted tightly around the windpipe glyph 'Sema'—proclaiming indivisible rule over the Two Lands.",
                  source: "Curatorial Dossier, Cairo",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <EraTransitionBridge
        fromEra="450 BCE – 1837 CE (Legends & Gunpowder)"
        toEra="1880 CE (Scientific Metrology)"
        caption="Over four millennia, casing stones fell in the 1303 earthquake and treasure hunters blasted into rock—until a 27-year-old surveyor moved into an empty Giza tomb."
        glyphs="binwidth · 1880 · 𓏠"
      />

      {/* =====================================================================
          CHAPTER 08: FLINDERS PETRIE & THE DAWN OF PRECISION ARCHAEOLOGY
          Composition: Sepia Expedition Portrait + Millimeter Survey Metrics
         ===================================================================== */}
      <section
        id="chapter-08-petrie"
        className="chapter-reveal scroll-mt-24 py-20 lg:py-28 bg-charcoal/55 border-y border-gold/20 px-6 lg:px-12"
      >
        <div className="max-w-[1380px] mx-auto space-y-16">
          <MonumentalChapterHeader
            number="08"
            eraLabel="Victorian Scientific Turn · 1880–1882 CE · Giza Rock Tomb"
            kicker="Replacing Numerology with Steel Chains & Theodolites"
            headlineStart="HE WENT TO PROVE A MYSTICAL THEORY—AND"
            headlineAccent="DISPROVED IT"
            headlineEnd="WITH MILLIMETER TRUTH"
          lead="Living inside a rock-cut Giza mastaba and surveying by night when desert air stopped shimmering, W. M. Flinders Petrie founded modern quantitative archaeology."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <HistoricalFigureStage
                name="W. M. Flinders Petrie"
                roleTitle="Pioneer of Quantitative Egyptology"
                eraDate="Giza Triangulation Survey · 1880–1882 CE"
                portraitSrc="/images/petrie-surveyor-portrait.jpg"
                portraitAlt="Archival portrait study of surveyor W. M. Flinders Petrie beside a brass theodolite in front of Giza limestone blocks"
                tiltDirection="left"
                glyphSeal="△"
                epistemicStatus="Established Fact"
                scribeQuote="Theories come and go—only measurements accurate to a tenth of an inch endure."
                scribeAttribution="The Pyramids and Temples of Gizeh, 1883"
                hotspots={[
                  {
                    id: "theodolite-brass",
                    xPercent: 25,
                    yPercent: 34,
                    title: "Custom Invar-Compensation & Brass Theodolite",
                    detail:
                      "Ironically, Petrie originally traveled to Egypt hoping to confirm Piazzi Smyth's mystical 'Pyramid Inch' prophecies. When his precision instruments proved the true Egyptian Royal Cubit was 20.62 inches (52.36 cm), Petrie courageously published the data refuting his own father's beliefs.",
                    source: "UCL Petrie Museum Archives",
                  },
                ]}
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <HistoricalFactCallout
                statHighlight="0.5 mm"
                unitOrContext="Mortar Joint Thickness Measured by Petrie"
                explanation="Measuring surviving northern Tura casing blocks weighing 16 tons each, Petrie discovered vertical stone joints thinner than a fingernail (1/50th of an inch)—comparable to modern optical work across five-foot stone faces."
                glyph="𓊽"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-white/10 bg-obsidian/80 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-gold">
                    Surveyed Mean Base Side
                  </span>
                  <p className="font-display text-2xl text-warmwhite">
                    230.33 Meters
                  </p>
                  <p className="text-xs text-sandstone">
                    Maximum length difference between the four 230m sides is a
                    mere 4.4 centimeters (0.02% error).
                  </p>
                </div>
                <div className="p-5 rounded-xl border border-white/10 bg-obsidian/80 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-gold">
                    True Cardinal Azimuth
                  </span>
                  <p className="font-display text-2xl text-warmwhite">
                    0° 03&apos; 06&quot; West
                  </p>
                  <p className="text-xs text-sandstone">
                    More accurately aligned to true astronomical north than the
                    17th-century Greenwich Royal Observatory in London.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EraTransitionBridge
        fromEra="1883 CE (Triangulation)"
        toEra="2017 – 2023 CE (Subatomic Physics)"
        caption="Today, physicists peer inside solid 4,500-year-old masonry without moving a pebble—using cosmic rays born in distant supernovae."
        glyphs="μ · 5σ · 𓈌"
      />

      {/* =====================================================================
          CHAPTER 09: COSMIC-RAY MUONS & INTERACTIVE MUSEUM LABS (2017–PRESENT)
         ===================================================================== */}
      <section
        id="chapter-09-muons"
        className="chapter-reveal scroll-mt-24 py-20 lg:py-32 px-6 lg:px-12 max-w-[1380px] mx-auto space-y-16"
      >
        <MonumentalChapterHeader
          number="09"
          eraLabel="21st-Century Non-Invasive Science · 2017 & 2023 Nature Breakthroughs"
          kicker="Subatomic Particles Illuminating Ancient Stone"
          headlineStart="TWO UNTOUCHED SPACES HIDDEN FOR"
          headlineAccent="4,500 YEARS"
          headlineEnd="REVEALED BY COSMIC RAYS"
          lead="In 2017 and 2023, the international ScanPyramids team confirmed a 30-meter 'Big Void' above the Grand Gallery and photographed a sealed 9-meter corridor behind the North Chevrons."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 relative min-h-[360px] rounded-2xl overflow-hidden border border-gold/35 shadow-museum-card">
            <Image
              src="/images/scanpyramids-muon-chamber.jpg"
              alt="Illuminated North Face chevron gable blocks of Khufu's Great Pyramid beneath a starry desert sky"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <EpistemicBadge category="Established Fact" />
                <span className="text-xs font-mono text-gold">
                  Nature (Nov 2017 &amp; March 2023) · &gt;5σ Certainty
                </span>
              </div>
              <h3 className="font-display text-2xl text-warmwhite">
                The ScanPyramids North Face Corridor &amp; 30m Big Void
              </h3>
              <p className="text-xs text-desert/90 max-w-xl leading-relaxed">
                By threading a 6-millimeter endoscopic fiber-optic camera through
                a tiny mortar gap behind the North Chevrons in 2023, researchers
                filmed an intact 9-meter gabled limestone corridor unseen by
                human eyes since Khufu&apos;s reign.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="p-6 rounded-2xl border border-gold/25 bg-charcoal/90 space-y-3">
              <span className="text-xs uppercase tracking-inscription text-gold font-semibold">
                King&apos;s Chamber Megalithic Core
              </span>
              <div className="relative h-40 w-full rounded-lg overflow-hidden border border-white/10">
                <Image
                  src="/images/kings-chamber-granite.jpg"
                  alt="Polished red Aswan granite walls, ceiling beams, and sarcophagus inside the King's Chamber"
                  fill
                  sizes="450px"
                  className="object-cover"
                />
              </div>
              <p className="text-xs text-sandstone leading-relaxed">
                Above the nine 70-ton Aswan granite beams of the King&apos;s
                Chamber, quarrymen left red-ochre gang inscriptions naming{" "}
                <strong className="text-warmwhite">
                  &ldquo;The Friends of Khufu&rdquo;
                </strong>
                —forever anchoring the monument to its human builders.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-gold/40 bg-gradient-to-br from-charcoal to-obsidian space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-monumental text-gold font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Continue Into the Museum Wings
              </span>
              <p className="text-sm text-desert leading-relaxed">
                Decode royal hieroglyphic cartouches, test wet-sand sledge
                physics, explore all 9 timeline eras, or inspect the complete
                academic bibliography.
              </p>
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <Link
                  href="/mysteries"
                  className="px-4 py-3 rounded bg-gold text-obsidian text-xs font-semibold uppercase tracking-wider text-center hover:bg-gold-light transition-colors"
                >
                  Mysteries &amp; Labs
                </Link>
                <Link
                  href="/pharaohs"
                  className="px-4 py-3 rounded border border-gold/45 text-warmwhite text-xs font-semibold uppercase tracking-wider text-center hover:border-gold transition-colors"
                >
                  Pharaoh Portraits
                </Link>
                <Link
                  href="/construction"
                  className="px-4 py-3 rounded border border-white/15 text-desert text-xs font-medium uppercase tracking-wider text-center hover:border-gold/45 transition-colors"
                >
                  6 Build Stages
                </Link>
                <Link
                  href="/timeline"
                  className="px-4 py-3 rounded border border-white/15 text-desert text-xs font-medium uppercase tracking-wider text-center hover:border-gold/45 transition-colors"
                >
                  Full Timeline
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          EPILOGUE: MUSEUM EXHIBITION SIGN-OFF
         ===================================================================== */}
      <section className="relative py-24 lg:py-32 px-6 lg:px-12 border-t border-gold/25 bg-obsidian text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="papyrus-strip inline-block px-4 py-1.5 font-display text-xs font-bold uppercase tracking-monumental">
            End of Main Chronicle · 8 Exhibition Wings Open
          </span>
          <h2 className="font-display text-3xl sm:text-5xl text-warmwhite uppercase leading-tight">
            THANK YOU FOR EXPLORING{" "}
            <span className="text-gold">AKHET-KHUFU</span>
          </h2>
          <p className="font-editorial italic text-xl sm:text-2xl text-desert/85">
            Grounded in archaeological evidence from Harvard Digital Giza, AERA,
            IFAO Wadi al-Jarf, the Petrie Museum, and ScanPyramids.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-3">
            <Link
              href="/explore-giza"
              className="inline-flex items-center gap-2 px-7 py-4 rounded bg-gold text-obsidian font-semibold text-xs uppercase tracking-inscription hover:bg-gold-light transition-colors"
            >
              <Compass className="w-4 h-4" />
              <span>Launch Full-Screen 3D Giza Plateau</span>
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-7 py-4 rounded border border-gold/45 text-warmwhite font-semibold text-xs uppercase tracking-inscription hover:border-gold transition-colors"
            >
              <BookOpen className="w-4 h-4 text-gold" />
              <span>Academic Sources &amp; Methodology</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Compass,
  ExternalLink,
  Eye,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { ACADEMIC_SOURCES, IMAGE_ATTRIBUTIONS } from "@/data/sources";
import { SectionHeader, EpistemicBadge } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "About Pyramid Explorer — Methodology, Sources & Credits",
  description:
    "Academic bibliography, 3D reconstruction methodology, epistemic classification standards, accessibility commitment, and visual asset documentation.",
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24 max-w-[1440px] mx-auto px-6 lg:px-10 space-y-20">
      {/* Mission & Methodology */}
      <section className="space-y-10">
        <SectionHeader
          eyebrow="Wing VII · Curatorial Charter & Methodology"
          title="About Pyramid Explorer"
          subtitle="An open educational digital museum uniting real-time 3D architectural visualization with peer-reviewed Egyptological scholarship."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-xl border border-gold/25 bg-charcoal/90 space-y-3">
            <ShieldCheck className="w-6 h-6 text-gold" />
            <h2 className="font-display text-xl text-warmwhite">
              Historical Responsibility
            </h2>
            <p className="text-sm text-sandstone leading-relaxed">
              Every historical claim across our eight pages is categorized by its
              evidentiary footing—explicitly distinguishing verified survey data
              and Fourth Dynasty inscriptions from scholarly interpretations,
              unsettled ramp debates, and debunked folklore.
            </p>
          </div>

          <div className="p-7 rounded-xl border border-gold/25 bg-charcoal/90 space-y-3">
            <Layers className="w-6 h-6 text-gold" />
            <h2 className="font-display text-xl text-warmwhite">
              3D Reconstruction Disclosure
            </h2>
            <p className="text-sm text-sandstone leading-relaxed">
              Rather than relying on unverified third-party meshes or inventively
              fictional corridors, our Giza Plateau and Khufu Cutaway scenes are
              custom-engineered procedural reconstructions scaled directly to
              Flinders Petrie&apos;s and Harvard Digital Giza&apos;s published
              elevations.
            </p>
          </div>

          <div className="p-7 rounded-xl border border-gold/25 bg-charcoal/90 space-y-3">
            <Eye className="w-6 h-6 text-gold" />
            <h2 className="font-display text-xl text-warmwhite">
              Universal Accessibility
            </h2>
            <p className="text-sm text-sandstone leading-relaxed">
              Every 3D monument and interior chamber is paired with full keyboard
              tab controls, ARIA live inspection panels, high-contrast warm
              parchment typography, reduced-motion compliance, and non-WebGL
              fallback registers.
            </p>
          </div>
        </div>
      </section>

      {/* Epistemic Taxonomy Guide */}
      <section className="p-7 sm:p-10 rounded-2xl border border-gold/25 bg-charcoal/85 space-y-6">
        <h2 className="font-display text-2xl text-warmwhite">
          Epistemic Classification Standard
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs text-sandstone leading-relaxed">
          <div className="p-4 rounded-lg bg-obsidian/75 border border-white/10 space-y-2">
            <EpistemicBadge category="Established Fact" />
            <p>
              Verified directly by physical measurement, carbon/stratigraphic
              dating, Old Kingdom inscriptions (e.g., Merer&apos;s papyri), or
              replicated physics (&gt;5σ ScanPyramids muon data).
            </p>
          </div>
          <div className="p-4 rounded-lg bg-obsidian/75 border border-white/10 space-y-2">
            <EpistemicBadge category="Historical Interpretation" />
            <p>
              Mainstream scholarly synthesis supported by strong contextual
              evidence (e.g., theological meaning of the narrow star shafts or
              Subterranean Chamber).
            </p>
          </div>
          <div className="p-4 rounded-lg bg-obsidian/75 border border-white/10 space-y-2">
            <EpistemicBadge category="Debated Theory" />
            <p>
              Active engineering or geoarchaeological hypotheses still contested
              in academic literature (e.g., upper pyramid ramp geometry).
            </p>
          </div>
          <div className="p-4 rounded-lg bg-obsidian/75 border border-white/10 space-y-2">
            <EpistemicBadge category="Myth & Legend" />
            <p>
              Classical travelogue folklore or modern pseudohistorical claims
              refuted by excavated material evidence (e.g., enslaved builders).
            </p>
          </div>
        </div>
      </section>

      {/* Primary Academic Bibliography */}
      <section className="space-y-8">
        <SectionHeader
          eyebrow="Primary Reference Archive"
          title="Academic Sources & Heritage Institutions"
          subtitle="Core archaeological expeditions, peer-reviewed publications, and curatorial databases informing Pyramid Explorer."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ACADEMIC_SOURCES.map((source) => (
            <article
              key={source.id}
              className="p-6 rounded-xl border border-gold/20 bg-charcoal/90 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs text-gold">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <BookOpen className="w-3.5 h-3.5" />
                    {source.institution}
                  </span>
                  <span className="font-mono">{source.year}</span>
                </div>
                <h3 className="font-display text-lg text-warmwhite">
                  {source.title}
                </h3>
                {source.authors && (
                  <p className="text-xs text-desert">Authors: {source.authors}</p>
                )}
                <p className="text-xs text-sandstone/90 leading-relaxed">
                  {source.notes}
                </p>
              </div>

              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-inscription text-gold hover:text-warmwhite font-medium pt-2 border-t border-white/10"
              >
                <span>Visit Institutional Resource</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Visual & 3D Asset Attribution */}
      <section className="space-y-8 pt-6 border-t border-white/10">
        <SectionHeader
          eyebrow="Visual & 3D Documentation"
          title="Exhibition Plate & Reconstruction Credits"
          subtitle="All imagery and 3D geometries in Pyramid Explorer are bespoke archival visualizations and procedural architectural reconstructions."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {IMAGE_ATTRIBUTIONS.map((item) => (
            <div
              key={item.file}
              className="p-4 rounded-lg border border-white/10 bg-charcoal/70 space-y-1.5 text-xs"
            >
              <span className="text-[10px] uppercase tracking-wider text-gold">
                {item.type}
              </span>
              <h4 className="font-display text-sm text-warmwhite">
                {item.title}
              </h4>
              <p className="text-sandstone/85 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-4 flex justify-center">
          <Link
            href="/explore-giza"
            className="inline-flex items-center gap-2 px-7 py-4 rounded bg-gold text-obsidian font-semibold text-xs uppercase tracking-inscription hover:bg-gold-light transition-colors"
          >
            <Compass className="w-4 h-4" />
            <span>Return to 3D Giza Plateau Explorer</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

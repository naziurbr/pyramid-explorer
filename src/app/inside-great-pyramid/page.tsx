import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { PyramidCutawayExperience } from "@/components/three/PyramidCutawayExperience";
import { GREAT_PYRAMID_CHAMBERS } from "@/data/pyramid-interior";
import { SectionHeader, EpistemicBadge } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Inside the Great Pyramid — 3D Architectural Cutaway",
  description:
    "Explore the documented interior chambers and passages of Khufu's Great Pyramid: Subterranean Chamber, Descending & Ascending Passages, Queen's Chamber, Grand Gallery, King's Chamber, and ScanPyramids muon voids.",
};

export default function InsideGreatPyramidPage() {
  return (
    <div className="pt-28 pb-24 space-y-20">
      {/* Header + 3D Cutaway */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Wing II · Architectural Cross-Section"
            title="Inside the Great Pyramid of Khufu"
            subtitle="Unlike earlier pyramids whose chambers lay purely beneath bedrock, Akhet-Khufu elevated granite sanctuaries deep inside its limestone core."
          />

          <div className="p-4 rounded-lg border border-gold/30 bg-charcoal/90 max-w-md text-xs text-sandstone flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-gold shrink-0 mt-0.5" />
            <span>
              <strong className="text-warmwhite">Strict Architectural Fidelity:</strong>{" "}
              Only archaeologically surveyed chambers, passages, shafts, and
              peer-reviewed ScanPyramids muon anomalies are modeled—zero
              undocumented spaces.
            </span>
          </div>
        </div>

        <PyramidCutawayExperience />
      </section>

      {/* Grand Gallery Architectural Feature */}
      <section className="bg-charcoal/70 border-y border-gold/20 py-20 px-6 lg:px-10">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative h-96 rounded-xl overflow-hidden border border-gold/30 shadow-museum-card">
            <Image
              src="/images/grand-gallery-interior.jpg"
              alt="Towering seven-stepped corbelled limestone walls of the Grand Gallery inside the Great Pyramid"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs uppercase tracking-monumental text-gold">
              Structural Marvel · +22m to +43m Elevation
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-warmwhite">
              The 46.7-Meter Corbelled Grand Gallery &amp; Plug Release Mechanism
            </h2>
            <p className="text-sm sm:text-base text-desert/90 leading-relaxed">
              Why did Khufu&apos;s architect Hemiunu design an 8.6-meter-high
              corbelled hall sloping at 26° 16&apos; inside solid stone? Flinders
              Petrie and Ludwig Borchardt observed a decisive clue: the three
              Aswan granite plugs sealing the bottom of the Ascending Passage are
              wider than the passage mouth below them.
            </p>
            <p className="text-sm text-sandstone leading-relaxed">
              They could never have been pushed in from outside. Instead, the
              Grand Gallery functioned as a monumental mechanical staging chute—storing
              the granite sealing blocks on wooden cross-beams fitted into its 27
              pairs of ramp slots until the royal funeral concluded.
            </p>
            <Link
              href="/construction"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-inscription text-gold font-semibold hover:text-warmwhite pt-2"
            >
              <span>Examine Megalithic Engineering &amp; Ramp Mechanics</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Complete Accessible Chamber-by-Chamber Specifications */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-10">
        <SectionHeader
          eyebrow="Complete Metrology Register"
          title="All Six Documented Architectural Spaces"
          subtitle="Ordered from -30 meters in native Mokattam bedrock up to +43 meters in the granite relieving superstructure."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GREAT_PYRAMID_CHAMBERS.map((chamber) => (
            <article
              key={chamber.id}
              className="p-6 sm:p-7 rounded-xl border border-gold/20 bg-charcoal/90 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-gold">
                  Elev:{" "}
                  {chamber.elevationMeters > 0
                    ? `+${chamber.elevationMeters}m`
                    : `${chamber.elevationMeters}m`}{" "}
                  · {chamber.dimensions}
                </span>
                <EpistemicBadge category={chamber.epistemicNote.status} />
              </div>

              <h3 className="font-display text-2xl text-warmwhite">
                {chamber.name}
              </h3>

              <p className="text-sm text-desert/90 leading-relaxed">
                {chamber.description}
              </p>

              <ul className="space-y-1.5 text-xs text-sandstone pt-2 border-t border-white/10">
                {chamber.engineeringHighlights.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

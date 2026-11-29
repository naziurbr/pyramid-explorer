import React from "react";
import Link from "next/link";
import { BookOpen, Compass, Layers, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-obsidian border-t border-gold/20 text-desert/80 relative overflow-hidden">
      <div className="h-px w-full bg-gold-hairline" />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Column 1: Mission */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 flex items-center justify-center rounded border border-gold/40 bg-charcoal">
                <span className="text-gold text-lg" aria-hidden="true">
                  𓉴
                </span>
              </div>
              <div>
                <p className="font-display text-base tracking-monumental uppercase text-warmwhite">
                  Pyramid Explorer
                </p>
                <p className="text-xs tracking-inscription uppercase text-gold">
                  An Immersive Journey into Ancient Egypt
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-sandstone/85 max-w-md">
              An interactive architectural museum and archaeological documentary
              dedicated to the Giza Necropolis, the Fourth Dynasty builders of
              Akhet-Khufu, and over four millennia of human engineering heritage.
            </p>

            <div className="flex flex-wrap gap-3 pt-1 text-xs text-sandstone/75">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-gold/25 bg-charcoal/70">
                <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                Epistemically Tagged Scholarship
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-gold/25 bg-charcoal/70">
                <Layers className="w-3.5 h-3.5 text-gold" />
                WebGL + Accessible Text Parity
              </span>
            </div>
          </div>

          {/* Column 2: Exhibitions */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xs tracking-monumental uppercase text-gold">
              3D & Architectural Wings
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/explore-giza"
                  className="hover:text-warmwhite transition-colors inline-flex items-center gap-2"
                >
                  <Compass className="w-3.5 h-3.5 text-gold/80" />
                  3D Giza Plateau Explorer
                </Link>
              </li>
              <li>
                <Link
                  href="/inside-great-pyramid"
                  className="hover:text-warmwhite transition-colors"
                >
                  Inside the Great Pyramid Cutaway
                </Link>
              </li>
              <li>
                <Link
                  href="/construction"
                  className="hover:text-warmwhite transition-colors"
                >
                  How the Pyramids Were Built
                </Link>
              </li>
              <li>
                <Link
                  href="/mysteries#interactive-labs"
                  className="hover:text-warmwhite transition-colors"
                >
                  Hieroglyphs, Map & Engineering Sim
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Historical Galleries */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-xs tracking-monumental uppercase text-gold">
              Historical Archive
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/timeline"
                  className="hover:text-warmwhite transition-colors"
                >
                  Historical Timeline
                </Link>
              </li>
              <li>
                <Link
                  href="/pharaohs"
                  className="hover:text-warmwhite transition-colors"
                >
                  Pharaohs of Egypt
                </Link>
              </li>
              <li>
                <Link
                  href="/mysteries"
                  className="hover:text-warmwhite transition-colors"
                >
                  Mysteries & Muon Scans
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-warmwhite transition-colors inline-flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5 text-gold/80" />
                  Bibliography & Credits
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Primary Reference Institutions */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-xs tracking-monumental uppercase text-gold">
              Key Scholarship
            </h2>
            <ul className="space-y-2 text-xs text-sandstone/80 leading-relaxed">
              <li>Harvard University Digital Giza</li>
              <li>AERA Giza Plateau Mapping Project</li>
              <li>IFAO Wadi al-Jarf Papyri Archive</li>
              <li>ScanPyramids Mission (Nature)</li>
              <li>UNESCO World Heritage Ref. 86</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-sandstone/65">
          <p>
            © {new Date().getFullYear()} Pyramid Explorer Digital Exhibition.
            Built for historical accuracy, accessibility, and interactive exploration.
          </p>
          <p className="font-editorial italic text-sm text-desert/80">
            &ldquo;Akhet-Khufu — Where stone geometry meets the Imperishable Stars.&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}

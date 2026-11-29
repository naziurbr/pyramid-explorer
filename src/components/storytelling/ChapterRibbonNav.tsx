"use client";

import React, { useEffect, useState } from "react";
import { Compass, ListOrdered, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ChapterAnchorItem {
  id: string;
  number: string;
  shortTitle: string;
  era: string;
}

export function ChapterRibbonNav({
  chapters,
}: {
  chapters: ChapterAnchorItem[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const viewportMid = window.innerHeight * 0.42;
      let foundIdx = 0;
      chapters.forEach((ch, idx) => {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportMid) {
            foundIdx = idx;
          }
        }
      });
      setActiveIndex(foundIdx);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [chapters]);

  const activeChapter = chapters[activeIndex] || chapters[0];

  const scrollToChapter = (id: string) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Fixed Right-Edge Chronological Era Pennant & Chapter Index Trigger */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-2">
        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-expanded={drawerOpen}
          aria-label={`Current era ${activeChapter.era}, Chapter ${activeChapter.number}. Open chapter index`}
          className="era-pennant pl-7 pr-4 py-2.5 bg-gold text-obsidian shadow-2xl hover:bg-gold-light transition-all flex items-center gap-2.5 group"
        >
          <div className="text-right">
            <span className="block text-[9px] uppercase tracking-monumental font-bold opacity-80">
              CH. {activeChapter.number} / {String(chapters.length).padStart(2, "0")}
            </span>
            <span className="block font-display text-xs font-bold tracking-wider whitespace-nowrap">
              {activeChapter.era}
            </span>
          </div>
          <ListOrdered className="w-4 h-4 shrink-0" />
        </button>

        {/* Mini Vertical Dot Rail */}
        <div
          role="navigation"
          aria-label="Chapter Progress Rail"
          className="mr-2 py-2 px-1.5 rounded-full bg-obsidian/80 backdrop-blur-sm border border-gold/25 flex flex-col items-center gap-1.5"
        >
          {chapters.map((ch, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={ch.id}
                type="button"
                title={`${ch.number}. ${ch.shortTitle} (${ch.era})`}
                aria-label={`Jump to Chapter ${ch.number}: ${ch.shortTitle}`}
                onClick={() => scrollToChapter(ch.id)}
                className={cn(
                  "rounded-full transition-all",
                  isCurrent
                    ? "w-2.5 h-5 bg-gold"
                    : "w-2 h-2 bg-sandstone/40 hover:bg-gold/75"
                )}
              />
            );
          })}
        </div>
      </div>

      {/* Mobile Floating Chapter Pill Bottom-Right */}
      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        aria-label="Open Chapter Index"
        className="md:hidden fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gold text-obsidian font-display text-xs font-bold shadow-2xl border border-warmwhite/40"
      >
        <Compass className="w-3.5 h-3.5" />
        <span>
          Ch. {activeChapter.number} · {activeChapter.era}
        </span>
      </button>

      {/* Slide-over Chapter Index Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Exhibition Chapter Navigation"
          className="fixed inset-0 z-50 bg-obsidian/75 backdrop-blur-sm flex justify-end"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-full max-w-md bg-charcoal border-l border-gold/35 h-full p-6 sm:p-8 overflow-y-auto space-y-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] uppercase tracking-monumental text-gold">
                  Exhibition Chronicle
                </span>
                <h3 className="font-display text-xl text-warmwhite">
                  Jump to Any Chapter
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close chapter drawer"
                onClick={() => setDrawerOpen(false)}
                className="p-2 rounded border border-white/15 text-sandstone hover:text-warmwhite"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {chapters.map((ch, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => scrollToChapter(ch.id)}
                    className={cn(
                      "w-full text-left p-3.5 rounded-lg border transition-all flex items-center justify-between gap-3",
                      isCurrent
                        ? "border-gold bg-gold/15 text-warmwhite"
                        : "border-white/10 bg-obsidian/65 text-desert hover:border-gold/45"
                    )}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="font-editorial italic text-2xl text-gold w-7">
                        {ch.number}
                      </span>
                      <div>
                        <span className="block font-display text-sm text-warmwhite">
                          {ch.shortTitle}
                        </span>
                        <span className="block font-mono text-[11px] text-sandstone/80">
                          {ch.era}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs text-gold">→</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

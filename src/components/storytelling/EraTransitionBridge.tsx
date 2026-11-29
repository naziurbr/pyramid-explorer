"use client";

import React from "react";

export function EraTransitionBridge({
  fromEra,
  toEra,
  caption,
  glyphs = "𓈌 · 𓉴 · 𓋹",
}: {
  fromEra: string;
  toEra: string;
  caption: string;
  glyphs?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative py-14 sm:py-20 px-6 flex flex-col items-center justify-center text-center overflow-hidden"
    >
      {/* Vertical Chronological Thread */}
      <div className="w-px h-14 bg-gradient-to-b from-transparent via-gold/60 to-gold" />

      <div className="my-3 px-6 py-3 rounded-full border border-gold/30 bg-charcoal/85 backdrop-blur-sm shadow-lg flex flex-wrap items-center justify-center gap-3 text-xs">
        <span className="font-mono text-sandstone/75">{fromEra}</span>
        <span className="text-gold tracking-widest text-sm">{glyphs}</span>
        <span className="font-mono text-gold font-semibold">{toEra}</span>
      </div>

      <p className="font-editorial italic text-base sm:text-lg text-sandstone/85 max-w-lg">
        {caption}
      </p>

      <div className="mt-3 w-px h-14 bg-gradient-to-b from-gold via-gold/60 to-transparent" />
    </div>
  );
}

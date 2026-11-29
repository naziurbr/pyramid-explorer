import React from "react";
import { cn, EpistemicCategory, getEpistemicBadgeStyles } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-3 text-xs uppercase tracking-monumental text-gold font-medium",
          align === "center" && "justify-center"
        )}
      >
        <span className="w-8 h-px bg-gold/60" aria-hidden="true" />
        <span>{eyebrow}</span>
        {align === "center" && (
          <span className="w-8 h-px bg-gold/60" aria-hidden="true" />
        )}
      </div>

      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-warmwhite leading-[1.15] tracking-wide">
        {title}
      </h2>

      {subtitle && (
        <p className="font-editorial text-xl sm:text-2xl text-desert/90 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function EpistemicBadge({
  category,
  className,
}: {
  category: EpistemicCategory;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] uppercase tracking-wider border font-medium",
        getEpistemicBadgeStyles(category),
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
      {category}
    </span>
  );
}

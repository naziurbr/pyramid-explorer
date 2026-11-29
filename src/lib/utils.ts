import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type EpistemicCategory =
  | "Established Fact"
  | "Historical Interpretation"
  | "Debated Theory"
  | "Myth & Legend";

export function getEpistemicBadgeStyles(category: EpistemicCategory): string {
  switch (category) {
    case "Established Fact":
      return "border-gold/60 bg-gold/15 text-desert";
    case "Historical Interpretation":
      return "border-sandstone/50 bg-sandstone/10 text-sandstone";
    case "Debated Theory":
      return "border-amber-500/50 bg-amber-500/10 text-amber-200";
    case "Myth & Legend":
      return "border-rose-400/40 bg-rose-500/10 text-rose-200";
  }
}

export function checkWebGLAvailable(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Menu, X, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/explore-giza", label: "Explore Giza 3D" },
  { href: "/inside-great-pyramid", label: "Inside Khufu" },
  { href: "/construction", label: "Construction" },
  { href: "/timeline", label: "Timeline" },
  { href: "/pharaohs", label: "Pharaohs" },
  { href: "/mysteries", label: "Mysteries & Lab" },
  { href: "/about", label: "Sources & About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className="relative z-50 bg-obsidian/92 backdrop-blur-md border-b border-gold/20 shadow-lg"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-gold focus:text-obsidian focus:font-semibold focus:rounded"
      >
        Skip to main content
      </a>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4">
        {/* Brand Emblem */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-gold"
          aria-label="Pyramid Explorer Home"
        >
          <div className="relative w-10 h-10 flex items-center justify-center rounded border border-gold/40 bg-charcoal/90 group-hover:border-gold transition-colors">
            <svg
              viewBox="0 0 36 36"
              className="w-6 h-6 text-gold"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M18 5L32 29H4L18 5Z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M18 5L23 29M18 5V29"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeOpacity="0.65"
              />
              <circle cx="18" cy="12" r="1.5" fill="currentColor" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm sm:text-base tracking-monumental text-warmwhite uppercase font-semibold">
              Pyramid Explorer
            </span>
            <span className="text-[10px] tracking-inscription uppercase text-sandstone/80 hidden sm:block">
              Akhet-Khufu Digital Archive
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "px-3 py-2 text-xs uppercase tracking-wider transition-colors rounded relative",
                  isActive
                    ? "text-gold font-medium"
                    : "text-desert/80 hover:text-warmwhite"
                )}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0.5 left-3 right-3 h-[1.5px] bg-gold" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <Link
            href="/explore-giza"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-inscription font-medium rounded border border-gold/50 bg-gold/10 text-warmwhite hover:bg-gold hover:text-obsidian transition-all duration-200"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Launch 3D Plateau</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-gold/30 bg-charcoal text-warmwhite hover:border-gold transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="xl:hidden bg-obsidian/98 border-b border-gold/25 px-6 py-6 space-y-2 max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 rounded border text-sm tracking-wide transition-colors",
                    isActive
                      ? "border-gold/60 bg-gold/15 text-gold font-medium"
                      : "border-white/10 bg-charcoal/50 text-desert hover:border-gold/40 hover:text-warmwhite"
                  )}
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-gold/70">→</span>
                </Link>
              );
            })}
          </div>
          <div className="pt-4 mt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="text-xs text-sandstone/75 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              Interactive 3D Giza Plateau & Interior Architectural Cutaway
            </p>
            <Link
              href="/explore-giza"
              className="w-full sm:w-auto text-center px-5 py-2.5 text-xs uppercase tracking-inscription font-semibold bg-gold text-obsidian rounded"
            >
              Enter 3D Experience
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

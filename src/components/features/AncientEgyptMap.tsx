"use client";

import React, { useState } from "react";
import { EGYPT_PYRAMID_NETWORK } from "@/data/educational-features";
import { MapPin, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";

export function AncientEgyptMap() {
  const [selectedSiteId, setSelectedSiteId] = useState<string>("giza");
  const activeSite =
    EGYPT_PYRAMID_NETWORK.find((s) => s.id === selectedSiteId) ||
    EGYPT_PYRAMID_NETWORK[0];

  return (
    <div className="rounded-xl border border-gold/25 bg-charcoal/95 p-6 sm:p-8 shadow-museum-card space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="text-xs uppercase tracking-monumental text-gold">
            Fourth Dynasty Logistics Network
          </span>
          <h3 className="font-display text-2xl sm:text-3xl text-warmwhite mt-1">
            Nile Valley, Quarries &amp; Red Sea Harbor Atlas
          </h3>
        </div>
        <p className="text-xs text-sandstone max-w-md">
          Every block at Giza relied on a 900-kilometer riverine and maritime supply
          chain stretching from Aswan&apos;s First Cataract to the Gulf of Suez.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Interactive Vector Cartographic Map */}
        <div className="lg:col-span-7 rounded-lg border border-gold/25 bg-obsidian p-4 relative min-h-[440px] flex items-center justify-center overflow-hidden">
          <svg
            viewBox="0 0 400 500"
            className="w-full h-full max-h-[460px]"
            role="img"
            aria-label="Interactive map of Old Kingdom Egypt showing Nile river, Giza, Tura, Saqqara, Dahshur, Wadi al-Jarf, Hatnub, and Aswan"
          >
            {/* Subtle Coordinate Grid */}
            <defs>
              <pattern
                id="mapGrid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="rgba(198,155,80,0.08)"
                  strokeWidth="0.8"
                />
              </pattern>
            </defs>
            <rect width="400" height="500" fill="url(#mapGrid)" />

            {/* Mediterranean Coastline North */}
            <path
              d="M 20 58 Q 130 75 200 42 Q 260 55 360 65 L 360 0 L 20 0 Z"
              fill="rgba(45, 75, 90, 0.35)"
              stroke="rgba(198,155,80,0.3)"
              strokeWidth="1"
            />
            <text
              x="140"
              y="30"
              fill="#D4B98C"
              fontSize="9"
              letterSpacing="2"
              opacity="0.7"
            >
              MEDITERRANEAN SEA (WAD-WER)
            </text>

            {/* Red Sea & Gulf of Suez East */}
            <path
              d="M 272 135 L 315 245 L 365 370 L 400 370 L 400 175 L 335 125 Z"
              fill="rgba(45, 75, 90, 0.35)"
              stroke="rgba(198,155,80,0.3)"
              strokeWidth="1"
            />
            <text
              x="295"
              y="285"
              fill="#D4B98C"
              fontSize="8"
              letterSpacing="1.5"
              opacity="0.7"
              transform="rotate(64 295,285)"
            >
              RED SEA (WADI AL-JARF ROUTE)
            </text>

            {/* Nile Delta Distributaries */}
            <path
              d="M 195 112 L 145 55 M 195 112 L 195 44 M 195 112 L 245 56"
              stroke="#4B869E"
              strokeWidth="2.2"
              fill="none"
            />

            {/* Extinct Ahramat Western Nile Branch along Pyramid Strip */}
            <path
              d="M 193 112 Q 182 140 184 175"
              stroke="#C69B50"
              strokeWidth="1.8"
              strokeDasharray="3 2"
              fill="none"
            />

            {/* Main Nile River Course from First Cataract (Aswan) Northward */}
            <path
              d="M 240 445 Q 255 380 225 335 Q 198 290 206 245 Q 212 185 195 112"
              stroke="#4B869E"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />

            {/* Supply Chain Vector Line from Selected Site to Giza */}
            {activeSite.id !== "giza" && (
              <line
                x1={(activeSite.mapX / 100) * 400}
                y1={(activeSite.mapY / 100) * 500}
                x2={(47 / 100) * 400}
                y2={(22 / 100) * 500}
                stroke="#C69B50"
                strokeWidth="1.6"
                strokeDasharray="5 4"
              />
            )}

            {/* Interactive Site Nodes */}
            {EGYPT_PYRAMID_NETWORK.map((site) => {
              const cx = (site.mapX / 100) * 400;
              const cy = (site.mapY / 100) * 500;
              const isSelected = site.id === activeSite.id;
              return (
                <g
                  key={site.id}
                  onClick={() => setSelectedSiteId(site.id)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={13}
                      fill="rgba(198,155,80,0.22)"
                      stroke="#C69B50"
                      strokeWidth="1"
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 6 : 4.5}
                    fill={isSelected ? "#C69B50" : "#E6D3B2"}
                    stroke="#11100E"
                    strokeWidth="1.5"
                  />
                  <text
                    x={cx + 9}
                    y={cy + 3}
                    fill={isSelected ? "#F4EFE6" : "#D4B98C"}
                    fontSize={isSelected ? "10.5" : "9"}
                    fontWeight={isSelected ? "bold" : "normal"}
                  >
                    {site.name.split("(")[0].trim()}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Site Dossier & Accessible Selector */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5">
          <div className="flex flex-wrap gap-1.5">
            {EGYPT_PYRAMID_NETWORK.map((site) => (
              <button
                key={site.id}
                type="button"
                onClick={() => setSelectedSiteId(site.id)}
                className={cn(
                  "px-2.5 py-1.5 rounded text-xs border transition-colors",
                  site.id === activeSite.id
                    ? "bg-gold text-obsidian border-gold font-semibold"
                    : "bg-obsidian/70 text-sandstone border-white/10 hover:border-gold/40"
                )}
              >
                {site.name.split(" ")[0]}
              </button>
            ))}
          </div>

          <div className="p-6 rounded-lg border border-gold/30 bg-obsidian/85 space-y-4 flex-1">
            <div className="flex items-center justify-between text-xs text-gold">
              <span className="inline-flex items-center gap-1.5 uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                {activeSite.region}
              </span>
              <span className="font-mono text-[11px] text-sandstone">
                {activeSite.coordinatesLabel}
              </span>
            </div>

            <div>
              <h4 className="font-display text-2xl text-warmwhite">
                {activeSite.name}
              </h4>
              <p className="font-editorial italic text-base text-gold-light">
                Ancient Name: {activeSite.ancientName}
              </p>
            </div>

            <div className="p-3 rounded bg-charcoal border border-white/10 flex items-center justify-between text-xs">
              <span className="text-sandstone flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-gold" />
                Distance to Akhet-Khufu (Giza):
              </span>
              <strong className="text-warmwhite">
                {activeSite.distanceFromGizaKm === 0
                  ? "Origin Nexus (0 km)"
                  : `${activeSite.distanceFromGizaKm} km`}
              </strong>
            </div>

            <p className="text-sm text-desert/90 leading-relaxed">
              {activeSite.description}
            </p>

            <div className="space-y-2 pt-2">
              <span className="text-[11px] uppercase tracking-inscription text-gold font-medium">
                Archaeological Evidence &amp; Exports:
              </span>
              <ul className="grid grid-cols-1 gap-1.5 text-xs text-sandstone">
                {activeSite.keyFinds.map((find, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-gold">◆</span>
                    <span>{find}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

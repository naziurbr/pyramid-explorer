"use client";

import React, { useState, useMemo } from "react";
import { Calculator, Droplets, Gauge, Users } from "lucide-react";

export function ConstructionSimulator() {
  const [blockMassTons, setBlockMassTons] = useState<number>(2.5);
  const [rampAngleDeg, setRampAngleDeg] = useState<number>(7);
  const [sandCondition, setSandCondition] = useState<"dry" | "optimal-wet" | "oversaturated">(
    "optimal-wet"
  );
  const [activePhyleWorkers, setActivePhyleWorkers] = useState<number>(40);

  const physics = useMemo(() => {
    // Experimental sliding friction coefficients based on Fall et al. (PRL 2014)
    const mu =
      sandCondition === "optimal-wet"
        ? 0.22
        : sandCondition === "dry"
        ? 0.46
        : 0.54;

    const massKg = blockMassTons * 1000;
    const g = 9.81;
    const thetaRad = (rampAngleDeg * Math.PI) / 180;

    // F_total = m*g*sin(theta) + mu*m*g*cos(theta)
    const gravityComponentN = massKg * g * Math.sin(thetaRad);
    const frictionComponentN = mu * massKg * g * Math.cos(thetaRad);
    const totalForceNewtons = gravityComponentN + frictionComponentN;

    // Sustained human pulling output on wooden sledge ropes ~320 Newtons/worker
    const forcePerWorkerN = 320;
    const minimumHaulersRequired = Math.ceil(totalForceNewtons / forcePerWorkerN);
    const feasible = activePhyleWorkers >= minimumHaulersRequired;
    const utilizationPct = Math.round(
      (minimumHaulersRequired / activePhyleWorkers) * 100
    );

    return {
      mu,
      totalForceKN: (totalForceNewtons / 1000).toFixed(1),
      minimumHaulersRequired,
      feasible,
      utilizationPct,
    };
  }, [blockMassTons, rampAngleDeg, sandCondition, activePhyleWorkers]);

  return (
    <div className="rounded-xl border border-gold/25 bg-charcoal/95 p-6 sm:p-8 shadow-museum-card space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="text-xs uppercase tracking-monumental text-gold">
            Experimental Archaeology Physics Lab
          </span>
          <h3 className="font-display text-2xl sm:text-3xl text-warmwhite mt-1">
            Megalithic Sledge &amp; Ramp Hauling Simulator
          </h3>
        </div>
        <p className="text-xs text-sandstone max-w-md">
          Modeled on Fall et al. (<em>Physical Review Letters</em>, 2014) &amp;
          Lehner&apos;s Giza ramp surveys. Test how moistened sand and ramp slope
          govern human hauling capacity.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-5">
          {/* Preset Stone Blocks */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setBlockMassTons(2.5);
                setRampAngleDeg(7);
                setActivePhyleWorkers(28);
              }}
              className="px-3 py-1.5 rounded text-xs border border-gold/35 bg-obsidian text-desert hover:border-gold"
            >
              Core Limestone Block (2.5 t)
            </button>
            <button
              type="button"
              onClick={() => {
                setBlockMassTons(15);
                setRampAngleDeg(6);
                setActivePhyleWorkers(160);
              }}
              className="px-3 py-1.5 rounded text-xs border border-gold/35 bg-obsidian text-desert hover:border-gold"
            >
              Tura Casing / Boat Slab (15 t)
            </button>
            <button
              type="button"
              onClick={() => {
                setBlockMassTons(55);
                setRampAngleDeg(5);
                setActivePhyleWorkers(520);
              }}
              className="px-3 py-1.5 rounded text-xs border border-gold/35 bg-obsidian text-desert hover:border-gold"
            >
              King&apos;s Chamber Granite Beam (55 t)
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="sim-mass" className="text-desert font-medium">
                  Stone Block Mass (Metric Tons)
                </label>
                <span className="text-gold font-semibold">{blockMassTons} tons</span>
              </div>
              <input
                id="sim-mass"
                type="range"
                min={1}
                max={70}
                step={0.5}
                value={blockMassTons}
                onChange={(e) => setBlockMassTons(parseFloat(e.target.value))}
                className="w-full accent-[#C69B50]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="sim-angle" className="text-desert font-medium">
                  Haulage Ramp Incline Angle (Degrees)
                </label>
                <span className="text-gold font-semibold">
                  {rampAngleDeg}° ({Math.round(Math.tan((rampAngleDeg * Math.PI) / 180) * 100)}% grade)
                </span>
              </div>
              <input
                id="sim-angle"
                type="range"
                min={2}
                max={18}
                step={0.5}
                value={rampAngleDeg}
                onChange={(e) => setRampAngleDeg(parseFloat(e.target.value))}
                className="w-full accent-[#C69B50]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="sim-workers" className="text-desert font-medium">
                  Assigned Hauling Crew Size (Workers)
                </label>
                <span className="text-gold font-semibold">{activePhyleWorkers} haulers</span>
              </div>
              <input
                id="sim-workers"
                type="range"
                min={10}
                max={700}
                step={5}
                value={activePhyleWorkers}
                onChange={(e) => setActivePhyleWorkers(parseInt(e.target.value, 10))}
                className="w-full accent-[#C69B50]"
              />
            </div>

            <div className="space-y-2">
              <span className="block text-xs text-desert font-medium">
                Causeway Surface Preparation (Capillary Moisture):
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "dry", label: "Dry Loose Sand (μ=0.46)" },
                    { id: "optimal-wet", label: "Moistened Sand ~4% H₂O (μ=0.22)" },
                    { id: "oversaturated", label: "Muddy / Flooded (μ=0.54)" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSandCondition(opt.id)}
                    className={`p-2.5 rounded text-xs border text-center transition-colors ${
                      sandCondition === opt.id
                        ? "border-gold bg-gold/20 text-warmwhite font-semibold"
                        : "border-white/10 bg-obsidian/60 text-sandstone"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Output Telemetry & Dynamic Vector Diagram */}
        <div className="lg:col-span-5 rounded-lg border border-gold/30 bg-obsidian/90 p-6 space-y-5">
          {/* Dynamic Inclined Ramp SVG */}
          <div className="h-36 w-full rounded bg-charcoal/80 border border-white/10 p-3 flex items-center justify-center">
            <svg viewBox="0 0 280 110" className="w-full h-full" aria-hidden="true">
              <line x1="15" y1="95" x2="265" y2="95" stroke="#80633D" strokeWidth="1.5" />
              <polygon
                points={`20,95 250,95 250,${95 - rampAngleDeg * 3.8}`}
                fill="rgba(198,155,80,0.18)"
                stroke="#C69B50"
                strokeWidth="1.5"
              />
              {/* Sledge + Stone Block on Incline */}
              <g
                transform={`translate(115, ${
                  95 - rampAngleDeg * 1.9 - 14
                }) rotate(${-rampAngleDeg})`}
              >
                <rect
                  x="-22"
                  y="-14"
                  width="44"
                  height="22"
                  fill="#D4B98C"
                  stroke="#11100E"
                />
                <line x1="-26" y1="10" x2="28" y2="10" stroke="#80633D" strokeWidth="3" />
                <line
                  x1="22"
                  y1="-2"
                  x2="70"
                  y2="-2"
                  stroke={physics.feasible ? "#58D5C9" : "#F87171"}
                  strokeWidth="2"
                  strokeDasharray="3 2"
                />
              </g>
              <text x="26" y="22" fill="#E6D3B2" fontSize="10">
                Slope: {rampAngleDeg}° | μ = {physics.mu}
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded bg-charcoal border border-white/10">
              <span className="text-[10px] uppercase tracking-wider text-sandstone flex items-center gap-1">
                <Gauge className="w-3 h-3 text-gold" />
                Pulling Tension
              </span>
              <p className="font-display text-xl text-warmwhite mt-1">
                {physics.totalForceKN} kN
              </p>
            </div>
            <div className="p-3 rounded bg-charcoal border border-white/10">
              <span className="text-[10px] uppercase tracking-wider text-sandstone flex items-center gap-1">
                <Users className="w-3 h-3 text-gold" />
                Min. Haulers Needed
              </span>
              <p className="font-display text-xl text-warmwhite mt-1">
                {physics.minimumHaulersRequired} men
              </p>
            </div>
          </div>

          <div
            role="status"
            className={`p-4 rounded border text-xs leading-relaxed ${
              physics.feasible
                ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-100"
                : "border-rose-400/40 bg-rose-500/10 text-rose-100"
            }`}
          >
            <p className="font-semibold uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5" />
              {physics.feasible
                ? `Haul Feasible (${physics.utilizationPct}% Crew Effort)`
                : `Insufficient Hauling Force (Need ${
                    physics.minimumHaulersRequired - activePhyleWorkers
                  } More Workers)`}
            </p>
            <p className="opacity-90">
              {sandCondition === "optimal-wet" ? (
                <>
                  <Droplets className="w-3 h-3 inline mr-1" />
                  Pouring water ahead of the wooden runners cuts sliding friction
                  roughly in half compared to dry sand.
                </>
              ) : (
                "Switch to moistened sand (~4% water) or lower the ramp angle to reduce required manpower."
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

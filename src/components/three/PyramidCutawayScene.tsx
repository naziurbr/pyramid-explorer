"use client";

import React, { useMemo, useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html, Line } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { GREAT_PYRAMID_CHAMBERS } from "@/data/pyramid-interior";
import { useExplorerStore } from "@/store/useExplorerStore";
import { getProceduralPyramidTextures } from "./proceduralTextures";

function CutawayCameraRig({
  controlsRef,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const { selectedChamberId, cutawayResetTick } = useExplorerStore();

  const desiredPos = useRef(new THREE.Vector3(11.5, 5.2, 10.5));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.6, 0.2));
  const animating = useRef(false);

  useEffect(() => {
    const ch = GREAT_PYRAMID_CHAMBERS.find((c) => c.id === selectedChamberId);
    if (ch) {
      desiredPos.current.set(...ch.cameraPosition);
      desiredTarget.current.set(...ch.cameraTarget);
      animating.current = true;
    }
  }, [selectedChamberId]);

  useEffect(() => {
    if (cutawayResetTick > 0) {
      desiredPos.current.set(11.5, 5.2, 10.5);
      desiredTarget.current.set(0, 1.6, 0.2);
      animating.current = true;
    }
  }, [cutawayResetTick]);

  useFrame((_, delta) => {
    if (!animating.current || !controlsRef.current) return;
    const step = Math.min(1, delta * 3.4);
    camera.position.lerp(desiredPos.current, step);
    controlsRef.current.target.lerp(desiredTarget.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.12 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.12
    ) {
      animating.current = false;
    }
  });

  return null;
}

function PyramidCutawayShell() {
  const { showMasonryShell, showBedrockStrata, cutawayOpacity } =
    useExplorerStore();
  const textures = useMemo(() => getProceduralPyramidTextures(), []);

  // Pyramid total scale: Base = 11.5 units (230.3m -> 1 unit = 20m), Height = 7.33 units (146.6m)
  // Cutaway western half solid + translucent eastern cross-section
  const halfCourses = useMemo(() => {
    const arr = [];
    const tiers = 22;
    const h = 7.33 / tiers;
    for (let i = 0; i < tiers; i++) {
      const p = i / tiers;
      const fullW = 11.5 * (1 - p * 0.96);
      arr.push({
        fullW,
        halfW: fullW / 2,
        y: i * h + h / 2,
        h: h * 0.98,
      });
    }
    return arr;
  }, []);

  return (
    <group>
      {/* Subterranean Mokattam Bedrock Cross-Section Block */}
      {showBedrockStrata && (
        <group>
          <mesh position={[-3.2, -1.6, 0]} receiveShadow>
            <boxGeometry args={[6.4, 3.2, 12.6]} />
            <meshStandardMaterial
              map={textures.limestoneMap}
              color="#5E4D38"
              roughness={0.95}
            />
          </mesh>
          <mesh position={[3.2, -1.6, 0]}>
            <boxGeometry args={[6.4, 3.2, 12.6]} />
            <meshStandardMaterial
              color="#473A2B"
              transparent
              opacity={0.22}
              roughness={0.95}
            />
          </mesh>
          {/* Ground level baseline grid */}
          <gridHelper
            args={[15, 15, "#C69B50", "#382F24"]}
            position={[0, 0.01, 0]}
          />
        </group>
      )}

      {/* Stepped Western Masonry Cutaway Half (-X side solid, +X side open section) */}
      {showMasonryShell && (
        <group>
          {halfCourses.map((tier, idx) => (
            <mesh key={idx} position={[-tier.halfW / 2 - 0.18, tier.y, 0]}>
              <boxGeometry args={[tier.halfW, tier.h, tier.fullW]} />
              <meshStandardMaterial
                map={textures.limestoneMap}
                color="#B89868"
                roughness={0.88}
              />
            </mesh>
          ))}

          {/* Ghosted Wireframe + Translucent Outer Pyramid Silhouette */}
          <mesh
            position={[0, 7.33 / 2, 0]}
            rotation={[0, Math.PI / 4, 0]}
          >
            <coneGeometry args={[11.5 * Math.SQRT1_2, 7.33, 4]} />
            <meshStandardMaterial
              color="#E6D3B2"
              transparent
              opacity={cutawayOpacity}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Architectural Wireframe Edges */}
          <Line
            points={[
              [-5.75, 0, -5.75],
              [5.75, 0, -5.75],
              [5.75, 0, 5.75],
              [-5.75, 0, 5.75],
              [-5.75, 0, -5.75],
              [0, 7.33, 0],
              [5.75, 0, -5.75],
              [0, 7.33, 0],
              [5.75, 0, 5.75],
              [0, 7.33, 0],
              [-5.75, 0, 5.75],
            ]}
            color="#C69B50"
            lineWidth={1.2}
            transparent
            opacity={0.55}
          />
        </group>
      )}
    </group>
  );
}

function DocumentedInternalArchitecture() {
  const {
    selectedChamberId,
    selectChamber,
    showStarShafts,
    showScanPyramidsVoids,
  } = useExplorerStore();
  const textures = useMemo(() => getProceduralPyramidTextures(), []);

  // Coordinate Convention:
  // North = +Z (+5.75 is North base edge), South = -Z (-5.75 is South base edge)
  // 1 unit ≈ 20 meters conceptually scaled slightly larger on chamber thickness for clear educational legibility

  const isSelected = (id: string) => selectedChamberId === id;

  return (
    <group>
      {/* 1. DESCENDING PASSAGE & NORTH ENTRANCE (+Z = +4.9, Y = +0.85 down to Z = -0.2, Y = -2.1) */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          selectChamber("descending-passage");
        }}
      >
        {/* North Chevron Entrance Gable */}
        <mesh position={[0, 1.05, 4.95]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.55, 0.55, 0.28]} />
          <meshStandardMaterial
            color={isSelected("descending-passage") ? "#FFD479" : "#E6D3B2"}
            emissive={isSelected("descending-passage") ? "#C69B50" : "#000000"}
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Long 105m Straight Descending Corridor */}
        <Line
          points={[
            [0, 0.9, 4.9],
            [0, -2.1, -0.1],
            [0, -2.1, -0.5],
          ]}
          color={isSelected("descending-passage") ? "#FFD479" : "#D4B98C"}
          lineWidth={isSelected("descending-passage") ? 5 : 3.2}
        />
        <mesh
          position={[0, -0.6, 2.4]}
          rotation={[0.53, 0, 0]}
        >
          <boxGeometry args={[0.24, 0.24, 5.8]} />
          <meshStandardMaterial
            color={isSelected("descending-passage") ? "#FFD479" : "#C9AD80"}
            emissive={isSelected("descending-passage") ? "#C69B50" : "#221A10"}
            emissiveIntensity={isSelected("descending-passage") ? 0.55 : 0.15}
          />
        </mesh>
      </group>

      {/* 2. SUBTERRANEAN CHAMBER (-30m below base -> Y = -2.1, Z = -0.5) */}
      <group
        position={[0, -2.1, -0.65]}
        onClick={(e) => {
          e.stopPropagation();
          selectChamber("subterranean-chamber");
        }}
      >
        <mesh>
          <boxGeometry args={[0.95, 0.48, 0.75]} />
          <meshStandardMaterial
            color={isSelected("subterranean-chamber") ? "#FFD479" : "#B39264"}
            emissive={isSelected("subterranean-chamber") ? "#C69B50" : "#201810"}
            emissiveIntensity={isSelected("subterranean-chamber") ? 0.6 : 0.2}
          />
        </mesh>
        {/* Blind southern exploratory passage */}
        <mesh position={[0, -0.1, -0.65]}>
          <boxGeometry args={[0.16, 0.16, 0.65]} />
          <meshStandardMaterial color="#8F734C" />
        </mesh>
      </group>

      {/* 3. ASCENDING PASSAGE & 3 GRANITE PLUGS (Z = +3.3, Y = +0.1 up to Z = +1.4, Y = +1.45) */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          selectChamber("ascending-passage");
        }}
      >
        <mesh position={[0, 0.78, 2.35]} rotation={[-0.61, 0, 0]}>
          <boxGeometry args={[0.24, 0.24, 2.35]} />
          <meshStandardMaterial
            color={isSelected("ascending-passage") ? "#FFD479" : "#DFC496"}
            emissive={isSelected("ascending-passage") ? "#C69B50" : "#241B10"}
            emissiveIntensity={isSelected("ascending-passage") ? 0.6 : 0.2}
          />
        </mesh>
        {/* 3 Aswan Granite Plugs at lower mouth */}
        <mesh position={[0, 0.24, 3.12]} rotation={[-0.61, 0, 0]}>
          <boxGeometry args={[0.28, 0.28, 0.42]} />
          <meshStandardMaterial
            map={textures.graniteMap}
            color="#C96F5B"
            emissive="#8F3D2B"
            emissiveIntensity={0.35}
          />
        </mesh>

        {/* Near-vertical Well / Escape Shaft down to Descending Passage */}
        <Line
          points={[
            [0.12, 1.42, 1.4],
            [0.18, 0.1, 1.15],
            [0, -1.75, 0.35],
          ]}
          color="#9A7536"
          lineWidth={1.6}
          dashed
          dashSize={0.12}
          gapSize={0.08}
        />
      </group>

      {/* 4. QUEEN'S CHAMBER & HORIZONTAL PASSAGE (Y = +1.45, Z = 0.0 center axis) */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          selectChamber("queens-chamber");
        }}
      >
        {/* Horizontal passage from Grand Gallery foot */}
        <mesh position={[0, 1.42, 0.72]}>
          <boxGeometry args={[0.2, 0.2, 1.4]} />
          <meshStandardMaterial
            color={isSelected("queens-chamber") ? "#FFD479" : "#D4B98C"}
          />
        </mesh>
        {/* Gabled Queen's Chamber */}
        <mesh position={[0, 1.48, 0]}>
          <boxGeometry args={[0.62, 0.46, 0.56]} />
          <meshStandardMaterial
            map={textures.turaMap}
            color={isSelected("queens-chamber") ? "#FFD479" : "#EFE1C6"}
            emissive={isSelected("queens-chamber") ? "#C69B50" : "#2A2115"}
            emissiveIntensity={isSelected("queens-chamber") ? 0.6 : 0.22}
          />
        </mesh>
        {/* Pointed Limestone Gable Roof */}
        <mesh position={[0, 1.8, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[0.42, 0.28, 4]} />
          <meshStandardMaterial
            color={isSelected("queens-chamber") ? "#FFD479" : "#E6D3B2"}
          />
        </mesh>
      </group>

      {/* 5. THE GRAND GALLERY (Z = +1.4, Y = +1.45 climbing to Z = -0.45, Y = +2.95) */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          selectChamber("grand-gallery");
        }}
      >
        <mesh position={[0, 2.28, 0.48]} rotation={[-0.66, 0, 0]}>
          <boxGeometry args={[0.38, 0.68, 2.42]} />
          <meshStandardMaterial
            map={textures.turaMap}
            color={isSelected("grand-gallery") ? "#FFD479" : "#F4EFE6"}
            emissive={isSelected("grand-gallery") ? "#C69B50" : "#3A2D1B"}
            emissiveIntensity={isSelected("grand-gallery") ? 0.62 : 0.28}
          />
        </mesh>
      </group>

      {/* 6. KING'S CHAMBER & 5 GRANITE RELIEVING CHAMBERS (Y = +3.15, Z = -0.95) */}
      <group
        position={[0, 3.12, -0.95]}
        onClick={(e) => {
          e.stopPropagation();
          selectChamber("kings-chamber");
        }}
      >
        {/* Antechamber portcullis vestibule */}
        <mesh position={[0, -0.08, 0.42]}>
          <boxGeometry args={[0.24, 0.3, 0.28]} />
          <meshStandardMaterial map={textures.graniteMap} color="#B86B58" />
        </mesh>

        {/* Main Aswan Pink Granite Sanctuary (10 x 20 cubits) */}
        <mesh>
          <boxGeometry args={[0.88, 0.48, 0.52]} />
          <meshStandardMaterial
            map={textures.graniteMap}
            color={isSelected("kings-chamber") ? "#FFB980" : "#C4715E"}
            emissive={isSelected("kings-chamber") ? "#C69B50" : "#421E16"}
            emissiveIntensity={isSelected("kings-chamber") ? 0.65 : 0.32}
          />
        </mesh>

        {/* Five Stacked Stress-Relieving Granite Beam Chambers Overhead */}
        {[0.34, 0.48, 0.62, 0.76, 0.9].map((yOff, idx) => (
          <mesh key={idx} position={[0, yOff, 0]}>
            <boxGeometry args={[0.82, 0.08, 0.48]} />
            <meshStandardMaterial
              color={isSelected("kings-chamber") ? "#FFD479" : "#A65E4E"}
            />
          </mesh>
        ))}

        {/* Campbell's Chamber Limestone Chevron Gable Cap */}
        <mesh position={[0, 1.08, 0]} rotation={[0, 0, 0]}>
          <coneGeometry args={[0.48, 0.28, 4]} />
          <meshStandardMaterial color="#E6D3B2" />
        </mesh>
      </group>

      {/* FOUR NARROW ASTRONOMICAL / MODEL SHAFTS */}
      {showStarShafts && (
        <group>
          {/* King's Chamber North Shaft -> Thuban (~32.6°) */}
          <Line
            points={[
              [0, 3.2, -0.75],
              [0, 4.85, 2.25],
            ]}
            color="#7CC6FE"
            lineWidth={1.8}
          />
          {/* King's Chamber South Shaft -> Orion's Belt (~45°) */}
          <Line
            points={[
              [0, 3.2, -1.15],
              [0, 5.05, -2.95],
            ]}
            color="#7CC6FE"
            lineWidth={1.8}
          />
          {/* Queen's Chamber North & South Stopped Shafts */}
          <Line
            points={[
              [0, 1.55, 0.22],
              [0, 3.35, 2.3],
            ]}
            color="#6BA3BE"
            lineWidth={1.4}
            dashed
            dashSize={0.1}
            gapSize={0.07}
          />
          <Line
            points={[
              [0, 1.55, -0.22],
              [0, 3.35, -2.3],
            ]}
            color="#6BA3BE"
            lineWidth={1.4}
            dashed
            dashSize={0.1}
            gapSize={0.07}
          />
        </group>
      )}

      {/* DOCUMENTED SCANPYRAMIDS MUON DISCOVERIES (2017 Big Void & 2023 North Face Corridor) */}
      {showScanPyramidsVoids && (
        <group>
          {/* 30m+ ScanPyramids Big Void above Grand Gallery */}
          <mesh position={[0, 3.38, 0.55]} rotation={[-0.45, 0, 0]}>
            <boxGeometry args={[0.38, 0.42, 1.85]} />
            <meshStandardMaterial
              color="#58D5C9"
              emissive="#25A195"
              emissiveIntensity={0.55}
              transparent
              opacity={0.48}
            />
          </mesh>
          {/* 9m ScanPyramids North Face Corridor (2023) */}
          <mesh position={[0, 1.32, 4.55]}>
            <boxGeometry args={[0.2, 0.2, 0.65]} />
            <meshStandardMaterial
              color="#58D5C9"
              emissive="#25A195"
              emissiveIntensity={0.6}
              transparent
              opacity={0.6}
            />
          </mesh>
        </group>
      )}

      {/* Interactive 3D Architectural Callout Pins */}
      {GREAT_PYRAMID_CHAMBERS.map((chamber) => {
        const active = selectedChamberId === chamber.id;
        return (
          <Html
            key={chamber.id}
            position={[
              chamber.position3D[0] + 0.55,
              chamber.position3D[1] + 0.22,
              chamber.position3D[2],
            ]}
            center
            distanceFactor={20}
            zIndexRange={[10, 0]}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                selectChamber(chamber.id);
              }}
              className={`px-2 py-0.5 rounded border text-[10px] whitespace-nowrap tracking-wider uppercase font-display transition-all ${
                active
                  ? "bg-gold text-obsidian border-warmwhite font-bold scale-105 shadow-md"
                  : "bg-obsidian/85 text-desert border-gold/40 hover:border-gold"
              }`}
            >
              {chamber.name.split("&")[0].trim()}
            </button>
          </Html>
        );
      })}
    </group>
  );
}

export function PyramidCutawayCanvas() {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [11.5, 5.2, 10.5], fov: 40, near: 0.2, far: 120 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={["#12100E"]} />
      <ambientLight intensity={0.75} color="#F4EFE6" />
      <directionalLight position={[15, 22, 18]} intensity={1.85} color="#FFE4B8" />
      <directionalLight position={[-12, 8, -10]} intensity={0.65} color="#9BB2D4" />

      <PyramidCutawayShell />
      <DocumentedInternalArchitecture />

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.07}
        minDistance={4.5}
        maxDistance={28}
      />

      <CutawayCameraRig controlsRef={controlsRef} />
    </Canvas>
  );
}

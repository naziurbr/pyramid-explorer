"use client";

import React, { useMemo, useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html, Stars } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { GIZA_MONUMENTS } from "@/data/giza-monuments";
import { useExplorerStore, LightingPreset } from "@/store/useExplorerStore";
import { getProceduralPyramidTextures } from "./proceduralTextures";

const CAMERA_PRESETS: Record<
  string,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  overview: { pos: [36, 20, 38], target: [2, 2, 3] },
  diagonal: { pos: [-34, 15, 38], target: [4, 4, -2] },
  khufu: { pos: [29, 12, 4], target: [14, 4.5, -12] },
  sphinx: { pos: [27, 4.2, 19], target: [16, 1.0, 13] },
  aerial: { pos: [3, 52, 10], target: [2, 0, 3] },
};

function SteppedRoyalPyramid({
  monumentId,
  position,
  baseWidth,
  height,
  tiers = 22,
  hasTuraCap = false,
  hasGraniteLower = false,
  northGash = false,
}: {
  monumentId: string;
  position: [number, number, number];
  baseWidth: number;
  height: number;
  tiers?: number;
  hasTuraCap?: boolean;
  hasGraniteLower?: boolean;
  northGash?: boolean;
}) {
  const {
    selectedMonumentId,
    hoveredMonumentId,
    selectMonument,
    hoverMonument,
    showPlateauLabels,
  } = useExplorerStore();

  const isSelected = selectedMonumentId === monumentId;
  const isHovered = hoveredMonumentId === monumentId;
  const textures = useMemo(() => getProceduralPyramidTextures(), []);
  const monument = useMemo(
    () => GIZA_MONUMENTS.find((m) => m.id === monumentId),
    [monumentId]
  );

  const tierData = useMemo(() => {
    const list = [];
    const tierHeight = height / tiers;
    // Flat truncated top on Khufu, sharper on Khafre
    const topRatio = hasTuraCap ? 0.03 : 0.065;
    for (let i = 0; i < tiers; i++) {
      const progress = i / tiers;
      const w = baseWidth * (1 - progress * (1 - topRatio));
      const y = i * tierHeight + tierHeight / 2;
      const isGranite = hasGraniteLower && progress < 0.25;
      const isCap = hasTuraCap && progress > 0.74;
      list.push({ w, y, h: tierHeight * 1.01, isGranite, isCap });
    }
    return list;
  }, [baseWidth, height, tiers, hasTuraCap, hasGraniteLower]);

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        selectMonument(monumentId);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        hoverMonument(monumentId);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        hoverMonument(null);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Socket foundation pavement */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[baseWidth * 1.07, 0.16, baseWidth * 1.07]} />
        <meshStandardMaterial
          map={textures.turaMap}
          color={isSelected ? "#E5C37E" : "#D6BE96"}
          roughness={0.82}
        />
      </mesh>

      {/* Stepped masonry courses */}
      {tierData.map((tier, idx) => (
        <mesh
          key={idx}
          position={[0, tier.y, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[tier.w, tier.h, tier.w]} />
          <meshStandardMaterial
            map={
              tier.isGranite
                ? textures.graniteMap
                : tier.isCap
                ? textures.turaMap
                : textures.limestoneMap
            }
            bumpMap={textures.limestoneBump}
            bumpScale={tier.isCap ? 0.02 : 0.08}
            color={
              isSelected
                ? "#F2D294"
                : isHovered
                ? "#E5C58B"
                : tier.isCap
                ? "#EFE3CC"
                : tier.isGranite
                ? "#9E6A58"
                : "#D2B282"
            }
            emissive={isSelected ? "#C69B50" : isHovered ? "#80633D" : "#000000"}
            emissiveIntensity={isSelected ? 0.18 : isHovered ? 0.1 : 0}
            roughness={tier.isCap ? 0.55 : 0.88}
          />
        </mesh>
      ))}

      {/* Smooth sloped Tura casing cap on Khafre's summit */}
      {hasTuraCap && (
        <mesh
          position={[0, height * 0.87, 0]}
          rotation={[0, Math.PI / 4, 0]}
          castShadow
        >
          <coneGeometry args={[baseWidth * 0.21, height * 0.27, 4]} />
          <meshStandardMaterial
            map={textures.turaMap}
            color={isSelected ? "#FFF2D6" : "#EFE4CE"}
            roughness={0.48}
          />
        </mesh>
      )}

      {/* Menkaure 1196 CE north face vertical gash */}
      {northGash && (
        <mesh position={[0, height * 0.36, -baseWidth * 0.34]}>
          <boxGeometry args={[baseWidth * 0.09, height * 0.42, baseWidth * 0.16]} />
          <meshStandardMaterial color="#3B2D20" roughness={0.95} />
        </mesh>
      )}

      {/* Selection perimeter beacon ring */}
      {(isSelected || isHovered) && (
        <mesh position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[baseWidth * 0.76, baseWidth * 0.8, 4]} />
          <meshBasicMaterial
            color="#C69B50"
            transparent
            opacity={isSelected ? 0.85 : 0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Floating Monument Label */}
      {showPlateauLabels && monument && (
        <Html
          position={[0, height + 1.4, 0]}
          center
          distanceFactor={42}
          zIndexRange={[10, 0]}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              selectMonument(monumentId);
            }}
            className={`px-2.5 py-1 rounded border text-[11px] whitespace-nowrap tracking-wider uppercase font-display transition-all shadow-lg ${
              isSelected
                ? "bg-gold text-obsidian border-warmwhite font-bold scale-105"
                : "bg-obsidian/85 text-warmwhite border-gold/45 hover:border-gold"
            }`}
          >
            {monument.name}
          </button>
        </Html>
      )}
    </group>
  );
}

function GreatSphinxSculpture() {
  const {
    selectedMonumentId,
    hoveredMonumentId,
    selectMonument,
    hoverMonument,
    showPlateauLabels,
  } = useExplorerStore();
  const monumentId = "great-sphinx";
  const isSelected = selectedMonumentId === monumentId;
  const isHovered = hoveredMonumentId === monumentId;
  const textures = useMemo(() => getProceduralPyramidTextures(), []);

  const matColor = isSelected ? "#F0CF90" : isHovered ? "#E2C186" : "#CCA874";

  return (
    <group
      position={[16, -0.6, 13]}
      onClick={(e) => {
        e.stopPropagation();
        selectMonument(monumentId);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        hoverMonument(monumentId);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        hoverMonument(null);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Rock-cut quarry enclosure floor */}
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <boxGeometry args={[6.4, 0.3, 3.4]} />
        <meshStandardMaterial color="#8E724B" roughness={0.95} />
      </mesh>

      {/* Stratified recumbent leonine body facing East (+X) */}
      <mesh position={[-0.5, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.6, 0.95, 1.25]} />
        <meshStandardMaterial
          map={textures.limestoneMap}
          color={matColor}
          emissive={isSelected ? "#C69B50" : "#000000"}
          emissiveIntensity={isSelected ? 0.2 : 0}
          roughness={0.88}
        />
      </mesh>

      {/* Haunches */}
      <mesh position={[-1.9, 0.55, 0]} castShadow>
        <boxGeometry args={[1.1, 1.05, 1.4]} />
        <meshStandardMaterial map={textures.limestoneMap} color={matColor} roughness={0.88} />
      </mesh>

      {/* Extended forepaws + Dream Stele of Thutmose IV */}
      <mesh position={[1.95, 0.2, -0.42]} castShadow>
        <boxGeometry args={[1.7, 0.36, 0.32]} />
        <meshStandardMaterial map={textures.limestoneMap} color={matColor} roughness={0.86} />
      </mesh>
      <mesh position={[1.95, 0.2, 0.42]} castShadow>
        <boxGeometry args={[1.7, 0.36, 0.32]} />
        <meshStandardMaterial map={textures.limestoneMap} color={matColor} roughness={0.86} />
      </mesh>
      {/* Granite Dream Stele */}
      <mesh position={[1.35, 0.42, 0]} castShadow>
        <boxGeometry args={[0.12, 0.55, 0.36]} />
        <meshStandardMaterial map={textures.graniteMap} color="#9C6555" roughness={0.65} />
      </mesh>

      {/* Royal Head & Nemes Headdress */}
      <mesh position={[1.05, 1.25, 0]} castShadow>
        <boxGeometry args={[0.72, 0.78, 0.68]} />
        <meshStandardMaterial map={textures.limestoneMap} color={matColor} roughness={0.8} />
      </mesh>
      {/* Flared Nemes Lappets */}
      <mesh position={[0.92, 1.22, 0]} castShadow>
        <boxGeometry args={[0.65, 0.68, 0.98]} />
        <meshStandardMaterial map={textures.turaMap} color={matColor} roughness={0.82} />
      </mesh>

      {showPlateauLabels && (
        <Html position={[0.5, 2.5, 0]} center distanceFactor={38}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              selectMonument(monumentId);
            }}
            className={`px-2.5 py-1 rounded border text-[11px] whitespace-nowrap tracking-wider uppercase font-display transition-all ${
              isSelected
                ? "bg-gold text-obsidian border-warmwhite font-bold"
                : "bg-obsidian/85 text-warmwhite border-gold/45 hover:border-gold"
            }`}
          >
            Great Sphinx
          </button>
        </Html>
      )}
    </group>
  );
}

function ArchaeologicalComplexes() {
  const {
    selectedMonumentId,
    selectMonument,
    hoverMonument,
    showPlateauLabels,
  } = useExplorerStore();
  const textures = useMemo(() => getProceduralPyramidTextures(), []);

  return (
    <group>
      {/* 1. Khafre Valley Temple & 495m Covered Causeway */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          selectMonument("khafre-valley-temple");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          hoverMonument("khafre-valley-temple");
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          hoverMonument(null);
          document.body.style.cursor = "auto";
        }}
      >
        {/* Valley Temple */}
        <mesh position={[16.5, -0.1, 17.5]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 1.15, 3.4]} />
          <meshStandardMaterial
            map={textures.graniteMap}
            color={selectedMonumentId === "khafre-valley-temple" ? "#E8C382" : "#A97B65"}
            roughness={0.7}
          />
        </mesh>
        {/* Khafre Mortuary Temple */}
        <mesh position={[4.5, 1.1, 4]} castShadow receiveShadow>
          <boxGeometry args={[2.8, 0.7, 3.6]} />
          <meshStandardMaterial map={textures.limestoneMap} color="#C9AB7C" roughness={0.88} />
        </mesh>
        {/* Diagonal Causeway connecting Mortuary Temple to Valley Temple */}
        <mesh
          position={[10.5, 0.35, 10.8]}
          rotation={[0, -Math.PI / 4.1, -0.05]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[18.2, 0.38, 0.55]} />
          <meshStandardMaterial
            map={textures.turaMap}
            color={selectedMonumentId === "khafre-valley-temple" ? "#F0D49B" : "#DEC8A1"}
            roughness={0.8}
          />
        </mesh>

        {showPlateauLabels && (
          <Html position={[16.5, 1.6, 17.5]} center distanceFactor={38}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                selectMonument("khafre-valley-temple");
              }}
              className={`px-2 py-0.5 rounded border text-[10px] whitespace-nowrap uppercase font-display ${
                selectedMonumentId === "khafre-valley-temple"
                  ? "bg-gold text-obsidian border-warmwhite font-bold"
                  : "bg-obsidian/80 text-desert border-gold/40"
              }`}
            >
              Valley Temple & Causeway
            </button>
          </Html>
        )}
      </group>

      {/* 2. Khufu Solar Boat Pits */}
      <group
        position={[14, 0.05, -4.2]}
        onClick={(e) => {
          e.stopPropagation();
          selectMonument("solar-boat-pits");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          hoverMonument("solar-boat-pits");
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          hoverMonument(null);
          document.body.style.cursor = "auto";
        }}
      >
        <mesh position={[-2.2, 0.15, 0]} castShadow>
          <boxGeometry args={[3.4, 0.32, 0.85]} />
          <meshStandardMaterial
            map={textures.turaMap}
            color={selectedMonumentId === "solar-boat-pits" ? "#F2D18E" : "#DFC9A4"}
          />
        </mesh>
        <mesh position={[2.4, 0.15, 0]} castShadow>
          <boxGeometry args={[3.2, 0.28, 0.8]} />
          <meshStandardMaterial
            map={textures.turaMap}
            color={selectedMonumentId === "solar-boat-pits" ? "#F2D18E" : "#D6BD94"}
          />
        </mesh>
        {showPlateauLabels && (
          <Html position={[0, 1.5, 0]} center distanceFactor={38}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                selectMonument("solar-boat-pits");
              }}
              className={`px-2 py-0.5 rounded border text-[10px] whitespace-nowrap uppercase font-display ${
                selectedMonumentId === "solar-boat-pits"
                  ? "bg-gold text-obsidian border-warmwhite font-bold"
                  : "bg-obsidian/80 text-desert border-gold/40"
              }`}
            >
              Solar Boat Pits
            </button>
          </Html>
        )}
      </group>

      {/* 3. Queens' Pyramids & Eastern/Western Royal Mastaba Grids */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          selectMonument("queens-pyramids-mastabas");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          hoverMonument("queens-pyramids-mastabas");
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          hoverMonument(null);
          document.body.style.cursor = "auto";
        }}
      >
        {/* 3 Queens' Pyramids East of Khufu (GI-a, GI-b, GI-c) */}
        {[-14.5, -12, -9.5].map((zPos, i) => (
          <mesh
            key={`q-khufu-${i}`}
            position={[22.5, 0.85, zPos]}
            rotation={[0, Math.PI / 4, 0]}
            castShadow
          >
            <coneGeometry args={[1.55, 1.7, 4]} />
            <meshStandardMaterial
              map={textures.limestoneMap}
              color={
                selectedMonumentId === "queens-pyramids-mastabas"
                  ? "#F2D18E"
                  : "#CEAE7D"
              }
              roughness={0.88}
            />
          </mesh>
        ))}

        {/* 3 Subsidiary Queens' Pyramids South of Menkaure (G3-a, G3-b, G3-c) */}
        {[-18.8, -16.2, -13.6].map((xPos, i) => (
          <mesh
            key={`q-menkaure-${i}`}
            position={[xPos, 0.95, 24.5]}
            rotation={[0, Math.PI / 4, 0]}
            castShadow
          >
            <coneGeometry args={[1.25, 1.4, 4]} />
            <meshStandardMaterial
              map={textures.limestoneMap}
              color="#C8A776"
              roughness={0.9}
            />
          </mesh>
        ))}

        {/* Western Mastaba Field Grid (including Hemiunu G 4000) */}
        {Array.from({ length: 18 }).map((_, idx) => {
          const row = Math.floor(idx / 6);
          const col = idx % 6;
          return (
            <mesh
              key={`west-mastaba-${idx}`}
              position={[1.5 - col * 2.1, 0.28, -15.5 + row * 2.2]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[1.55, 0.52, 1.05]} />
              <meshStandardMaterial
                map={textures.turaMap}
                color={
                  selectedMonumentId === "queens-pyramids-mastabas"
                    ? "#E8C98D"
                    : "#C7A879"
                }
                roughness={0.9}
              />
            </mesh>
          );
        })}

        {/* Eastern Mastaba Field Grid (Ankhhaf G 7510 & Royal Family) */}
        {Array.from({ length: 12 }).map((_, idx) => {
          const row = Math.floor(idx / 4);
          const col = idx % 4;
          return (
            <mesh
              key={`east-mastaba-${idx}`}
              position={[25.5 + col * 1.9, 0.25, -15 + row * 2.4]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[1.4, 0.48, 1.15]} />
              <meshStandardMaterial
                map={textures.turaMap}
                color={
                  selectedMonumentId === "queens-pyramids-mastabas"
                    ? "#E8C98D"
                    : "#C7A879"
                }
                roughness={0.9}
              />
            </mesh>
          );
        })}

        {showPlateauLabels && (
          <Html position={[23.5, 2.7, -12]} center distanceFactor={40}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                selectMonument("queens-pyramids-mastabas");
              }}
              className={`px-2 py-0.5 rounded border text-[10px] whitespace-nowrap uppercase font-display ${
                selectedMonumentId === "queens-pyramids-mastabas"
                  ? "bg-gold text-obsidian border-warmwhite font-bold"
                  : "bg-obsidian/80 text-desert border-gold/40"
              }`}
            >
              Queens&apos; Pyramids & Mastabas
            </button>
          </Html>
        )}
      </group>
    </group>
  );
}

function DesertPlateauTerrain({ lighting }: { lighting: LightingPreset }) {
  const textures = useMemo(() => getProceduralPyramidTextures(), []);

  const terrainGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(150, 150, 96, 96);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      // Natural SW-to-NE Mokattam escarpment slope + gentle outer sand dunes
      let y = 0;
      // Higher bedrock shelf around Khafre/Menkaure
      if (x < 6 && z > -4) {
        y += 0.65 * Math.exp(-((x + 8) * (x + 8) + (z - 10) * (z - 10)) / 480);
      }
      // Drop off toward ancient Nile harbor basin in the East/Southeast
      if (x > 20 && z > 8) {
        y -= Math.min(2.2, (x - 20) * 0.12);
      }
      // Outer rolling desert dunes away from pyramid bases
      const distCenter = Math.sqrt(x * x + z * z);
      if (distCenter > 30) {
        y +=
          Math.sin(x * 0.11) * Math.cos(z * 0.09) * 1.4 +
          Math.sin((x + z) * 0.06) * 0.9;
      }
      pos.setY(i, y);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <group>
      <mesh geometry={terrainGeo} receiveShadow>
        <meshStandardMaterial
          map={textures.sandMap}
          bumpMap={textures.sandBump}
          bumpScale={0.18}
          color={
            lighting === "starry-night"
              ? "#5D4F3E"
              : lighting === "high-noon"
              ? "#DFC496"
              : "#CFA974"
          }
          roughness={0.94}
        />
      </mesh>

      {/* Ancient Ro-She Khufu Harbor Canal Water Hint on Far East Edge */}
      <mesh position={[39, -1.35, 18]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[22, 48]} />
        <meshStandardMaterial
          color={lighting === "starry-night" ? "#101E2B" : "#2D4B5A"}
          roughness={0.22}
          metalness={0.65}
        />
      </mesh>
    </group>
  );
}

function DesertDustParticles({ count = 180 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = ((i * 37) % 80) - 40;
      arr[i * 3 + 1] = ((i * 19) % 18) + 0.5;
      arr[i * 3 + 2] = ((i * 53) % 80) - 40;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.015;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.16}
        color="#E6D3B2"
        transparent
        opacity={0.45}
        sizeAttenuation
      />
    </points>
  );
}

function PlateauCameraRig({
  controlsRef,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const { selectedMonumentId, cameraPresetKey, cameraResetTick } =
    useExplorerStore();

  const desiredPos = useRef(new THREE.Vector3(36, 20, 38));
  const desiredTarget = useRef(new THREE.Vector3(2, 2, 3));
  const animating = useRef(false);

  // Move camera when monument selected
  useEffect(() => {
    if (!selectedMonumentId) return;
    const m = GIZA_MONUMENTS.find((item) => item.id === selectedMonumentId);
    if (m) {
      desiredPos.current.set(...m.cameraOffset);
      desiredTarget.current.set(...m.cameraLookAt);
      animating.current = true;
    }
  }, [selectedMonumentId]);

  // Move camera when preset selected or reset triggered
  useEffect(() => {
    const preset = CAMERA_PRESETS[cameraPresetKey] || CAMERA_PRESETS.overview;
    desiredPos.current.set(...preset.pos);
    desiredTarget.current.set(...preset.target);
    animating.current = true;
  }, [cameraPresetKey, cameraResetTick]);

  useFrame((_, delta) => {
    if (!animating.current || !controlsRef.current) return;
    const step = Math.min(1, delta * 3.2);
    camera.position.lerp(desiredPos.current, step);
    controlsRef.current.target.lerp(desiredTarget.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.15 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.15
    ) {
      animating.current = false;
    }
  });

  return null;
}

export function GizaPlateauCanvas({
  isCompactPreview = false,
}: {
  isCompactPreview?: boolean;
}) {
  const { lightingPreset } = useExplorerStore();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const lightConfig = useMemo(() => {
    switch (lightingPreset) {
      case "high-noon":
        return {
          bg: "#262019",
          fog: "#332B20",
          sunPos: [18, 48, 12] as [number, number, number],
          sunColor: "#FFF5DF",
          sunIntensity: 2.3,
          ambientIntensity: 0.78,
        };
      case "starry-night":
        return {
          bg: "#0B0C11",
          fog: "#0F1119",
          sunPos: [-25, 28, -18] as [number, number, number],
          sunColor: "#9DB4FF",
          sunIntensity: 0.95,
          ambientIntensity: 0.35,
        };
      case "golden-hour":
      default:
        return {
          bg: "#16120E",
          fog: "#241C14",
          sunPos: [-42, 16, -24] as [number, number, number],
          sunColor: "#FFBA6B",
          sunIntensity: 2.4,
          ambientIntensity: 0.52,
        };
    }
  }, [lightingPreset]);

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [36, 20, 38], fov: 42, near: 0.5, far: 240 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={[lightConfig.bg]} />
      <fog attach="fog" args={[lightConfig.fog, 52, 145]} />

      <ambientLight intensity={lightConfig.ambientIntensity} color="#E6D3B2" />
      <directionalLight
        position={lightConfig.sunPos}
        intensity={lightConfig.sunIntensity}
        color={lightConfig.sunColor}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={5}
        shadow-camera-far={130}
        shadow-camera-left={-45}
        shadow-camera-right={45}
        shadow-camera-top={45}
        shadow-camera-bottom={-45}
      />
      <hemisphereLight
        args={["#F4EFE6", "#3E3020", 0.35]}
      />

      {lightingPreset === "starry-night" && (
        <Stars
          radius={95}
          depth={40}
          count={1800}
          factor={3.5}
          saturation={0.2}
          fade
        />
      )}

      {/* Three Fourth Dynasty Royal Pyramids in True SW–NE Giza Diagonal */}
      {/* Khufu: 230.3m base -> 11.5 units, 146.6m -> 7.3 units */}
      <SteppedRoyalPyramid
        monumentId="khufu-pyramid"
        position={[14, 0, -12]}
        baseWidth={11.5}
        height={7.3}
        tiers={26}
      />

      {/* Khafre: 215.2m base -> 10.75 units, 143.5m -> 7.18 units, +0.65m bedrock */}
      <SteppedRoyalPyramid
        monumentId="khafre-pyramid"
        position={[-2, 0.55, 4]}
        baseWidth={10.75}
        height={7.18}
        tiers={24}
        hasTuraCap
      />

      {/* Menkaure: 103.4m base -> 5.2 units, 65.5m -> 3.3 units */}
      <SteppedRoyalPyramid
        monumentId="menkaure-pyramid"
        position={[-16, 0.4, 19]}
        baseWidth={5.2}
        height={3.3}
        tiers={16}
        hasGraniteLower
        northGash
      />

      {/* Great Sphinx & Enclosure */}
      <GreatSphinxSculpture />

      {/* Valley Temple, Causeway, Solar Boat Pits, Queens' Pyramids & Mastabas */}
      <ArchaeologicalComplexes />

      {/* Sculpted Mokattam Plateau & Dunes */}
      <DesertPlateauTerrain lighting={lightingPreset} />

      {/* Subtle Atmospheric Dust */}
      <DesertDustParticles count={isCompactPreview ? 90 : 180} />

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.06}
        minDistance={9}
        maxDistance={82}
        maxPolarAngle={Math.PI / 2 - 0.04}
        onStart={() => {
          // Allow free user orbit override
        }}
      />

      <PlateauCameraRig controlsRef={controlsRef} />
    </Canvas>
  );
}

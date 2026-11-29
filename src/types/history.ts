import { EpistemicCategory } from "@/lib/utils";

export interface SourceReference {
  id: string;
  institution: string;
  title: string;
  authors?: string;
  year: string;
  url: string;
  notes: string;
}

export interface PlateauMonument {
  id: string;
  name: string;
  egyptianName: string;
  ruler: string;
  dynasty: string;
  dateRange: string;
  category: "Royal Pyramid" | "Colossal Sculpture" | "Ritual Complex" | "Solar Vessel Pit" | "Mastaba Cemetery" | "Subsidiary Pyramids";
  originalHeightMeters?: number;
  currentHeightMeters?: number;
  baseLengthMeters?: number;
  slopeAngle?: string;
  estimatedMassTons?: string;
  primaryMaterial: string;
  position3D: [number, number, number];
  cameraOffset: [number, number, number];
  cameraLookAt: [number, number, number];
  summary: string;
  architecturalDetails: string[];
  historicalSignificance: string;
  epistemicStatus: EpistemicCategory;
  exploreHref: string;
  image?: string;
  sources: string[];
}

export interface InteriorChamber {
  id: string;
  name: string;
  arabicOrHistoricalName?: string;
  elevationMeters: number; // relative to pyramid base (0m)
  dimensions: string;
  primaryStone: string;
  position3D: [number, number, number];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  architecturalRole: string;
  description: string;
  engineeringHighlights: string[];
  epistemicNote: {
    status: EpistemicCategory;
    explanation: string;
  };
  sources: string[];
}

export interface ConstructionStage {
  stageNumber: number;
  id: string;
  title: string;
  subtitle: string;
  egyptianTerm: string;
  establishedEvidence: string;
  debatedHypotheses: string;
  keyMetrics: { label: string; value: string }[];
  archaeologicalProof: string;
  diagramType: "orientation" | "quarry" | "transport" | "workforce" | "ramps" | "casing";
  image?: string;
  sources: string[];
}

export interface TimelineEra {
  id: string;
  period: string;
  dateRange: string;
  sortYear: number; // negative for BCE
  eraGroup: "Predynastic & Early Dynastic" | "Old Kingdom" | "Middle & New Kingdom" | "Classical & Medieval" | "Modern Archaeology";
  title: string;
  rulerOrFigure: string;
  monuments: string[];
  summary: string;
  historicalExplanation: string;
  epistemicStatus: EpistemicCategory;
  image: string;
  imageAlt: string;
  sources: string[];
}

export interface PharaohProfile {
  id: string;
  name: string;
  horusName: string;
  greekName: string;
  dynasty: string;
  reignDates: string;
  majorMonuments: string[];
  royalTitle: string;
  biography: string;
  architecturalLegacy: string;
  historiographyNote: string;
  epistemicStatus: EpistemicCategory;
  image: string;
  imageAlt: string;
  cartoucheGlyphs: string[];
  sources: string[];
}

export interface MysteryTopic {
  id: string;
  title: string;
  yearOrEra: string;
  epistemicStatus: EpistemicCategory;
  verdictSummary: string;
  scientificAnalysis: string;
  evidencePoints: string[];
  image: string;
  imageAlt: string;
  sources: string[];
}

export interface HieroglyphSign {
  id: string;
  glyph: string;
  gardinerCode: string;
  transliteration: string;
  phoneticValue: string;
  meaning: string;
  symbolDescription: string;
  category: "Uniliteral Phonogram" | "Royal & Sacred Ideogram" | "Architectural Term";
}

export interface EgyptSite {
  id: string;
  name: string;
  ancientName: string;
  region: "Lower Egypt / Memphite Necropolis" | "Eastern Desert & Red Sea" | "Middle & Upper Egypt" | "First Cataract";
  coordinatesLabel: string;
  mapX: number; // 0-100 percentage on Nile SVG map
  mapY: number; // 0-100 percentage on Nile SVG map
  roleInPyramidAge: string;
  description: string;
  distanceFromGizaKm: number;
  keyFinds: string[];
}

export interface ArtifactItem {
  id: string;
  name: string;
  date: string;
  provenance: string;
  currentMuseum: string;
  material: string;
  dimensions: string;
  description: string;
  significance: string;
  image: string;
  imageAlt: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceCitation: string;
}

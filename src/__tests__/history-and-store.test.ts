import { describe, it, expect, beforeEach } from "vitest";
import { GIZA_MONUMENTS } from "@/data/giza-monuments";
import { GREAT_PYRAMID_CHAMBERS } from "@/data/pyramid-interior";
import { CONSTRUCTION_STAGES } from "@/data/construction-stages";
import { HISTORICAL_TIMELINE } from "@/data/timeline";
import { PHARAOH_PROFILES } from "@/data/pharaohs";
import {
  EDUCATIONAL_QUIZ,
  HIEROGLYPH_SIGNS,
  MYSTERIES_AND_DISCOVERIES,
} from "@/data/educational-features";
import { ACADEMIC_SOURCES } from "@/data/sources";
import { useExplorerStore } from "@/store/useExplorerStore";

describe("Historical Data Integrity & Archaeological Accuracy", () => {
  it("contains all major Giza plateau monuments with accurate Petrie/Digital Giza metrics", () => {
    expect(GIZA_MONUMENTS.length).toBeGreaterThanOrEqual(6);
    const khufu = GIZA_MONUMENTS.find((m) => m.id === "khufu-pyramid");
    const khafre = GIZA_MONUMENTS.find((m) => m.id === "khafre-pyramid");
    const menkaure = GIZA_MONUMENTS.find((m) => m.id === "menkaure-pyramid");
    const sphinx = GIZA_MONUMENTS.find((m) => m.id === "great-sphinx");

    expect(khufu?.originalHeightMeters).toBe(146.6);
    expect(khufu?.baseLengthMeters).toBe(230.33);
    expect(khafre?.originalHeightMeters).toBe(143.5);
    expect(menkaure?.originalHeightMeters).toBe(65.5);
    expect(sphinx?.baseLengthMeters).toBe(73.0);
  });

  it("models only documented architectural spaces inside the Great Pyramid", () => {
    const chamberIds = GREAT_PYRAMID_CHAMBERS.map((c) => c.id);
    expect(chamberIds).toEqual([
      "subterranean-chamber",
      "descending-passage",
      "ascending-passage",
      "queens-chamber",
      "grand-gallery",
      "kings-chamber",
    ]);

    GREAT_PYRAMID_CHAMBERS.forEach((chamber) => {
      expect(chamber.sources.length).toBeGreaterThan(0);
      chamber.sources.forEach((sourceId) => {
        expect(ACADEMIC_SOURCES.some((s) => s.id === sourceId)).toBe(true);
      });
    });
  });

  it("includes all six documented pyramid construction stages", () => {
    expect(CONSTRUCTION_STAGES).toHaveLength(6);
    expect(CONSTRUCTION_STAGES.map((s) => s.stageNumber)).toEqual([
      1, 2, 3, 4, 5, 6,
    ]);
  });

  it("orders historical timeline chronologically from Early Dynastic to Modern Science", () => {
    expect(HISTORICAL_TIMELINE.length).toBeGreaterThanOrEqual(8);
    for (let i = 1; i < HISTORICAL_TIMELINE.length; i++) {
      expect(HISTORICAL_TIMELINE[i].sortYear).toBeGreaterThanOrEqual(
        HISTORICAL_TIMELINE[i - 1].sortYear
      );
    }
  });

  it("provides valid quiz questions, hieroglyphs, pharaoh profiles, and epistemic classifications", () => {
    expect(PHARAOH_PROFILES.length).toBeGreaterThanOrEqual(5);
    expect(HIEROGLYPH_SIGNS.length).toBeGreaterThanOrEqual(10);
    expect(MYSTERIES_AND_DISCOVERIES.length).toBeGreaterThanOrEqual(5);

    EDUCATIONAL_QUIZ.forEach((q) => {
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.sourceCitation.length).toBeGreaterThan(5);
    });
  });
});

describe("Zustand 3D Explorer Store", () => {
  beforeEach(() => {
    useExplorerStore.getState().triggerCameraReset();
    useExplorerStore.getState().triggerCutawayReset();
  });

  it("updates selected monument and lighting preset cleanly", () => {
    useExplorerStore.getState().selectMonument("great-sphinx");
    expect(useExplorerStore.getState().selectedMonumentId).toBe("great-sphinx");

    useExplorerStore.getState().setLightingPreset("starry-night");
    expect(useExplorerStore.getState().lightingPreset).toBe("starry-night");
  });

  it("switches interior chambers and toggles architectural layers", () => {
    useExplorerStore.getState().selectChamber("kings-chamber");
    expect(useExplorerStore.getState().selectedChamberId).toBe("kings-chamber");

    const initialVoids = useExplorerStore.getState().showScanPyramidsVoids;
    useExplorerStore.getState().toggleScanPyramidsVoids();
    expect(useExplorerStore.getState().showScanPyramidsVoids).toBe(!initialVoids);
  });
});

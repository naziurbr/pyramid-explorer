import { create } from "zustand";

export type LightingPreset = "golden-hour" | "high-noon" | "starry-night";

interface ExplorerState {
  // Giza 3D Plateau State
  selectedMonumentId: string | null;
  hoveredMonumentId: string | null;
  lightingPreset: LightingPreset;
  showPlateauLabels: boolean;
  cameraPresetKey: string;
  cameraResetTick: number;

  // Inside Great Pyramid Cutaway State
  selectedChamberId: string;
  cutawayOpacity: number;
  showMasonryShell: boolean;
  showBedrockStrata: boolean;
  showStarShafts: boolean;
  showScanPyramidsVoids: boolean;
  cutawayResetTick: number;

  // Actions
  selectMonument: (id: string | null) => void;
  hoverMonument: (id: string | null) => void;
  setLightingPreset: (preset: LightingPreset) => void;
  togglePlateauLabels: () => void;
  setCameraPresetKey: (key: string) => void;
  triggerCameraReset: () => void;

  selectChamber: (id: string) => void;
  setCutawayOpacity: (opacity: number) => void;
  toggleMasonryShell: () => void;
  toggleBedrockStrata: () => void;
  toggleStarShafts: () => void;
  toggleScanPyramidsVoids: () => void;
  triggerCutawayReset: () => void;
}

export const useExplorerStore = create<ExplorerState>((set) => ({
  selectedMonumentId: "khufu-pyramid",
  hoveredMonumentId: null,
  lightingPreset: "golden-hour",
  showPlateauLabels: true,
  cameraPresetKey: "overview",
  cameraResetTick: 0,

  selectedChamberId: "grand-gallery",
  cutawayOpacity: 0.28,
  showMasonryShell: true,
  showBedrockStrata: true,
  showStarShafts: true,
  showScanPyramidsVoids: true,
  cutawayResetTick: 0,

  selectMonument: (id) => set({ selectedMonumentId: id }),
  hoverMonument: (id) => set({ hoveredMonumentId: id }),
  setLightingPreset: (preset) => set({ lightingPreset: preset }),
  togglePlateauLabels: () =>
    set((state) => ({ showPlateauLabels: !state.showPlateauLabels })),
  setCameraPresetKey: (key) => set({ cameraPresetKey: key }),
  triggerCameraReset: () =>
    set((state) => ({
      cameraPresetKey: "overview",
      selectedMonumentId: null,
      cameraResetTick: state.cameraResetTick + 1,
    })),

  selectChamber: (id) => set({ selectedChamberId: id }),
  setCutawayOpacity: (opacity) => set({ cutawayOpacity: opacity }),
  toggleMasonryShell: () =>
    set((state) => ({ showMasonryShell: !state.showMasonryShell })),
  toggleBedrockStrata: () =>
    set((state) => ({ showBedrockStrata: !state.showBedrockStrata })),
  toggleStarShafts: () =>
    set((state) => ({ showStarShafts: !state.showStarShafts })),
  toggleScanPyramidsVoids: () =>
    set((state) => ({ showScanPyramidsVoids: !state.showScanPyramidsVoids })),
  triggerCutawayReset: () =>
    set((state) => ({
      selectedChamberId: "grand-gallery",
      cutawayOpacity: 0.28,
      showMasonryShell: true,
      showBedrockStrata: true,
      showStarShafts: true,
      showScanPyramidsVoids: true,
      cutawayResetTick: state.cutawayResetTick + 1,
    })),
}));

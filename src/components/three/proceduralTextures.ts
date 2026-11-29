import * as THREE from "three";

export interface MasonryTextures {
  limestoneMap: THREE.CanvasTexture;
  limestoneBump: THREE.CanvasTexture;
  turaMap: THREE.CanvasTexture;
  graniteMap: THREE.CanvasTexture;
  sandMap: THREE.CanvasTexture;
  sandBump: THREE.CanvasTexture;
}

let cachedTextures: MasonryTextures | null = null;

export function getProceduralPyramidTextures(): MasonryTextures {
  if (cachedTextures) return cachedTextures;

  // 1. Weathered Mokattam Nummulitic Limestone Courses
  const limeCanvas = document.createElement("canvas");
  limeCanvas.width = 512;
  limeCanvas.height = 512;
  const lCtx = limeCanvas.getContext("2d")!;

  lCtx.fillStyle = "#C9A875";
  lCtx.fillRect(0, 0, 512, 512);

  const courseRows = 32;
  const rowH = 512 / courseRows;
  for (let r = 0; r < courseRows; r++) {
    const y = r * rowH;
    // Slight course tone variation
    const toneShift = ((r * 19) % 24) - 12;
    lCtx.fillStyle = `rgb(${201 + toneShift}, ${168 + toneShift}, ${117 + Math.floor(toneShift * 0.8)})`;
    lCtx.fillRect(0, y, 512, rowH - 1.5);

    // Horizontal mortar shadow joint
    lCtx.fillStyle = "rgba(42, 31, 19, 0.55)";
    lCtx.fillRect(0, y + rowH - 1.5, 512, 1.5);

    // Vertical block joints
    const blocksInRow = 12;
    const offset = (r % 2) * (512 / blocksInRow / 2);
    for (let b = 0; b < blocksInRow; b++) {
      const x = (offset + b * (512 / blocksInRow)) % 512;
      lCtx.fillStyle = "rgba(48, 35, 20, 0.42)";
      lCtx.fillRect(x, y, 1.2, rowH);
    }
  }

  // Subtle desert salt/sand grain
  for (let i = 0; i < 4500; i++) {
    const gx = (i * 73) % 512;
    const gy = (i * 137) % 512;
    lCtx.fillStyle = i % 2 === 0 ? "rgba(255,244,222,0.08)" : "rgba(45,33,18,0.09)";
    lCtx.fillRect(gx, gy, 2, 2);
  }

  const limestoneMap = new THREE.CanvasTexture(limeCanvas);
  limestoneMap.wrapS = THREE.RepeatWrapping;
  limestoneMap.wrapT = THREE.RepeatWrapping;
  limestoneMap.repeat.set(3, 3);

  // Bump map from limestone
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bCtx = bumpCanvas.getContext("2d")!;
  bCtx.fillStyle = "#909090";
  bCtx.fillRect(0, 0, 512, 512);
  for (let r = 0; r < courseRows; r++) {
    const y = r * rowH;
    bCtx.fillStyle = "#303030";
    bCtx.fillRect(0, y + rowH - 2, 512, 2);
  }
  const limestoneBump = new THREE.CanvasTexture(bumpCanvas);
  limestoneBump.wrapS = THREE.RepeatWrapping;
  limestoneBump.wrapT = THREE.RepeatWrapping;
  limestoneBump.repeat.set(3, 3);

  // 2. Smooth Polished Tura White Limestone (Khafre Cap & Casing)
  const turaCanvas = document.createElement("canvas");
  turaCanvas.width = 256;
  turaCanvas.height = 256;
  const tCtx = turaCanvas.getContext("2d")!;
  tCtx.fillStyle = "#EAE0CC";
  tCtx.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 16; r++) {
    tCtx.fillStyle = "rgba(120, 102, 74, 0.18)";
    tCtx.fillRect(0, r * 16, 256, 1);
  }
  const turaMap = new THREE.CanvasTexture(turaCanvas);
  turaMap.wrapS = THREE.RepeatWrapping;
  turaMap.wrapT = THREE.RepeatWrapping;

  // 3. Aswan Pink/Red Granite (Menkaure Lower Courses, Valley Temple, King's Chamber)
  const granCanvas = document.createElement("canvas");
  granCanvas.width = 256;
  granCanvas.height = 256;
  const gCtx = granCanvas.getContext("2d")!;
  gCtx.fillStyle = "#7D4E40";
  gCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3200; i++) {
    const x = (i * 53) % 256;
    const y = (i * 97) % 256;
    gCtx.fillStyle =
      i % 3 === 0
        ? "rgba(218, 158, 138, 0.35)"
        : i % 3 === 1
        ? "rgba(32, 24, 22, 0.45)"
        : "rgba(235, 225, 215, 0.22)";
    gCtx.fillRect(x, y, 2, 2);
  }
  const graniteMap = new THREE.CanvasTexture(granCanvas);
  graniteMap.wrapS = THREE.RepeatWrapping;
  graniteMap.wrapT = THREE.RepeatWrapping;
  graniteMap.repeat.set(2, 2);

  // 4. Wind-rippled Desert Sand Dunes
  const sandCanvas = document.createElement("canvas");
  sandCanvas.width = 512;
  sandCanvas.height = 512;
  const sCtx = sandCanvas.getContext("2d")!;
  sCtx.fillStyle = "#C8A673";
  sCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y++) {
    const wave = Math.sin(y * 0.18) * 10 + Math.cos(y * 0.05) * 6;
    sCtx.fillStyle = `rgba(${210 + Math.floor(wave)}, ${175 + Math.floor(wave * 0.8)}, ${122 + Math.floor(wave * 0.6)}, 0.35)`;
    sCtx.fillRect(0, y, 512, 1);
  }
  const sandMap = new THREE.CanvasTexture(sandCanvas);
  sandMap.wrapS = THREE.RepeatWrapping;
  sandMap.wrapT = THREE.RepeatWrapping;
  sandMap.repeat.set(14, 14);

  const sandBumpCanvas = document.createElement("canvas");
  sandBumpCanvas.width = 256;
  sandBumpCanvas.height = 256;
  const sbCtx = sandBumpCanvas.getContext("2d")!;
  for (let y = 0; y < 256; y++) {
    const v = 128 + Math.floor(Math.sin(y * 0.35) * 45);
    sbCtx.fillStyle = `rgb(${v},${v},${v})`;
    sbCtx.fillRect(0, y, 256, 1);
  }
  const sandBump = new THREE.CanvasTexture(sandBumpCanvas);
  sandBump.wrapS = THREE.RepeatWrapping;
  sandBump.wrapT = THREE.RepeatWrapping;
  sandBump.repeat.set(18, 18);

  cachedTextures = {
    limestoneMap,
    limestoneBump,
    turaMap,
    graniteMap,
    sandMap,
    sandBump,
  };
  return cachedTextures;
}

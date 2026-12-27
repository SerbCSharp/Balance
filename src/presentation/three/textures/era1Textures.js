import {
  pseudoRand,
  createCanvasPair,
  finalizeTextures,
} from "./textureUtils.js";

function buildStoneTexture() {
  const pair = createCanvasPair(128);
  const { size, cCtx, bCtx } = pair;

  cCtx.fillStyle = "#7a756d";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#2c2c2c";
  bCtx.fillRect(0, 0, size, size);

  const rows = 6;
  const rowH = size / rows;
  let seed = 11;

  for (let r = 0; r < rows; r++) {
    const cols = 4 + (r % 2);
    const colW = size / cols;
    const offsetX = (r % 2) * (colW * 0.45);

    for (let c = -1; c <= cols; c++) {
      seed += 7;
      const x = c * colW + offsetX + (pseudoRand(seed) - 0.5) * 3.5;
      const y = r * rowH + 1.5;
      const w = colW - 3.6;
      const h = rowH - 3.2;

      const shade = Math.floor(182 + pseudoRand(seed + 1) * 44);
      const warm = Math.floor((pseudoRand(seed + 2) - 0.45) * 16);
      cCtx.fillStyle = `rgb(${shade + warm}, ${shade + Math.floor(warm * 0.6)}, ${shade - 4})`;
      cCtx.beginPath();
      cCtx.roundRect(x, y, w, h, 3.5);
      cCtx.fill();

      const bumpVal = Math.floor(165 + pseudoRand(seed + 3) * 75);
      bCtx.fillStyle = `rgb(${bumpVal}, ${bumpVal}, ${bumpVal})`;
      bCtx.beginPath();
      bCtx.roundRect(x, y, w, h, 3.5);
      bCtx.fill();
    }
  }

  return finalizeTextures(pair, 2, 2);
}

function buildPlasterTexture() {
  const pair = createCanvasPair(128);
  const { size, cCtx, bCtx } = pair;

  cCtx.fillStyle = "#ded5c3";
  cCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 420; i++) {
    const x = pseudoRand(i * 3 + 1) * size;
    const y = pseudoRand(i * 3 + 2) * size;
    const r = 1.2 + pseudoRand(i * 3 + 3) * 5;
    const isDark = pseudoRand(i * 5) > 0.48;

    cCtx.fillStyle = isDark
      ? "rgba(105, 88, 66, 0.09)"
      : "rgba(255, 250, 240, 0.11)";
    cCtx.beginPath();
    cCtx.arc(x, y, r, 0, Math.PI * 2);
    cCtx.fill();

    const b = isDark ? 105 : 155;
    bCtx.fillStyle = `rgba(${b}, ${b}, ${b}, 0.25)`;
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();
  }

  for (let s = 0; s < 140; s++) {
    const sx = pseudoRand(s * 11 + 2) * size;
    const sy = pseudoRand(s * 11 + 5) * size;
    const ang = pseudoRand(s * 11 + 8) * Math.PI;
    const len = 3 + pseudoRand(s * 11 + 9) * 4;
    cCtx.strokeStyle = "rgba(166, 138, 86, 0.35)";
    cCtx.lineWidth = 0.9;
    cCtx.beginPath();
    cCtx.moveTo(sx, sy);
    cCtx.lineTo(sx + Math.cos(ang) * len, sy + Math.sin(ang) * len);
    cCtx.stroke();
  }

  const grad = cCtx.createLinearGradient(0, size * 0.72, 0, size);
  grad.addColorStop(0, "rgba(74, 60, 44, 0)");
  grad.addColorStop(1, "rgba(74, 60, 44, 0.28)");
  cCtx.fillStyle = grad;
  cCtx.fillRect(0, size * 0.72, size, size * 0.28);

  return finalizeTextures(pair, 1, 1);
}

function buildWoodTexture() {
  const pair = createCanvasPair(128);
  const { size, cCtx, bCtx } = pair;

  cCtx.fillStyle = "#b8a996";
  cCtx.fillRect(0, 0, size, size);

  const planks = 6;
  const plankH = size / planks;

  for (let p = 0; p < planks; p++) {
    const y0 = p * plankH;
    const tone = Math.floor((pseudoRand(p * 19 + 5) - 0.5) * 26);
    cCtx.fillStyle = `rgb(${182 + tone}, ${168 + tone}, ${150 + tone})`;
    cCtx.fillRect(0, y0, size, plankH - 1.5);

    cCtx.fillStyle = "#4a3f35";
    cCtx.fillRect(0, y0 + plankH - 1.5, size, 1.5);
    bCtx.fillStyle = "#252525";
    bCtx.fillRect(0, y0 + plankH - 1.5, size, 1.5);

    for (let f = 0; f < 9; f++) {
      const fy = y0 + 2 + pseudoRand(p * 31 + f * 7) * (plankH - 4);
      cCtx.strokeStyle = "rgba(65, 55, 45, 0.22)";
      cCtx.lineWidth = 1;
      cCtx.beginPath();
      cCtx.moveTo(0, fy);
      cCtx.lineTo(size, fy + (pseudoRand(f * 13) - 0.5) * 2);
      cCtx.stroke();

      bCtx.strokeStyle = "rgba(180, 180, 180, 0.25)";
      bCtx.beginPath();
      bCtx.moveTo(0, fy);
      bCtx.lineTo(size, fy);
      bCtx.stroke();
    }
  }

  return finalizeTextures(pair, 2, 2);
}

function buildThatchTexture() {
  const pair = createCanvasPair(128);
  const { size, cCtx, bCtx } = pair;

  cCtx.fillStyle = "#d6ceb8";
  cCtx.fillRect(0, 0, size, size);

  const tiers = 5;
  const tierH = size / tiers;
  for (let t = 0; t < tiers; t++) {
    const yBase = t * tierH;
    const grad = cCtx.createLinearGradient(0, yBase, 0, yBase + tierH);
    grad.addColorStop(0, "rgba(250, 245, 232, 0.25)");
    grad.addColorStop(0.76, "rgba(195, 186, 165, 0.05)");
    grad.addColorStop(1, "rgba(68, 60, 46, 0.42)");
    cCtx.fillStyle = grad;
    cCtx.fillRect(0, yBase, size, tierH);

    bCtx.fillStyle = "#424242";
    bCtx.fillRect(0, yBase + tierH - 2.2, size, 2.2);
  }

  for (let m = 0; m < 18; m++) {
    const mx = pseudoRand(m * 23 + 3) * size;
    const my = pseudoRand(m * 23 + 7) * size;
    const mr = 4 + pseudoRand(m * 23 + 11) * 8;
    cCtx.fillStyle = "rgba(92, 114, 68, 0.14)";
    cCtx.beginPath();
    cCtx.arc(mx, my, mr, 0, Math.PI * 2);
    cCtx.fill();
  }

  for (let i = 0; i < 420; i++) {
    const x = pseudoRand(i * 7 + 1) * size;
    const y = pseudoRand(i * 7 + 2) * size;
    const len = 8 + pseudoRand(i * 7 + 3) * 14;
    const tilt = (pseudoRand(i * 7 + 4) - 0.5) * 2.2;
    const bright = pseudoRand(i * 11) > 0.46;

    cCtx.strokeStyle = bright
      ? "rgba(248, 244, 230, 0.42)"
      : "rgba(82, 74, 58, 0.36)";
    cCtx.lineWidth = 1.1;
    cCtx.beginPath();
    cCtx.moveTo(x, y);
    cCtx.lineTo(x + tilt, y + len);
    cCtx.stroke();

    bCtx.strokeStyle = bright
      ? "rgba(225, 225, 225, 0.45)"
      : "rgba(90, 90, 90, 0.45)";
    bCtx.beginPath();
    bCtx.moveTo(x, y);
    bCtx.lineTo(x + tilt, y + len);
    bCtx.stroke();
  }

  return finalizeTextures(pair, 2, 2);
}

function buildSoilTexture() {
  const pair = createCanvasPair(128);
  const { size, cCtx, bCtx } = pair;

  cCtx.fillStyle = "#d4d4ce";
  cCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 480; i++) {
    const x = pseudoRand(i * 5 + 1) * size;
    const y = pseudoRand(i * 5 + 2) * size;
    const r = 1 + pseudoRand(i * 5 + 3) * 2.8;
    const tone = pseudoRand(i * 9);

    cCtx.fillStyle =
      tone > 0.62
        ? "rgba(255, 255, 255, 0.15)"
        : tone > 0.3
          ? "rgba(88, 86, 80, 0.18)"
          : "rgba(148, 146, 140, 0.14)";
    cCtx.beginPath();
    cCtx.arc(x, y, r, 0, Math.PI * 2);
    cCtx.fill();

    const b = Math.floor(95 + tone * 105);
    bCtx.fillStyle = `rgb(${b}, ${b}, ${b})`;
    bCtx.fillRect(x, y, r, r);
  }

  return finalizeTextures(pair, 2, 2);
}

function buildFabricTexture() {
  const pair = createCanvasPair(128);
  const { size, cCtx, bCtx } = pair;

  cCtx.fillStyle = "#e6dfd3";
  cCtx.fillRect(0, 0, size, size);

  const step = 4;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const checker = ((x / step + y / step) & 1) === 0;
      const shade = checker ? 236 : 214;
      cCtx.fillStyle = `rgb(${shade}, ${shade - 4}, ${shade - 10})`;
      cCtx.fillRect(x, y, step, step);

      const b = checker ? 148 : 112;
      bCtx.fillStyle = `rgb(${b}, ${b}, ${b})`;
      bCtx.fillRect(x, y, step, step);
    }
  }

  return finalizeTextures(pair, 3, 3);
}

export const ERA1_TEXTURE_GENERATORS = {
  stone: buildStoneTexture,
  plaster: buildPlasterTexture,
  wood: buildWoodTexture,
  thatch: buildThatchTexture,
  soil: buildSoilTexture,
  fabric: buildFabricTexture,
};

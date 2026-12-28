import {
  pseudoRand,
  createCanvasPair,
  finalizeTextures,
} from "./textureUtils.js";

function traceStonePolygon(ctx, pts, scale = 1) {
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const px = pts[i].x * scale;
    const py = pts[i].y * scale;
    if (i === 0) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.closePath();
}

function drawBeveledStone(
  cCtx,
  bCtx,
  cx,
  cy,
  rx,
  ry,
  rot,
  seed,
  rCol,
  gCol,
  bCol,
  bumpVal,
) {
  const sides = 6;
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const angle =
      (i / sides) * Math.PI * 2 + (pseudoRand(seed + i * 11) - 0.5) * 0.25;
    const jitter = 0.78 + pseudoRand(seed + i * 17) * 0.3;
    pts.push({
      x: Math.cos(angle) * rx * jitter,
      y: Math.sin(angle) * ry * jitter,
    });
  }

  cCtx.save();
  cCtx.translate(cx, cy);
  cCtx.rotate(rot);

  traceStonePolygon(cCtx, pts, 1.0);
  cCtx.fillStyle =
    "rgb(" +
    Math.max(0, rCol - 42) +
    "," +
    Math.max(0, gCol - 42) +
    "," +
    Math.max(0, bCol - 42) +
    ")";
  cCtx.fill();
  cCtx.strokeStyle = "rgba(45, 42, 36, 0.9)";
  cCtx.lineWidth = 2.0;
  cCtx.lineJoin = "miter";
  cCtx.stroke();

  cCtx.save();
  cCtx.translate(-1.5, -1.8);
  traceStonePolygon(cCtx, pts, 0.92);
  cCtx.fillStyle =
    "rgb(" +
    Math.min(255, rCol + 34) +
    "," +
    Math.min(255, gCol + 34) +
    "," +
    Math.min(255, bCol + 34) +
    ")";
  cCtx.fill();
  cCtx.restore();

  const faceGrad = cCtx.createLinearGradient(
    -rx * 0.5,
    -ry * 0.6,
    rx * 0.5,
    ry * 0.6,
  );
  faceGrad.addColorStop(
    0,
    "rgb(" +
      Math.min(255, rCol + 18) +
      "," +
      Math.min(255, gCol + 18) +
      "," +
      Math.min(255, bCol + 18) +
      ")",
  );
  faceGrad.addColorStop(0.55, "rgb(" + rCol + "," + gCol + "," + bCol + ")");
  faceGrad.addColorStop(
    1,
    "rgb(" +
      Math.max(0, rCol - 22) +
      "," +
      Math.max(0, gCol - 22) +
      "," +
      Math.max(0, bCol - 22) +
      ")",
  );
  traceStonePolygon(cCtx, pts, 0.78);
  cCtx.fillStyle = faceGrad;
  cCtx.fill();
  cCtx.restore();

  bCtx.save();
  bCtx.translate(cx, cy);
  bCtx.rotate(rot);

  traceStonePolygon(bCtx, pts, 1.0);
  bCtx.fillStyle = "rgb(70, 70, 70)";
  bCtx.fill();
  bCtx.strokeStyle = "rgb(15, 15, 15)";
  bCtx.lineWidth = 2.2;
  bCtx.lineJoin = "miter";
  bCtx.stroke();

  traceStonePolygon(bCtx, pts, 0.84);
  bCtx.fillStyle = "rgb(" + bumpVal + "," + bumpVal + "," + bumpVal + ")";
  bCtx.fill();

  const peak = Math.min(255, bumpVal + 48);
  traceStonePolygon(bCtx, pts, 0.62);
  bCtx.fillStyle = "rgb(" + peak + "," + peak + "," + peak + ")";
  bCtx.fill();
  bCtx.restore();
}

function buildStoneTexture() {
  const pair = createCanvasPair(128);
  const { size, cCtx, bCtx } = pair;

  cCtx.fillStyle = "#6e685f";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#121212";
  bCtx.fillRect(0, 0, size, size);

  const rows = 4;
  const cols = 4;
  const cellW = size / cols;
  const cellH = size / rows;
  let seed = 42;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      seed += 29;
      const staggerX = (r % 2) * (cellW * 0.48);
      const jitterX = (pseudoRand(seed + 1) - 0.5) * (cellW * 0.16);
      const jitterY = (pseudoRand(seed + 2) - 0.5) * (cellH * 0.14);

      const baseX = (c * cellW + staggerX + jitterX + size) % size;
      const baseY = (r * cellH + cellH * 0.5 + jitterY + size) % size;

      const rx = cellW * (0.55 + pseudoRand(seed + 3) * 0.08);
      const ry = cellH * (0.5 + pseudoRand(seed + 4) * 0.08);
      const rot = (pseudoRand(seed + 5) - 0.5) * 0.35;

      const shade = Math.floor(188 + pseudoRand(seed + 6) * 42);
      const warm = Math.floor((pseudoRand(seed + 7) - 0.45) * 18);
      const rCol = shade + warm;
      const gCol = shade + Math.floor(warm * 0.6);
      const bCol = shade - 5;

      const bumpVal = Math.floor(175 + pseudoRand(seed + 8) * 35);

      for (const ox of [-size, 0, size]) {
        for (const oy of [-size, 0, size]) {
          const drawX = baseX + ox;
          const drawY = baseY + oy;
          if (
            drawX + rx < 0 ||
            drawX - rx > size ||
            drawY + ry < 0 ||
            drawY - ry > size
          ) {
            continue;
          }

          drawBeveledStone(
            cCtx,
            bCtx,
            drawX,
            drawY,
            rx,
            ry,
            rot,
            seed,
            rCol,
            gCol,
            bCol,
            bumpVal,
          );
        }
      }
    }
  }

  return finalizeTextures(pair, 1, 1);
}

function buildCurbTexture() {
  const pair = createCanvasPair(128);
  const { size, cCtx, bCtx } = pair;

  // Светлый матовый тёсаный поребрик с поперечными стыками блоков
  cCtx.fillStyle = "#b8b3aa";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#909090";
  bCtx.fillRect(0, 0, size, size);

  const blocks = 4;
  const blockW = size / blocks;

  for (let i = 0; i < blocks; i++) {
    const x0 = i * blockW;
    const tone = Math.floor((pseudoRand(i * 31 + 7) - 0.5) * 18);
    const r = 194 + tone;
    const g = 190 + tone;
    const b = 182 + tone;

    cCtx.fillStyle = "rgb(" + r + "," + g + "," + b + ")";
    cCtx.fillRect(x0 + 1.5, 0, blockW - 3, size);

    // Мягкий шов между поребриковыми камнями
    cCtx.fillStyle = "rgba(85, 80, 72, 0.55)";
    cCtx.fillRect(x0, 0, 1.5, size);
    cCtx.fillRect(x0 + blockW - 1.5, 0, 1.5, size);

    const bVal = 175 + tone;
    bCtx.fillStyle = "rgb(" + bVal + "," + bVal + "," + bVal + ")";
    bCtx.fillRect(x0 + 1.5, 0, blockW - 3, size);

    bCtx.fillStyle = "#484848";
    bCtx.fillRect(x0, 0, 1.5, size);
    bCtx.fillRect(x0 + blockW - 1.5, 0, 1.5, size);
  }

  // Лёгкая зернистость камня без резких перепадов
  for (let n = 0; n < 320; n++) {
    const nx = pseudoRand(n * 13 + 1) * size;
    const ny = pseudoRand(n * 13 + 2) * size;
    const light = pseudoRand(n * 13 + 3) > 0.5;
    cCtx.fillStyle = light
      ? "rgba(255, 255, 255, 0.08)"
      : "rgba(60, 56, 50, 0.09)";
    cCtx.fillRect(nx, ny, 1.5, 1.5);
  }

  return finalizeTextures(pair, 1, 1);
}

function buildCobblestoneTexture() {
  const pair = createCanvasPair(128);
  const { size, cCtx, bCtx } = pair;

  cCtx.fillStyle = "#6b655c";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#222222";
  bCtx.fillRect(0, 0, size, size);

  const rows = 6;
  const cols = 5;
  const cellW = size / cols;
  const cellH = size / rows;
  let seed = 97;

  for (let r = 0; r < rows; r++) {
    const stagger = (r % 2) * (cellW * 0.5);
    for (let c = 0; c < cols; c++) {
      seed += 19;
      const jx = (pseudoRand(seed + 1) - 0.5) * 2.4;
      const jy = (pseudoRand(seed + 2) - 0.5) * 1.8;

      const baseX = (c * cellW + stagger + jx + size) % size;
      const baseY = (r * cellH + cellH * 0.5 + jy + size) % size;

      const w = cellW * (0.84 + pseudoRand(seed + 3) * 0.1);
      const h = cellH * (0.8 + pseudoRand(seed + 4) * 0.1);

      const shade = Math.floor(194 + pseudoRand(seed + 5) * 38);
      const warm = Math.floor((pseudoRand(seed + 6) - 0.45) * 16);
      const rCol = shade + warm;
      const gCol = shade + Math.floor(warm * 0.65);
      const bCol = shade - 4;
      const bumpVal = Math.floor(185 + pseudoRand(seed + 7) * 55);

      for (const ox of [-size, 0, size]) {
        for (const oy of [-size, 0, size]) {
          const dx = baseX + ox;
          const dy = baseY + oy;
          if (
            dx + w * 0.6 < 0 ||
            dx - w * 0.6 > size ||
            dy + h * 0.6 < 0 ||
            dy - h * 0.6 > size
          ) {
            continue;
          }

          const grad = cCtx.createLinearGradient(
            dx,
            dy - h * 0.5,
            dx,
            dy + h * 0.5,
          );
          grad.addColorStop(
            0,
            "rgb(" +
              Math.min(255, rCol + 22) +
              "," +
              Math.min(255, gCol + 22) +
              "," +
              Math.min(255, bCol + 22) +
              ")",
          );
          grad.addColorStop(
            0.55,
            "rgb(" + rCol + "," + gCol + "," + bCol + ")",
          );
          grad.addColorStop(
            1,
            "rgb(" +
              Math.max(0, rCol - 32) +
              "," +
              Math.max(0, gCol - 32) +
              "," +
              Math.max(0, bCol - 32) +
              ")",
          );

          cCtx.fillStyle = grad;
          cCtx.beginPath();
          cCtx.roundRect(dx - w * 0.5, dy - h * 0.5, w, h, 3.5);
          cCtx.fill();

          const bGrad = bCtx.createRadialGradient(
            dx,
            dy,
            w * 0.1,
            dx,
            dy,
            w * 0.6,
          );
          bGrad.addColorStop(
            0,
            "rgb(" +
              Math.min(255, bumpVal + 20) +
              "," +
              Math.min(255, bumpVal + 20) +
              "," +
              Math.min(255, bumpVal + 20) +
              ")",
          );
          bGrad.addColorStop(1, "rgb(75, 75, 75)");

          bCtx.fillStyle = bGrad;
          bCtx.beginPath();
          bCtx.roundRect(dx - w * 0.5, dy - h * 0.5, w, h, 3.5);
          bCtx.fill();
        }
      }
    }
  }

  return finalizeTextures(pair, 1, 1);
}

function buildAsphaltTexture() {
  const pair = createCanvasPair(128);
  const { size, cCtx, bCtx } = pair;

  cCtx.fillStyle = "#d8dce2";
  cCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 900; i++) {
    const x = pseudoRand(i * 7 + 1) * size;
    const y = pseudoRand(i * 7 + 2) * size;
    const tone = pseudoRand(i * 7 + 3);

    cCtx.fillStyle =
      tone > 0.6
        ? "rgba(255, 255, 255, 0.14)"
        : tone > 0.25
          ? "rgba(30, 41, 59, 0.16)"
          : "rgba(100, 116, 139, 0.12)";
    cCtx.fillRect(x, y, 1.5, 1.5);

    const b = Math.floor(100 + tone * 85);
    bCtx.fillStyle = "rgb(" + b + "," + b + "," + b + ")";
    bCtx.fillRect(x, y, 1.5, 1.5);
  }
  return finalizeTextures(pair, 1, 1);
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
    bCtx.fillStyle = "rgba(" + b + "," + b + "," + b + ",0.25)";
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
    cCtx.fillStyle =
      "rgb(" + (182 + tone) + "," + (168 + tone) + "," + (150 + tone) + ")";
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
    bCtx.fillStyle = "rgb(" + b + "," + b + "," + b + ")";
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
      cCtx.fillStyle =
        "rgb(" + shade + "," + (shade - 4) + "," + (shade - 10) + ")";
      cCtx.fillRect(x, y, step, step);
      const b = checker ? 148 : 112;
      bCtx.fillStyle = "rgb(" + b + "," + b + "," + b + ")";
      bCtx.fillRect(x, y, step, step);
    }
  }
  return finalizeTextures(pair, 3, 3);
}
export const ERA1_TEXTURE_GENERATORS = {
  stone: buildStoneTexture,
  curb: buildCurbTexture,
  cobblestone: buildCobblestoneTexture,
  asphalt: buildAsphaltTexture,
  plaster: buildPlasterTexture,
  wood: buildWoodTexture,
  thatch: buildThatchTexture,
  soil: buildSoilTexture,
  fabric: buildFabricTexture,
};

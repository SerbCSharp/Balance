import {
  pseudoRand,
  createCanvasPair,
  finalizeTextures,
} from "./textureUtils.js";

function buildRedBrickTexture() {
  const pair = createCanvasPair(128);
  const { size, cCtx, bCtx } = pair;

  // Известково-зольный кладочный раствор
  cCtx.fillStyle = "#57534e";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#18181b";
  bCtx.fillRect(0, 0, size, size);

  const rows = 8;
  const cols = 4;
  const brickW = size / cols;
  const brickH = size / rows;
  const mortar = 1.6;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (brickW * 0.5);
    const y0 = r * brickH + mortar * 0.5;
    const h = brickH - mortar;

    for (let c = -1; c <= cols; c++) {
      const x0 = c * brickW + offset + mortar * 0.5;
      const w = brickW - mortar;
      const seed = r * 31 + (c + 2) * 17;

      const shade = Math.floor((pseudoRand(seed) - 0.5) * 34);
      const soot = pseudoRand(seed + 5) > 0.72 ? -18 : 0;
      const rCol = Math.min(255, Math.max(85, 198 + shade + soot));
      const gCol = Math.min(
        255,
        Math.max(60, 146 + Math.floor(shade * 0.7) + soot),
      );
      const bCol = Math.min(
        255,
        Math.max(55, 134 + Math.floor(shade * 0.6) + soot),
      );

      cCtx.fillStyle = `rgb(${rCol},${gCol},${bCol})`;
      cCtx.fillRect(x0, y0, w, h);

      // Лёгкий верхний блик и нижняя тень кирпича
      cCtx.fillStyle = "rgba(255, 240, 225, 0.14)";
      cCtx.fillRect(x0, y0, w, 1.2);
      cCtx.fillStyle = "rgba(25, 15, 12, 0.25)";
      cCtx.fillRect(x0, y0 + h - 1.2, w, 1.2);

      const bump = Math.floor(175 + pseudoRand(seed + 9) * 55);
      bCtx.fillStyle = `rgb(${bump},${bump},${bump})`;
      bCtx.fillRect(x0, y0, w, h);
    }
  }

  return finalizeTextures(pair, 2, 2);
}

function buildRivetedIronTexture() {
  const pair = createCanvasPair(128);
  const { size, cCtx, bCtx } = pair;

  cCtx.fillStyle = "#c8cfd8";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#787878";
  bCtx.fillRect(0, 0, size, size);

  const plates = 2;
  const plateW = size / plates;
  const plateH = size / plates;

  for (let py = 0; py < plates; py++) {
    for (let px = 0; px < plates; px++) {
      const x0 = px * plateW;
      const y0 = py * plateH;
      const tone = Math.floor((pseudoRand(px * 19 + py * 43) - 0.5) * 18);

      cCtx.fillStyle = `rgb(${198 + tone},${204 + tone},${212 + tone})`;
      cCtx.fillRect(x0 + 1, y0 + 1, plateW - 2, plateH - 2);

      // Шов стыка листов
      cCtx.strokeStyle = "rgba(30, 41, 59, 0.45)";
      cCtx.lineWidth = 1.4;
      cCtx.strokeRect(x0 + 0.7, y0 + 0.7, plateW - 1.4, plateH - 1.4);

      bCtx.strokeStyle = "#282828";
      bCtx.lineWidth = 1.6;
      bCtx.strokeRect(x0 + 0.8, y0 + 0.8, plateW - 1.6, plateH - 1.6);

      // Ряды заклёпок по периметру листа
      const rivets = 5;
      const stepX = (plateW - 10) / (rivets - 1);
      const stepY = (plateH - 10) / (rivets - 1);

      for (let i = 0; i < rivets; i++) {
        const coords = Array.of(
          Array.of(x0 + 5 + i * stepX, y0 + 4.5),
          Array.of(x0 + 5 + i * stepX, y0 + plateH - 4.5),
          Array.of(x0 + 4.5, y0 + 5 + i * stepY),
          Array.of(x0 + plateW - 4.5, y0 + 5 + i * stepY),
        );
        for (const [rx, ry] of coords) {
          cCtx.fillStyle = "rgba(255, 255, 255, 0.35)";
          cCtx.beginPath();
          cCtx.arc(rx - 0.5, ry - 0.5, 1.5, 0, Math.PI * 2);
          cCtx.fill();

          cCtx.fillStyle = "rgba(15, 23, 42, 0.45)";
          cCtx.beginPath();
          cCtx.arc(rx + 0.5, ry + 0.5, 1.5, 0, Math.PI * 2);
          cCtx.fill();

          bCtx.fillStyle = "#e8e8e8";
          bCtx.beginPath();
          bCtx.arc(rx, ry, 1.7, 0, Math.PI * 2);
          bCtx.fill();
        }
      }
    }
  }

  return finalizeTextures(pair, 2, 2);
}

function buildSlateRoofTexture() {
  const pair = createCanvasPair(128);
  const { size, cCtx, bCtx } = pair;

  cCtx.fillStyle = "#b8c0ca";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#707070";
  bCtx.fillRect(0, 0, size, size);

  // Вертикальные фальцы металлической кровли
  const seams = 8;
  const stepX = size / seams;
  for (let i = 0; i < seams; i++) {
    const sx = i * stepX;
    cCtx.fillStyle = "rgba(255, 255, 255, 0.25)";
    cCtx.fillRect(sx, 0, 1.5, size);
    cCtx.fillStyle = "rgba(15, 23, 42, 0.42)";
    cCtx.fillRect(sx + 1.5, 0, 1.8, size);

    bCtx.fillStyle = "#dedede";
    bCtx.fillRect(sx, 0, 2.2, size);
    bCtx.fillStyle = "#303030";
    bCtx.fillRect(sx + 2.2, 0, 1.4, size);
  }

  // Поперечные лежачие фальцы
  for (let y = 0; y < size; y += 32) {
    cCtx.fillStyle = "rgba(15, 23, 42, 0.28)";
    cCtx.fillRect(0, y, size, 1.5);
    bCtx.fillStyle = "#454545";
    bCtx.fillRect(0, y, size, 1.5);
  }

  return finalizeTextures(pair, 2, 2);
}

export const ERA3_TEXTURE_GENERATORS = {
  red_brick: buildRedBrickTexture,
  riveted_iron: buildRivetedIronTexture,
  slate_roof: buildSlateRoofTexture,
};

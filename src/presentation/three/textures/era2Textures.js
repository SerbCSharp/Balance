import {
  pseudoRand,
  createCanvasPair,
  finalizeTextures,
} from "./textureUtils.js";

function buildTerracottaTileTexture() {
  const pair = createCanvasPair(128);
  const { size, cCtx, bCtx } = pair;

  cCtx.fillStyle = "#d8cec4";
  cCtx.fillRect(0, 0, size, size);

  const cols = 8;
  const rows = 5;
  const colW = size / cols;
  const rowH = size / rows;

  for (let r = 0; r < rows; r++) {
    const y0 = r * rowH;
    const rowGrad = cCtx.createLinearGradient(0, y0, 0, y0 + rowH);
    rowGrad.addColorStop(0, "rgba(255, 248, 240, 0.24)");
    rowGrad.addColorStop(0.8, "rgba(200, 185, 175, 0.05)");
    rowGrad.addColorStop(1, "rgba(45, 32, 24, 0.45)");
    cCtx.fillStyle = rowGrad;
    cCtx.fillRect(0, y0, size, rowH);

    bCtx.fillStyle = "#353535";
    bCtx.fillRect(0, y0 + rowH - 2, size, 2);

    for (let c = 0; c < cols; c++) {
      const x0 = c * colW;
      const shade = Math.floor((pseudoRand(r * 17 + c * 11) - 0.5) * 24);
      const colGrad = cCtx.createLinearGradient(x0, 0, x0 + colW, 0);
      colGrad.addColorStop(0, "rgba(40, 28, 20, 0.34)");
      colGrad.addColorStop(
        0.5,
        `rgba(${235 + shade}, ${225 + shade}, ${215 + shade}, 0.25)`,
      );
      colGrad.addColorStop(1, "rgba(40, 28, 20, 0.34)");
      cCtx.fillStyle = colGrad;
      cCtx.fillRect(x0, y0, colW, rowH - 1.5);

      const bGrad = bCtx.createLinearGradient(x0, 0, x0 + colW, 0);
      bGrad.addColorStop(0, "rgb(75, 75, 75)");
      bGrad.addColorStop(0.5, "rgb(215, 215, 215)");
      bGrad.addColorStop(1, "rgb(75, 75, 75)");
      bCtx.fillStyle = bGrad;
      bCtx.fillRect(x0, y0, colW, rowH - 1.5);
    }
  }

  return finalizeTextures(pair, 2, 2);
}

export const ERA2_TEXTURE_GENERATORS = {
  terracotta_tile: buildTerracottaTileTexture,
};

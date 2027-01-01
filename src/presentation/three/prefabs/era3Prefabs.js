import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

/** Высокое индустриальное окно XIX века с каменным подоконником, перемычкой и чугунной расстекловкой */
export function buildIndustrialWindow({
  x = 0,
  y = 0.3,
  z = 0,
  w = 0.11,
  h = 0.2,
  rotY = 0,
  frameColor = 0x1e293b,
  sillColor = 0xcbd5e1,
  glassColor = 0xfef08a,
  emissive = 0xf59e0b,
  cols = 2,
  rows = 3,
} = {}) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;

  g.add(box(w, h, 0.018, glassColor, 0, 0, 0, emissive));

  // Каменный подоконник и замковая перемычка
  g.add(box(w + 0.022, 0.016, 0.028, sillColor, 0, -h / 2 - 0.008, 0.004));
  g.add(box(w + 0.022, 0.02, 0.028, sillColor, 0, h / 2 + 0.01, 0.004));

  // Наружная чугунная рама и мелкая решётка переплётов
  for (const sx of Array.of(-w / 2, w / 2)) {
    g.add(box(0.01, h + 0.004, 0.022, frameColor, sx, 0, 0.003));
  }
  for (let c = 1; c < cols; c++) {
    const mx = -w / 2 + (w / cols) * c;
    g.add(box(0.007, h, 0.022, frameColor, mx, 0, 0.004));
  }
  for (let r = 1; r < rows; r++) {
    const my = -h / 2 + (h / rows) * r;
    g.add(box(w, 0.007, 0.022, frameColor, 0, my, 0.004));
  }

  return g;
}

/** Кирпичный корпус цеха III эпохи с гранитным цоколем, ритмичными пилястрами, карнизом и чугунными анкерами */
export function buildIndustrialHall({
  w,
  h,
  d,
  x = 0,
  y = 0,
  z = 0,
  plinthH = 0.06,
  baysX = 3,
  wallColor = 0x991b1b,
  pilasterColor = 0x7f1d1d,
  plinthColor = 0x64748b,
  trimColor = 0xcbd5e1,
  ironColor = 0x1e293b,
  withTiePlates = true,
} = {}) {
  const g = new THREE.Group();
  const baseY = y;

  // Гранитный цоколь с каменным пояском
  g.add(
    box(
      w + 0.02,
      plinthH,
      d + 0.02,
      plinthColor,
      x,
      baseY + plinthH / 2,
      z,
      0,
      "stone",
    ),
  );
  g.add(
    box(w + 0.032, 0.016, d + 0.032, trimColor, x, baseY + plinthH + 0.008, z),
  );

  const wallBaseY = baseY + plinthH + 0.016;
  const wallH = Math.max(0.12, h - plinthH - 0.016);
  const wallCenterY = wallBaseY + wallH / 2;

  // Основная коробка из рельефного жжёного кирпича
  g.add(box(w, wallH, d, wallColor, x, wallCenterY, z, 0, "red_brick"));

  // Ритмичные кирпичные пилястры (лопатки) и чугунные анкерные кресты
  const stepX = (w - 0.04) / baysX;
  for (let i = 0; i <= baysX; i++) {
    const px = x - (w - 0.04) / 2 + i * stepX;
    g.add(
      box(0.042, wallH + 0.01, d + 0.028, pilasterColor, px, wallCenterY, z),
    );

    if (withTiePlates) {
      const tieY = wallBaseY + wallH * 0.72;
      g.add(box(0.024, 0.007, d + 0.034, ironColor, px, tieY, z));
      g.add(box(0.007, 0.024, d + 0.034, ironColor, px, tieY, z));
    }
  }

  // Венчающий кирпично-каменный карниз с зубчиками (дентикулами)
  const topY = wallBaseY + wallH;
  g.add(box(w + 0.044, 0.022, d + 0.044, pilasterColor, x, topY + 0.011, z));
  g.add(box(w + 0.056, 0.016, d + 0.056, trimColor, x, topY + 0.028, z));

  return g;
}

/** Двускатная индустриальная кровля с верхним зенитным световым фонарём (clerestory) */
export function buildClerestoryRoof({
  w,
  h,
  d,
  x = 0,
  y = 0,
  z = 0,
  roofColor = 0x475569,
  monitorColor = 0x1e293b,
  glassColor = 0xfef08a,
  emissive = 0xf59e0b,
  withMonitor = true,
} = {}) {
  const g = new THREE.Group();
  g.position.set(x, y, z);

  g.add(pitchedRoof(w, h, d, roofColor, 0, 0, 0, "slate_roof"));

  if (withMonitor) {
    const monW = w * 0.46;
    const monH = Math.max(0.055, h * 0.34);
    const monD = d * 0.68;
    const monBaseY = h * 0.78;

    g.add(box(monW, monH, monD, monitorColor, 0, monBaseY + monH / 2, 0));
    g.add(
      box(
        monW + 0.008,
        monH * 0.56,
        monD * 0.88,
        glassColor,
        0,
        monBaseY + monH * 0.52,
        0,
        emissive,
      ),
    );
    g.add(
      pitchedRoof(
        monW + 0.045,
        monH * 0.55,
        monD + 0.04,
        roofColor,
        0,
        monBaseY + monH,
        0,
        "slate_roof",
      ),
    );
  }

  return g;
}

/** Высокая заводская кирпичная дымовая труба на пьедестале с железными бандажами и ступенчатым оголовком */
export function buildIndustrialChimney({
  x = 0,
  baseY = 0.03,
  z = 0,
  pedestalW = 0.16,
  pedestalH = 0.22,
  shaftH = 0.68,
  rBottom = 0.064,
  rTop = 0.046,
  brickColor = 0x991b1b,
  darkBrick = 0x7f1d1d,
  trimColor = 0xcbd5e1,
  ironColor = 0x1e293b,
} = {}) {
  const g = new THREE.Group();

  // Кирпично-каменный пьедестал трубы
  g.add(
    box(
      pedestalW,
      pedestalH,
      pedestalW,
      darkBrick,
      x,
      baseY + pedestalH / 2,
      z,
      0,
      "red_brick",
    ),
  );
  g.add(
    box(
      pedestalW + 0.024,
      0.02,
      pedestalW + 0.024,
      trimColor,
      x,
      baseY + pedestalH + 0.01,
      z,
    ),
  );

  // Конический кирпичный ствол с кольцевыми стяжками
  const shaftBaseY = baseY + pedestalH + 0.02;
  g.add(
    cyl(rTop, rBottom, shaftH, 12, brickColor, x, shaftBaseY + shaftH / 2, z),
  );

  for (const frac of Array.of(0.3, 0.62, 0.88)) {
    const rAt = rBottom + (rTop - rBottom) * frac + 0.003;
    g.add(
      cyl(rAt, rAt, 0.012, 12, ironColor, x, shaftBaseY + shaftH * frac, z),
    );
  }

  // Ступенчатый карниз оголовка и устье дымохода
  const topY = shaftBaseY + shaftH;
  g.add(
    cyl(rTop + 0.018, rTop + 0.008, 0.028, 12, darkBrick, x, topY + 0.014, z),
  );
  g.add(
    cyl(rTop + 0.022, rTop + 0.022, 0.016, 12, trimColor, x, topY + 0.034, z),
  );
  g.add(cyl(rTop * 0.78, rTop * 0.78, 0.008, 12, 0x090d16, x, topY + 0.044, z));

  return g;
}

/** Горизонтальный клёпаный паровой котёл с кирпичной обмуровкой, топкой и латунной арматурой */
export function buildSteamBoiler({
  x = 0.28,
  baseY = 0.03,
  z = -0.14,
  length = 0.26,
  radius = 0.088,
  brickColor = 0x991b1b,
  ironColor = 0x1e293b,
  brassColor = 0xd97706,
  fireColor = 0xf97316,
  fireEmissive = 0xfef08a,
} = {}) {
  const g = new THREE.Group();
  const bedH = 0.11;

  // Кирпичное основание топки котла
  g.add(
    box(
      radius * 2.2,
      bedH,
      length + 0.03,
      brickColor,
      x,
      baseY + bedH / 2,
      z,
      0,
      "red_brick",
    ),
  );
  // Пылающая топка спереди
  g.add(
    box(
      radius * 1.1,
      bedH * 0.62,
      0.022,
      fireColor,
      x,
      baseY + bedH * 0.45,
      z + length / 2 + 0.014,
      fireEmissive,
    ),
  );

  // Цилиндрический клёпаный барабан котла
  const drumY = baseY + bedH + radius * 0.72;
  const drum = cyl(radius, radius, length, 14, ironColor, x, drumY, z);
  drum.rotation.x = Math.PI / 2;
  g.add(drum);

  // Латунные обручи-стяжки и сухопарник сверху
  for (const dz of Array.of(-length * 0.32, 0, length * 0.32)) {
    const band = cyl(
      radius + 0.004,
      radius + 0.004,
      0.012,
      14,
      brassColor,
      x,
      drumY,
      z + dz,
    );
    band.rotation.x = Math.PI / 2;
    g.add(band);
  }
  g.add(
    cyl(
      radius * 0.36,
      radius * 0.4,
      0.055,
      10,
      brassColor,
      x,
      drumY + radius + 0.02,
      z - length * 0.12,
    ),
  );

  return g;
}

/** Узкоколейный рельсовый путь со шпалами */
export function buildNarrowGaugeTrack({
  x = 0,
  baseY = 0.03,
  zStart = 0.12,
  zEnd = 0.42,
  gauge = 0.12,
  sleeperStep = 0.06,
  woodColor = 0x451a03,
  railColor = 0x94a3b8,
} = {}) {
  const g = new THREE.Group();
  const len = Math.abs(zEnd - zStart);
  const midZ = (zStart + zEnd) / 2;
  const minZ = Math.min(zStart, zEnd);
  const maxZ = Math.max(zStart, zEnd);

  for (let z = minZ + 0.02; z <= maxZ - 0.01; z += sleeperStep) {
    g.add(box(gauge + 0.1, 0.012, 0.022, woodColor, x, baseY + 0.006, z));
  }
  for (const dx of Array.of(-gauge / 2, gauge / 2)) {
    g.add(box(0.016, 0.018, len, railColor, x + dx, baseY + 0.021, midZ));
  }
  return g;
}

/** Стальной бункер-закром для каменного угля или руды */
export function buildCoalBunker({
  x = -0.26,
  baseY = 0.03,
  z = 0.29,
  w = 0.24,
  d = 0.18,
  wallColor = 0x334155,
  coalColor = 0x18181b,
  glossColor = 0x27272a,
} = {}) {
  const g = new THREE.Group();
  g.add(box(w, 0.08, d, wallColor, x, baseY + 0.04, z, 0, "riveted_iron"));
  g.add(box(w * 0.84, 0.055, d * 0.8, coalColor, x, baseY + 0.095, z));
  g.add(box(w * 0.56, 0.042, d * 0.54, glossColor, x, baseY + 0.135, z));
  return g;
}

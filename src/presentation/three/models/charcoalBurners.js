import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

export function buildCharcoalBurners(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const logBark = 0x92400e;
  const warmTimber = 0xb45309;
  const logCut = 0xfde68a;
  const ashGround = 0x64748b;
  const moundEarth = 0x57534e;
  const darkEarth = 0x44403c;
  const turfMoss = 0x4d7c0f;
  const coalAnthracite = 0x334155;
  const coalDark = 0x1e293b;
  const iron = 0x1e293b;

  // 1. Зольно-гравийная площадка углежогного тока (верх на y = 0.03)
  g.add(box(0.88, 0.03, 0.88, ashGround, 0, 0.015, 0));
  g.add(cyl(0.34, 0.36, 0.012, 20, darkEarth, -0.09, 0.036, -0.09));

  // 2. Углежогная куча — «майлер» (Meiler) с продухами, дёрном и лестницей углежога
  const mx = -0.09;
  const mz = -0.09;

  // Каменный бордюр по краю тока и венец вертикально поставленных поленьев у основания
  g.add(cyl(0.32, 0.34, 0.032, 18, 0x94a3b8, mx, 0.052, mz));
  g.add(cyl(0.24, 0.27, 0.15, 16, logBark, mx, 0.135, mz));

  // Тлеющие нижние продухи (отдушины тяги) по периметру кучи
  for (const [ox, oz, w, d] of [
    [0, 0.255, 0.055, 0.035],
    [0.255, 0, 0.035, 0.055],
    [-0.255, 0, 0.035, 0.055],
  ]) {
    g.add(box(w, 0.038, d, 0xf97316, mx + ox, 0.095, mz + oz, 0xef4444));
  }

  // Многослойный купол из земли, мха и дёрна
  g.add(cone(0.285, 0.44, 16, moundEarth, mx, 0.38, mz));
  g.add(cyl(0.185, 0.245, 0.12, 16, turfMoss, mx, 0.26, mz));
  g.add(cyl(0.11, 0.165, 0.09, 16, darkEarth, mx, 0.41, mz));

  // Деревянные распорки-колья, удерживающие земляную шубу кучи от осыпания
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + 0.3;
    const prop = box(0.02, 0.18, 0.02, darkWood, mx + Math.cos(a) * 0.28, 0.13, mz + Math.sin(a) * 0.28);
    prop.rotation.z = -Math.cos(a) * 0.35;
    prop.rotation.x = Math.sin(a) * 0.35;
    g.add(prop);
  }

  // Приставная лесенка углежога на склон купола (для засыпки прогаров)
  const ladder = box(0.075, 0.38, 0.016, oakWood, mx - 0.16, 0.34, mz + 0.14);
  ladder.rotation.z = -0.46;
  ladder.rotation.x = -0.34;
  g.add(ladder);

  // Центральная вытяжная шахта (Quandelschacht) на вершине кучи
  g.add(cyl(0.044, 0.054, 0.22, 12, 0x475569, mx, 0.6, mz));
  g.add(cyl(0.06, 0.06, 0.024, 12, 0x94a3b8, mx, 0.71, mz));

  // 3. Островерхий лесной шалаш углежога и ветрозащитный щит (справа-сзади)
  const hx = 0.29;
  const hz = -0.25;
  g.add(cone(0.165, 0.36, 10, oakWood, hx, 0.21, hz));
  g.add(cone(0.145, 0.22, 10, turfMoss, hx, 0.16, hz));
  g.add(box(0.075, 0.13, 0.03, 0x0f172a, hx - 0.04, 0.095, hz + 0.12));

  // Дровяной навес со штабелем просушенных поленьев для следующей закладки (справа в центре)
  for (const dx of [0.22, 0.41]) {
    for (const dz of [-0.04, 0.16]) {
      g.add(box(0.026, 0.28, 0.026, darkWood, dx, 0.17, dz));
    }
  }
  m_addWoodRoof(g, 0.315, 0.31, 0.06, warmTimber);

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      const lx = 0.27 + col * 0.075 + (row % 2) * 0.012;
      const ly = 0.064 + row * 0.056;
      const log = cyl(0.03, 0.03, 0.22, 8, logBark, lx, ly, 0.06);
      log.rotation.x = Math.PI / 2;
      g.add(log);

      const cut = cyl(0.023, 0.023, 0.225, 8, logCut, lx, ly, 0.06);
      cut.rotation.x = Math.PI / 2;
      g.add(cut);
    }
  }

  // 4. Живая анимация: барабанный грохот (вращающееся решето очистки угля) справа спереди
  const sifterX = 0.25;
  const sifterZ = 0.31;
  for (const dx of [-0.11, 0.11]) {
    g.add(box(0.024, 0.18, 0.024, darkWood, sifterX + dx, 0.12, sifterZ));
  }

  const rotor = new THREE.Group();
  rotor.position.set(sifterX, 0.18, sifterZ);
  const drum = cyl(0.062, 0.062, 0.18, 12, oakWood, 0, 0, 0);
  drum.rotation.z = Math.PI / 2;
  rotor.add(drum);
  for (const ox of [-0.065, 0, 0.065]) {
    const hoop = cyl(0.066, 0.066, 0.014, 12, iron, ox, 0, 0);
    hoop.rotation.z = Math.PI / 2;
    rotor.add(hoop);
  }
  // Коленчатая рукоять вращения грохота сбоку
  rotor.add(box(0.04, 0.055, 0.014, iron, 0.11, 0.02, 0));
  rotor.add(box(0.045, 0.014, 0.014, warmTimber, 0.13, 0.045, 0));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  // Кучка просеянного угля под грохотом
  g.add(box(0.18, 0.035, 0.13, coalDark, sifterX, 0.048, sifterZ));
  g.add(box(0.11, 0.028, 0.09, coalAnthracite, sifterX, 0.072, sifterZ));

  // 5. Закром с готовым древесным углём и завязанные мешки (слева спереди)
  g.add(box(0.28, 0.085, 0.19, oakWood, -0.24, 0.072, 0.31));
  g.add(box(0.24, 0.065, 0.15, coalAnthracite, -0.24, 0.125, 0.31));
  g.add(box(0.16, 0.045, 0.1, 0x475569, -0.24, 0.168, 0.31));

  // Рогожные мешки с углём и лопата углежога (по центру спереди)
  g.add(cyl(0.048, 0.054, 0.115, 8, 0x78716c, 0.01, 0.088, 0.33));
  g.add(cyl(0.048, 0.054, 0.105, 8, 0x57534e, 0.1, 0.082, 0.35));
  g.add(cyl(0.04, 0.04, 0.01, 8, coalDark, 0.01, 0.148, 0.33));

  const shovelHandle = box(0.016, 0.24, 0.016, oakWood, -0.07, 0.16, 0.31);
  shovelHandle.rotation.z = 0.24;
  g.add(shovelHandle);
  g.add(box(0.05, 0.065, 0.014, 0x94a3b8, -0.095, 0.062, 0.31));

  g.userData.chimneys = [{ x: mx, y: 0.74, z: mz, color: "dark" }];

  return 0.82;
}

function m_addWoodRoof(g, x, y, z, color) {
  g.add(pitchedRoof(0.25, 0.09, 0.26, color, x, y, z));
}

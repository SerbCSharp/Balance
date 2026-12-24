import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  getGlassDomeMaterial,
} from "../meshPrimitives.js";

function buildMedievalGlassworks() {
  // Архитектура II эпохи (Ренессанс — Венецианская стеклодувная мануфактура острова Мурано XVI века)
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const limePlaster = 0xfef3c7;
  const glassCyan = 0x38bdf8;
  const glassBlue = 0x0284c7;
  const glassPane = 0xbae6fd;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Булыжный двор мануфактуры с каменным поребриком (верх y = 0.04)
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Венецианский цех с открытой арочной лоджией на 1-м этаже и лазурной кровлей (слева-сзади)
  const hx = -0.15;
  const hz = -0.14;

  // Каменный цоколь (y = 0.04..0.085)
  m.add(box(0.54, 0.045, 0.46, darkStone, hx, 0.0625, hz));

  // Задняя стена утоплена по X и Z (z: hz - 0.205..hz - 0.165), чтобы ни одна грань не пересекала устои
  m.add(box(0.44, 0.18, 0.04, limePlaster, hx, 0.175, hz - 0.185));
  for (const dx of [hx - 0.23, hx + 0.23]) {
    m.add(box(0.046, 0.18, 0.422, stone, dx, 0.175, hz));
  }

  // Тосканские колонны на переднем фасаде лоджии и дверь в глубине галереи
  for (const cx of [hx - 0.23, hx - 0.075, hx + 0.08, hx + 0.23]) {
    m.add(cyl(0.018, 0.022, 0.18, 10, travertine, cx, 0.175, hz + 0.19));
    m.add(box(0.046, 0.014, 0.046, travertine, cx, 0.092, hz + 0.19));
    m.add(box(0.048, 0.014, 0.048, travertine, cx, 0.258, hz + 0.19));
  }
  m.add(box(0.11, 0.165, 0.022, oakWood, hx + 0.09, 0.168, hz - 0.16));

  // Выступающий межэтажный пояс marcapiano (y = 0.265..0.293)
  m.add(box(0.54, 0.028, 0.46, travertine, hx, 0.279, hz));

  // Второй этаж: известковая штукатурка с угловыми пилястрами (y = 0.293..0.463)
  m.add(box(0.51, 0.17, 0.43, limePlaster, hx, 0.378, hz));
  for (const dx of [hx - 0.242, hx + 0.242]) {
    for (const dz of [hz - 0.202, hz + 0.202]) {
      m.add(box(0.03, 0.17, 0.03, travertine, dx, 0.378, dz));
    }
  }
  m.add(box(0.54, 0.024, 0.46, travertine, hx, 0.475, hz));

  // Два окна второго этажа в каменных наличниках с сандриками (без крестов)
  for (const wx of [hx - 0.12, hx + 0.12]) {
    m.add(box(0.092, 0.095, 0.022, travertine, wx, 0.38, hz + 0.217));
    m.add(box(0.07, 0.072, 0.026, 0xfef08a, wx, 0.38, hz + 0.22, 0xf59e0b));
    m.add(box(0.106, 0.014, 0.03, 0xf8fafc, wx, 0.434, hz + 0.219));
  }

  // Двускатная лазурно-голубая кровля с причелинами
  m.add(pitchedRoof(0.58, 0.24, 0.5, glassBlue, hx, 0.487, hz));
  m.add(box(0.032, 0.032, 0.52, darkWood, hx, 0.727, hz));
  for (const [sx, rot] of [
    [-0.145, 0.74],
    [0.145, -0.74],
  ]) {
    const barge = box(0.38, 0.022, 0.026, darkWood, hx + sx, 0.608, hz + 0.245);
    barge.rotation.z = rot;
    m.add(barge);
  }

  // Цеховая вывеска стеклодувов Мурано на кованом кронштейне
  m.add(box(0.1, 0.015, 0.015, iron, hx - 0.28, 0.43, hz + 0.23));
  const signVessel = cyl(
    0.022,
    0.03,
    0.06,
    10,
    glassCyan,
    hx - 0.31,
    0.38,
    hz + 0.24,
    glassBlue,
  );
  m.add(signVessel);

  // 3. Конусная венецианская стекловаренная печь-«улей» с тосканским искрогасителем (справа-сзади)
  const fx = 0.26;
  const fz = -0.15;
  m.add(cyl(0.185, 0.215, 0.24, 16, brick, fx, 0.16, fz));
  m.add(cyl(0.095, 0.185, 0.46, 16, darkBrick, fx, 0.51, fz));
  m.add(cyl(0.125, 0.125, 0.024, 16, travertine, fx, 0.75, fz));
  m.add(cyl(0.11, 0.095, 0.12, 16, brick, fx, 0.82, fz));
  m.add(cyl(0.13, 0.13, 0.022, 16, travertine, fx, 0.89, fz));
  m.add(cyl(0.192, 0.196, 0.022, 16, iron, fx, 0.28, fz));

  // Пылающее рабочее окно тигля с расплавленным стеклом
  m.add(box(0.135, 0.105, 0.045, 0xf97316, fx, 0.18, fz + 0.195, 0xef4444));
  m.add(box(0.085, 0.065, 0.05, 0xfef08a, fx, 0.17, fz + 0.2, 0xf59e0b));

  // Выдувная трубка на козлах с раскалённой каплей стекла перед печью
  const blowpipe = cyl(0.009, 0.011, 0.24, 8, travertine, 0.08, 0.17, 0.12);
  blowpipe.rotation.z = Math.PI / 2 - 0.16;
  m.add(blowpipe);
  m.add(box(0.032, 0.032, 0.032, 0xf97316, 0.19, 0.15, 0.12, 0xef4444));

  // 4. Печь отжига (лер) с цветными венецианскими сосудами на полке (справа спереди)
  m.add(box(0.24, 0.165, 0.2, brick, 0.27, 0.1225, 0.27));
  m.add(box(0.26, 0.026, 0.22, travertine, 0.27, 0.218, 0.27));
  m.add(box(0.12, 0.065, 0.024, 0xf97316, 0.27, 0.122, 0.374, 0xef4444));

  // Готовые цветные кубки, графины и вазы из муранского стекла на крышке лера
  m.add(cyl(0.022, 0.016, 0.055, 10, glassCyan, 0.21, 0.258, 0.27));
  m.add(cyl(0.018, 0.024, 0.06, 10, brass, 0.27, 0.26, 0.26));
  m.add(cyl(0.02, 0.014, 0.05, 10, 0x10b981, 0.33, 0.256, 0.28));

  // 5. Живая анимация: шлифовально-полировальный круг для кромки стекла (по центру спереди)
  const grindX = 0.03;
  const grindZ = 0.29;
  m.add(box(0.14, 0.085, 0.11, oakWood, grindX, 0.0825, grindZ));
  m.add(box(0.12, 0.016, 0.09, 0x0ea5e9, grindX, 0.128, grindZ));

  const medRotor = new THREE.Group();
  medRotor.position.set(grindX, 0.17, grindZ);
  const wheel = cyl(0.064, 0.064, 0.024, 16, travertine, 0, 0, 0);
  wheel.rotation.z = Math.PI / 2;
  medRotor.add(wheel);
  const axle = cyl(0.014, 0.014, 0.15, 8, iron, 0, 0, 0);
  axle.rotation.z = Math.PI / 2;
  medRotor.add(axle);
  medRotor.add(box(0.028, 0.04, 0.014, iron, 0.082, 0.015, 0));
  medRotor.add(box(0.034, 0.014, 0.014, warmTimber, 0.096, 0.032, 0));
  m.add(medRotor);

  // 6. Деревянная пирамида с листами оконного стекла и ящик кварцевого песка (слева спереди)
  m.add(box(0.25, 0.026, 0.19, oakWood, -0.25, 0.053, 0.3));
  m.add(box(0.028, 0.24, 0.028, darkWood, -0.25, 0.18, 0.3));
  for (const [dz, rot] of [
    [0.24, 0.2],
    [0.36, -0.2],
  ]) {
    const pane = box(0.19, 0.2, 0.016, glassPane, -0.25, 0.18, dz, glassCyan);
    pane.rotation.x = rot;
    m.add(pane);
  }

  return { group: m, rotor: medRotor };
}

function buildIndustrialGlassworks() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const oak = 0x78350f;
  const coalBlack = 0x18181b;

  m.add(box(0.88, 0.03, 0.88, 0x64748b, 0, 0.015, 0));

  m.add(box(0.52, 0.38, 0.5, brick, -0.17, 0.21, -0.11));
  for (const dx of [-0.415, -0.17, 0.075]) {
    m.add(box(0.04, 0.4, 0.53, darkBrick, dx, 0.21, -0.11));
  }
  m.add(pitchedRoof(0.56, 0.2, 0.54, steel, -0.17, 0.4, -0.11));
  m.add(box(0.26, 0.06, 0.14, iron, -0.17, 0.6, -0.11));
  m.add(pitchedRoof(0.3, 0.05, 0.16, stone, -0.17, 0.63, -0.11));

  m.add(box(0.14, 0.22, 0.025, iron, -0.28, 0.14, 0.145));
  m.add(box(0.14, 0.13, 0.025, 0xbae6fd, -0.05, 0.26, 0.145, 0x38bdf8));

  m.add(cyl(0.24, 0.27, 0.24, 16, darkBrick, 0.22, 0.14, -0.13));
  m.add(cyl(0.11, 0.24, 0.68, 16, brick, 0.22, 0.6, -0.13));
  m.add(cyl(0.13, 0.11, 0.16, 16, darkBrick, 0.22, 1.02, -0.13));

  for (const [ry, rad] of [
    [0.26, 0.245],
    [0.52, 0.195],
    [0.78, 0.145],
  ]) {
    m.add(cyl(rad, rad, 0.024, 16, iron, 0.22, ry, -0.13));
  }

  m.add(box(0.16, 0.12, 0.05, 0xf97316, 0.22, 0.15, 0.11, 0xef4444));
  m.add(box(0.1, 0.07, 0.055, 0xfef08a, 0.22, 0.14, 0.115, 0xf59e0b));

  m.add(box(0.26, 0.09, 0.2, steel, 0.27, 0.065, 0.29));
  m.add(box(0.22, 0.07, 0.16, coalBlack, 0.27, 0.12, 0.29));
  m.add(box(0.14, 0.05, 0.11, 0x27272a, 0.27, 0.165, 0.29));

  m.add(box(0.18, 0.09, 0.16, oak, 0.02, 0.065, 0.31));
  m.add(box(0.14, 0.05, 0.12, 0xfef9c3, 0.02, 0.115, 0.31));

  m.add(box(0.3, 0.03, 0.22, oak, -0.24, 0.045, 0.3));
  m.add(box(0.03, 0.26, 0.03, iron, -0.24, 0.18, 0.3));
  for (const [dz, rot] of [
    [0.23, 0.18],
    [0.37, -0.18],
  ]) {
    const pane = box(0.24, 0.23, 0.018, 0xbae6fd, -0.24, 0.18, dz, 0x38bdf8);
    pane.rotation.x = rot;
    m.add(pane);
  }

  return m;
}

function buildModernGlassworks(g) {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const glassCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const moltenAmber = 0xf59e0b;

  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  m.add(box(0.42, 0.36, 0.46, wallWhite, -0.2, 0.22, -0.16));
  m.add(box(0.44, 0.038, 0.48, glassCyan, -0.2, 0.41, -0.16, deepCyan));
  for (const rz of [-0.31, -0.19, -0.07]) {
    m.add(box(0.022, 0.26, 0.026, steel, -0.422, 0.21, rz));
  }
  m.add(box(0.28, 0.14, 0.024, 0xbae6fd, -0.2, 0.23, 0.075, glassCyan));

  m.add(box(0.28, 0.1, 0.44, steel, 0.13, 0.09, -0.17));
  m.add(box(0.18, 0.02, 0.38, moltenAmber, 0.13, 0.145, -0.17, 0xf97316));

  const glassMat = getGlassDomeMaterial(0xbae6fd, deepCyan);
  const tunnel = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.16, 0.42),
    glassMat,
  );
  tunnel.position.set(0.13, 0.22, -0.17);
  m.add(tunnel);
  m.add(box(0.26, 0.024, 0.44, glassCyan, 0.13, 0.31, -0.17, deepCyan));

  m.add(cyl(0.09, 0.09, 0.56, 18, wallWhite, 0.35, 0.32, -0.22));
  m.add(cone(0.1, 0.1, 18, deepCyan, 0.35, 0.65, -0.22));
  m.add(cyl(0.094, 0.094, 0.024, 18, glassCyan, 0.35, 0.48, -0.22, deepCyan));

  const feedBridge = box(0.32, 0.045, 0.1, steel, 0.08, 0.42, -0.22);
  feedBridge.rotation.z = 0.22;
  m.add(feedBridge);

  m.add(box(0.42, 0.05, 0.24, steel, 0.19, 0.065, 0.27));
  for (const dx of [0.04, 0.34]) {
    m.add(box(0.032, 0.18, 0.18, darkIron, dx, 0.16, 0.27));
  }
  const modRotor = new THREE.Group();
  modRotor.position.set(0.19, 0.175, 0.27);
  const roller = cyl(0.048, 0.048, 0.26, 16, glassCyan, 0, 0, 0, deepCyan);
  roller.rotation.z = Math.PI / 2;
  modRotor.add(roller);
  modRotor.add(box(0.27, 0.016, 0.12, wallWhite, 0, 0, 0));
  modRotor.add(box(0.27, 0.12, 0.016, wallWhite, 0, 0, 0));
  m.add(modRotor);
  m.add(box(0.34, 0.035, 0.22, steel, -0.21, 0.052, 0.28));
  m.add(box(0.03, 0.28, 0.03, darkIron, -0.21, 0.2, 0.28));
  for (const [dz, rot] of [
    [0.21, 0.16],
    [0.35, -0.16],
  ]) {
    const pane = box(0.28, 0.25, 0.018, 0xbae6fd, -0.21, 0.2, dz, glassCyan);
    pane.rotation.x = rot;
    m.add(pane);
  }
  return { group: m, rotor: modRotor };
}
export function buildGlassworks(g) {
  const med = buildMedievalGlassworks();
  const industrial = buildIndustrialGlassworks();
  const modern = buildModernGlassworks(g);
  industrial.visible = false;
  modern.group.visible = false;
  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, modern.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";
  g.add(med.group, industrial, modern.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern: modern.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: 0.26, y: 0.92, z: -0.15, color: "light" }),
    industrial: Array.of({
      x: 0.22,
      y: 1.14,
      z: -0.13,
      color: "dark",
      scale: 1.15,
    }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 1.18;
}

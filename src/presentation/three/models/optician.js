import * as THREE from "three";
import { box, cyl, getGlassDomeMaterial } from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";

function buildMedievalOptician() {
  // Архитектура II эпохи (Ренессанс — Флорентийско-венецианская оптическая мастерская и обсерватория XVI века, Группа А)
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const marbleWhite = 0xf8fafc;
  const limePlaster = 0xfef3c7;
  const roofTeal = 0x0f766e;
  const roofDarkTeal = 0x115e59;
  const brass = 0xd97706;
  const goldAccent = 0xf59e0b;
  const glass = 0xbae6fd;
  const glassCyan = 0x38bdf8;
  const iron = 0x1e293b;

  const hx = -0.14;
  const hz = -0.14;
  const frontZ = hz + 0.21;
  const doorX = -0.255;
  const tx = 0.27;
  const tz = -0.15;
  const grindX = -0.26;
  const grindZ = 0.3;

  const upperPosts = Array.of(hx - 0.242, hx + 0.242).flatMap((dx) =>
    Array.of(hz - 0.202, hz + 0.202).map((dz) => ({
      box: [0.03, 0.19, 0.03],
      color: travertine,
      pos: [dx, 0.438, dz],
    })),
  );

  const upperWindows = Array.of(hx - 0.125, hx + 0.125).map((wx) => ({
    prefab: "pedimentWindow",
    props: { w: 0.068, h: 0.082, x: wx, y: 0.435, z: hz + 0.218 },
  }));

  const showcaseLenses = Array.of(0.12, 0.22).flatMap((lx) =>
    Array.of(
      {
        cyl: [0.046, 0.046, 0.018, 14],
        color: brass,
        pos: [lx, 0.18, 0.29],
        rot: [Math.PI / 2, 0, 0],
      },
      {
        cyl: [0.038, 0.038, 0.022, 14],
        color: glass,
        pos: [lx, 0.18, 0.29],
        rot: [Math.PI / 2, 0, 0],
      },
    ),
  );

  const items = Array.of(
    // 1. Булыжный дворик оптической мастерской с каменным поребриком
    { box: [0.9, 0.03, 0.9], color: darkStone, pos: [0, 0.015, 0] },
    { box: [0.84, 0.01, 0.84], color: lightStone, pos: [0, 0.035, 0] },

    // 2. Двухэтажный ренессансный корпус мастерской с угловым рустом (префаб cornerQuoins)
    { box: [0.54, 0.05, 0.46], color: darkStone, pos: [hx, 0.065, hz] },
    { box: [0.5, 0.225, 0.42], color: stone, pos: [hx, 0.2025, hz] },
    {
      prefab: "cornerQuoins",
      props: {
        x: hx,
        z: hz,
        halfW: 0.25,
        halfD: 0.21,
        startY: 0.132,
        rows: 3,
        stepY: 0.064,
        longSize: 0.068,
        shortSize: 0.046,
        outset: 0.004,
        color: travertine,
      },
    },

    // Межэтажный карниз marcapiano и второй этаж со штукатуркой и пилястрами
    { box: [0.54, 0.028, 0.46], color: travertine, pos: [hx, 0.329, hz] },
    { box: [0.51, 0.19, 0.43], color: limePlaster, pos: [hx, 0.438, hz] },
    ...upperPosts,
    { box: [0.55, 0.026, 0.47], color: travertine, pos: [hx, 0.546, hz] },

    // Изумрудно-бирюзовая черепичная кровля coppi с тимпанами и консолями (префаб coppiRoof)
    {
      prefab: "coppiRoof",
      props: {
        w: 0.6,
        h: 0.24,
        d: 0.52,
        x: hx,
        y: 0.559,
        z: hz,
        roofColor: roofTeal,
        ridgeColor: roofDarkTeal,
        gableColor: limePlaster,
        consoleColor: darkWood,
        withGable: true,
        consolesZ: 0.22,
        consoleY: -0.019,
        consoleSize: [0.02, 0.028, 0.055],
        consoleXs: Array.of(hx - 0.2, hx - 0.07, hx + 0.07, hx + 0.2),
      },
    },

    // Арочный входной портал мастерской (префаб archedPortal) и витринное окно шлифовального зала
    {
      prefab: "archedPortal",
      props: {
        x: doorX,
        z: frontZ + 0.002,
        baseY: 0.09,
        innerR: 0.04,
        pillarW: 0.024,
        doorH: 0.145,
        depth: 0.028,
        stoneColor: travertine,
        keystoneColor: marbleWhite,
        doorColor: oakWood,
        withStep: false,
      },
    },
    {
      box: [0.148, 0.125, 0.022],
      color: travertine,
      pos: [-0.075, 0.2, frontZ + 0.006],
    },
    {
      box: [0.124, 0.1, 0.026],
      color: glass,
      emissive: glassCyan,
      pos: [-0.075, 0.2, frontZ + 0.009],
    },
    {
      box: [0.16, 0.014, 0.03],
      color: travertine,
      pos: [-0.075, 0.132, frontZ + 0.008],
    },

    // Окна второго этажа с сандриками (префаб pedimentWindow) и цеховая вывеска (префаб guildSign)
    ...upperWindows,
    {
      prefab: "guildSign",
      props: {
        x: hx - 0.28,
        y: 0.48,
        z: hz + 0.23,
        dir: -1,
        bracketLen: 0.1,
        ironColor: iron,
        emblemColor: brass,
      },
    },
    {
      cyl: [0.027, 0.027, 0.02, 14],
      color: glass,
      pos: [hx - 0.31, 0.425, hz + 0.24],
      rot: [0, 0, Math.PI / 2],
    },

    // 3. Восьмигранная ренессансная башня-обсерватория с куполом, фонарём и телескопом
    { cyl: [0.155, 0.17, 0.275, 8], color: stone, pos: [tx, 0.1775, tz] },
    { cyl: [0.175, 0.175, 0.026, 8], color: travertine, pos: [tx, 0.328, tz] },
    { cyl: [0.145, 0.155, 0.31, 8], color: limePlaster, pos: [tx, 0.496, tz] },
    { cyl: [0.168, 0.168, 0.028, 8], color: travertine, pos: [tx, 0.665, tz] },
    {
      prefab: "pedimentWindow",
      props: { w: 0.052, h: 0.072, x: tx, y: 0.49, z: tz + 0.146 },
    },
    { cone: [0.175, 0.16, 8], color: roofDarkTeal, pos: [tx, 0.759, tz] },
    { cyl: [0.032, 0.036, 0.05, 8], color: marbleWhite, pos: [tx, 0.855, tz] },
    { cone: [0.038, 0.045, 8], color: roofTeal, pos: [tx, 0.902, tz] },
    { cyl: [0.006, 0.01, 0.065, 8], color: goldAccent, pos: [tx, 0.955, tz] },

    {
      cyl: [0.02, 0.032, 0.3, 12],
      color: brass,
      pos: [tx, 0.73, tz + 0.13],
      rot: [Math.PI / 2 - 0.42, 0, 0],
    },
    {
      cyl: [0.024, 0.024, 0.018, 12],
      color: goldAccent,
      pos: [tx, 0.79, tz + 0.26],
      rot: [Math.PI / 2 - 0.42, 0, 0],
    },

    // 4. Станина шлифовального станка для линз (слева спереди)
    { box: [0.22, 0.1, 0.15], color: oakWood, pos: [grindX, 0.09, grindZ] },
    {
      box: [0.24, 0.016, 0.17],
      color: darkWood,
      pos: [grindX, 0.145, grindZ],
    },
    {
      box: [0.12, 0.014, 0.09],
      color: 0x0ea5e9,
      pos: [grindX - 0.02, 0.154, grindZ],
    },
    ...Array.of(grindX - 0.082, grindX + 0.042).map((sx) => ({
      box: [0.018, 0.065, 0.024],
      color: darkWood,
      pos: [sx, 0.18, grindZ],
    })),
    {
      cyl: [0.032, 0.032, 0.016, 12],
      color: brass,
      pos: [grindX + 0.082, 0.16, grindZ],
    },
    {
      cyl: [0.024, 0.024, 0.02, 12],
      color: glass,
      pos: [grindX + 0.082, 0.162, grindZ],
    },

    // 5. Витринный прилавок с готовыми линзами и подзорными трубами (справа спереди)
    { box: [0.3, 0.075, 0.16], color: oakWood, pos: [0.2, 0.078, 0.29] },
    { box: [0.32, 0.018, 0.18], color: darkWood, pos: [0.2, 0.122, 0.29] },
    ...showcaseLenses,
    {
      cyl: [0.014, 0.022, 0.14, 10],
      color: goldAccent,
      pos: [0.31, 0.15, 0.29],
      rot: [Math.PI / 2, 0, 0],
    },
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация: шлифовальный круг для оптических линз
  const medRotor = new THREE.Group();
  medRotor.position.set(grindX - 0.02, 0.205, grindZ);
  const grindWheel = cyl(0.064, 0.064, 0.024, 16, travertine, 0, 0, 0);
  grindWheel.rotation.z = Math.PI / 2;
  medRotor.add(grindWheel);
  const axle = cyl(0.013, 0.013, 0.155, 8, iron, 0, 0, 0);
  axle.rotation.z = Math.PI / 2;
  medRotor.add(axle);
  medRotor.add(box(0.022, 0.034, 0.014, iron, -0.078, 0.014, 0));
  medRotor.add(box(0.028, 0.014, 0.014, warmTimber, -0.09, 0.028, 0));
  m.add(medRotor);

  return { group: m, rotor: medRotor };
}

function buildModernOptician() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const opticBlue = 0x0284c7;
  const brightCyan = 0x38bdf8;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const brass = 0xd97706;
  const glass = 0xbae6fd;

  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  m.add(box(0.46, 0.38, 0.48, wallWhite, -0.18, 0.23, -0.15));
  m.add(box(0.48, 0.038, 0.5, opticBlue, -0.18, 0.43, -0.15));

  for (const rz of Array.of(-0.31, -0.19, -0.07)) {
    m.add(box(0.022, 0.26, 0.026, steel, -0.422, 0.22, rz));
  }
  m.add(box(0.32, 0.15, 0.024, glass, -0.18, 0.24, 0.095, brightCyan));

  m.add(box(0.26, 0.11, 0.24, wallWhite, -0.22, 0.5, -0.2));
  m.add(box(0.28, 0.024, 0.26, brightCyan, -0.22, 0.565, -0.2, opticBlue));

  m.add(cyl(0.18, 0.2, 0.38, 20, wallWhite, 0.24, 0.23, -0.16));
  m.add(cyl(0.205, 0.205, 0.03, 20, opticBlue, 0.24, 0.43, -0.16));

  const modRotor = new THREE.Group();
  modRotor.position.set(0.24, 0.48, -0.16);
  modRotor.add(cyl(0.13, 0.13, 0.022, 18, steel, 0, 0, 0));
  modRotor.add(cyl(0.065, 0.065, 0.028, 16, brightCyan, 0, 0.02, 0, opticBlue));
  modRotor.add(box(0.22, 0.018, 0.026, brass, 0, 0.035, 0));
  modRotor.add(box(0.026, 0.018, 0.22, brass, 0, 0.035, 0));
  m.add(modRotor);

  const domeMat = getGlassDomeMaterial(0xbae6fd, opticBlue);
  const domeMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.185, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
    domeMat,
  );
  domeMesh.position.set(0.24, 0.445, -0.16);
  m.add(domeMesh);

  const laserPipe = cyl(0.018, 0.018, 0.26, 10, brightCyan, 0.01, 0.5, -0.18);
  laserPipe.rotation.z = Math.PI / 2;
  m.add(laserPipe);

  m.add(box(0.32, 0.05, 0.22, steel, -0.23, 0.065, 0.27));
  const chamber = cyl(0.078, 0.078, 0.24, 16, wallWhite, -0.23, 0.155, 0.27);
  chamber.rotation.z = Math.PI / 2;
  m.add(chamber);
  const chamberRing = cyl(
    0.083,
    0.083,
    0.032,
    16,
    brightCyan,
    -0.23,
    0.155,
    0.27,
    opticBlue,
  );
  chamberRing.rotation.z = Math.PI / 2;
  m.add(chamberRing);

  m.add(box(0.42, 0.045, 0.22, steel, 0.19, 0.062, 0.28));
  for (const lx of Array.of(0.07, 0.19, 0.31)) {
    const rim = cyl(0.068, 0.068, 0.028, 16, darkIron, lx, 0.145, 0.28);
    rim.rotation.x = Math.PI / 2;
    m.add(rim);
    const lens = cyl(
      0.056,
      0.056,
      0.032,
      16,
      glass,
      lx,
      0.145,
      0.28,
      brightCyan,
    );
    lens.rotation.x = Math.PI / 2;
    m.add(lens);
  }
  return { group: m, rotor: modRotor };
}
export function buildOptician(g) {
  const med = buildMedievalOptician();
  const mod = buildModernOptician();
  mod.group.visible = false;
  // Ориентируем локальную ось X поворотного стола современной стадии вертикально вверх
  const modPivot = new THREE.Group();
  modPivot.position.copy(mod.rotor.position);
  modPivot.rotation.z = Math.PI / 2;
  mod.rotor.position.set(0, 0, 0);
  mod.rotor.rotation.z = -Math.PI / 2;
  modPivot.add(mod.rotor);
  mod.group.add(modPivot);
  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, modPivot);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";
  g.add(med.group, mod.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial: med.group,
    modern: mod.group,
  };
  return 0.98;
}

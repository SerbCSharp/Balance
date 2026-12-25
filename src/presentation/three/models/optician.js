import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  romanArch,
  pedimentWindow,
  tiledRoof,
  getGlassDomeMaterial,
} from "../meshPrimitives.js";

function addOpticianQuoins(
  parent,
  cornerX,
  cornerZ,
  dirX,
  dirZ,
  startY,
  rows,
  stepY,
  color,
) {
  for (let row = 0; row < rows; row++) {
    const ry = startY + row * stepY;
    const isLongX = row % 2 === 0;
    const qw = isLongX ? 0.068 : 0.046;
    const qd = isLongX ? 0.046 : 0.068;
    const cx = cornerX - dirX * (qw / 2 - 0.004);
    const cz = cornerZ - dirZ * (qd / 2 - 0.004);
    parent.add(box(qw, stepY * 0.72, qd, color, cx, ry, cz));
  }
}

function buildMedievalOptician() {
  // Архитектура II эпохи (Ренессанс — Флорентийско-венецианская оптическая мастерская и обсерватория XVI века, Группа А)
  const m = new THREE.Group();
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

  // 1. Булыжный дворик оптической мастерской с каменным поребриком (верх y = 0.04)
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Двухэтажный ренессансный корпус мастерской с угловым рустом и поясом marcapiano (слева-сзади)
  const hx = -0.14;
  const hz = -0.14;

  // Каменный цоколь (y = 0.04..0.09)
  m.add(box(0.54, 0.05, 0.46, darkStone, hx, 0.065, hz));
  // Первый рустованный этаж (y = 0.09..0.315)
  m.add(box(0.5, 0.225, 0.42, stone, hx, 0.2025, hz));

  addOpticianQuoins(
    m,
    hx - 0.25,
    hz - 0.21,
    -1,
    -1,
    0.132,
    3,
    0.064,
    travertine,
  );
  addOpticianQuoins(
    m,
    hx + 0.25,
    hz - 0.21,
    1,
    -1,
    0.132,
    3,
    0.064,
    travertine,
  );
  addOpticianQuoins(
    m,
    hx - 0.25,
    hz + 0.21,
    -1,
    1,
    0.132,
    3,
    0.064,
    travertine,
  );
  addOpticianQuoins(m, hx + 0.25, hz + 0.21, 1, 1, 0.132, 3, 0.064, travertine);

  // Межэтажный карниз marcapiano (y = 0.315..0.343)
  m.add(box(0.54, 0.028, 0.46, travertine, hx, 0.329, hz));

  // Второй этаж: тёплая известковая штукатурка с угловыми пилястрами (y = 0.343..0.533)
  m.add(box(0.51, 0.19, 0.43, limePlaster, hx, 0.438, hz));
  for (const dx of [hx - 0.242, hx + 0.242]) {
    for (const dz of [hz - 0.202, hz + 0.202]) {
      m.add(box(0.03, 0.19, 0.03, travertine, dx, 0.438, dz));
    }
  }
  // Верхний карниз крыши (y = 0.533..0.559)
  m.add(box(0.55, 0.026, 0.47, travertine, hx, 0.546, hz));

  // Рельефная изумрудно-бирюзовая черепичная кровля coppi со светлыми тимпанами и консолями
  m.add(pitchedRoof(0.514, 0.21, 0.434, limePlaster, hx, 0.559, hz));
  m.add(tiledRoof(0.6, 0.24, 0.52, roofTeal, roofDarkTeal, hx, 0.559, hz));
  for (const cx of [hx - 0.2, hx - 0.07, hx + 0.07, hx + 0.2]) {
    m.add(box(0.02, 0.028, 0.055, darkWood, cx, 0.54, hz + 0.22));
  }

  // Арочный входной портал мастерской слева и широкое витринное окно шлифовального зала справа
  const frontZ = hz + 0.21;
  const doorX = -0.255;
  for (const px of [doorX - 0.052, doorX + 0.052]) {
    m.add(box(0.024, 0.145, 0.028, travertine, px, 0.162, frontZ + 0.01));
  }
  m.add(
    romanArch(
      0.04,
      0.024,
      0.028,
      travertine,
      doorX,
      0.235,
      frontZ + 0.01,
      marbleWhite,
    ),
  );
  m.add(box(0.082, 0.145, 0.022, oakWood, doorX, 0.162, frontZ + 0.008));

  // Витринное окно мастерской с каменным наличником и подоконником
  m.add(box(0.148, 0.125, 0.022, travertine, -0.075, 0.2, frontZ + 0.006));
  m.add(box(0.124, 0.1, 0.026, glass, -0.075, 0.2, frontZ + 0.009, glassCyan));
  m.add(box(0.16, 0.014, 0.03, travertine, -0.075, 0.132, frontZ + 0.008));

  // Два ренессансных окна второго этажа с контрастными треугольными фронтонами-сандриками
  for (const wx of [hx - 0.125, hx + 0.125]) {
    m.add(pedimentWindow(0.068, 0.082, wx, 0.435, hz + 0.218));
  }

  // Цеховая вывеска гильдии оптиков (латунная оправа линзы на кованом кронштейне, без Z-fighting)
  m.add(box(0.1, 0.015, 0.015, iron, hx - 0.28, 0.48, hz + 0.23));
  const signRim = cyl(
    0.038,
    0.038,
    0.014,
    14,
    brass,
    hx - 0.31,
    0.425,
    hz + 0.23,
  );
  signRim.rotation.z = Math.PI / 2;
  m.add(signRim);
  const signGlass = cyl(
    0.027,
    0.027,
    0.02,
    14,
    glass,
    hx - 0.31,
    0.425,
    hz + 0.23,
    glassCyan,
  );
  signGlass.rotation.z = Math.PI / 2;
  m.add(signGlass);

  // 3. Восьмигранная ренессансная башня-обсерватория с куполом, фонарём и телескопом (справа-сзади)
  const tx = 0.27;
  const tz = -0.15;

  m.add(cyl(0.155, 0.17, 0.275, 8, stone, tx, 0.1775, tz));
  m.add(cyl(0.175, 0.175, 0.026, 8, travertine, tx, 0.328, tz));
  m.add(cyl(0.145, 0.155, 0.31, 8, limePlaster, tx, 0.496, tz));
  m.add(cyl(0.168, 0.168, 0.028, 8, travertine, tx, 0.665, tz));

  // Окно обсерватории на башне с сандриком
  m.add(pedimentWindow(0.052, 0.072, tx, 0.49, tz + 0.146));

  // Восьмигранный купол обсерватории с мраморным фонарём и золотым шпилем
  m.add(cone(0.175, 0.16, 8, roofDarkTeal, tx, 0.759, tz));
  m.add(cyl(0.032, 0.036, 0.05, 8, marbleWhite, tx, 0.855, tz));
  m.add(cone(0.038, 0.045, 8, roofTeal, tx, 0.902, tz));
  m.add(cyl(0.006, 0.01, 0.065, 8, goldAccent, tx, 0.955, tz));

  // Длинный латунный телескоп-рефрактор, направленный в небо
  const telescope = cyl(0.02, 0.032, 0.3, 12, brass, tx, 0.73, tz + 0.13);
  telescope.rotation.x = Math.PI / 2 - 0.42;
  m.add(telescope);
  const lensCap = cyl(0.024, 0.024, 0.018, 12, goldAccent, tx, 0.79, tz + 0.26);
  lensCap.rotation.x = Math.PI / 2 - 0.42;
  m.add(lensCap);

  // 4. Живая анимация: шлифовальный станок для оптических линз с водяным корытом и стойками вала
  const grindX = -0.26;
  const grindZ = 0.3;
  m.add(box(0.22, 0.1, 0.15, oakWood, grindX, 0.09, grindZ));
  m.add(box(0.24, 0.016, 0.17, darkWood, grindX, 0.145, grindZ));
  m.add(box(0.12, 0.014, 0.09, 0x0ea5e9, grindX - 0.02, 0.154, grindZ));

  // Деревянные стойки подшипников вала шлифовального круга
  for (const sx of [grindX - 0.082, grindX + 0.042]) {
    m.add(box(0.018, 0.065, 0.024, darkWood, sx, 0.18, grindZ));
  }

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

  // Полируемая линза в латунной оправе на правом краю верстака
  m.add(cyl(0.032, 0.032, 0.016, 12, brass, grindX + 0.082, 0.16, grindZ));
  m.add(
    cyl(
      0.024,
      0.024,
      0.02,
      12,
      glass,
      grindX + 0.082,
      0.162,
      grindZ,
      glassCyan,
    ),
  );

  // 5. Витринный прилавок с готовыми линзами и подзорными трубами (справа спереди)
  m.add(box(0.3, 0.075, 0.16, oakWood, 0.2, 0.078, 0.29));
  m.add(box(0.32, 0.018, 0.18, darkWood, 0.2, 0.122, 0.29));

  for (const lx of [0.12, 0.22]) {
    const rim = cyl(0.046, 0.046, 0.018, 14, brass, lx, 0.18, 0.29);
    rim.rotation.x = Math.PI / 2;
    m.add(rim);
    const lens = cyl(0.038, 0.038, 0.022, 14, glass, lx, 0.18, 0.29, glassCyan);
    lens.rotation.x = Math.PI / 2;
    m.add(lens);
  }
  const spyglass = cyl(0.014, 0.022, 0.14, 10, goldAccent, 0.31, 0.15, 0.29);
  spyglass.rotation.x = Math.PI / 2;
  m.add(spyglass);

  return { group: m, rotor: medRotor };
}

function buildModernOptician(g) {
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

  for (const rz of [-0.31, -0.19, -0.07]) {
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
  for (const lx of [0.07, 0.19, 0.31]) {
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
  const mod = buildModernOptician(g);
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

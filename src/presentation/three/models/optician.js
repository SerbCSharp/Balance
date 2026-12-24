import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  getGlassDomeMaterial,
} from "../meshPrimitives.js";

function buildMedievalOptician() {
  // Архитектура II эпохи (Ренессанс — Венецианско-флорентийская мастерская линз и обсерватория XVI века)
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

  // 1. Булыжный дворик оптической мастерской с поребриком (верх y = 0.04)
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Двухэтажный ренессансный корпус мастерской с угловым рустом и поясом marcapiano (слева-сзади)
  const hx = -0.14;
  const hz = -0.14;

  // Каменный цоколь (y = 0.04..0.09)
  m.add(box(0.54, 0.05, 0.46, darkStone, hx, 0.065, hz));
  // Первый каменный этаж (y = 0.09..0.30, стены: hx ± 0.25, hz ± 0.21)
  m.add(box(0.5, 0.21, 0.42, stone, hx, 0.195, hz));

  // Угловой каменный руст на всех 4 углах нижнего этажа (выступает на 0.005)
  for (let row = 0; row < 3; row++) {
    const ry = 0.13 + row * 0.062;
    const isLongX = row % 2 === 0;
    const qw = isLongX ? 0.088 : 0.056;
    const qd = isLongX ? 0.056 : 0.088;
    const ox = 0.255 - qw / 2;
    const oz = 0.215 - qd / 2;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        m.add(box(qw, 0.048, qd, travertine, hx + sx * ox, ry, hz + sz * oz));
      }
    }
  }

  // Выступающий межэтажный карниз marcapiano (y = 0.30..0.328)
  m.add(box(0.54, 0.028, 0.46, travertine, hx, 0.314, hz));

  // Второй этаж: тёплая штукатурка с пилястрами (y = 0.328..0.518)
  m.add(box(0.51, 0.19, 0.43, limePlaster, hx, 0.423, hz));
  for (const dx of [hx - 0.242, hx + 0.242]) {
    for (const dz of [hz - 0.202, hz + 0.202]) {
      m.add(box(0.03, 0.19, 0.03, travertine, dx, 0.423, dz));
    }
  }
  // Карниз крыши (y = 0.518..0.544)
  m.add(box(0.55, 0.026, 0.47, travertine, hx, 0.531, hz));

  // Двускатная изумрудно-бирюзовая кровля с консолями и причелинами
  m.add(pitchedRoof(0.6, 0.24, 0.52, roofTeal, hx, 0.544, hz));
  m.add(box(0.032, 0.032, 0.54, darkWood, hx, 0.784, hz));
  for (const cx of [hx - 0.2, hx - 0.07, hx + 0.07, hx + 0.2]) {
    m.add(box(0.02, 0.028, 0.055, darkWood, cx, 0.526, hz + 0.22));
  }
  for (const [sx, rot] of [
    [-0.15, 0.72],
    [0.15, -0.72],
  ]) {
    const barge = box(0.39, 0.022, 0.026, darkWood, hx + sx, 0.664, hz + 0.254);
    barge.rotation.z = rot;
    m.add(barge);
  }

  // Дверь мастерской и окно шлифовального зала внизу с чёткими простенками (без наезда на руст)
  m.add(box(0.11, 0.185, 0.024, oakWood, -0.255, 0.185, hz + 0.212));
  for (const hy of [0.14, 0.23]) {
    m.add(box(0.095, 0.012, 0.028, iron, -0.255, hy, hz + 0.214));
  }
  m.add(box(0.155, 0.125, 0.022, travertine, -0.075, 0.2, hz + 0.212));
  m.add(box(0.132, 0.1, 0.026, glass, -0.075, 0.2, hz + 0.215, glassCyan));

  // Два окна второго этажа с треугольными сандриками (без крестов)
  for (const wx of [hx - 0.12, hx + 0.12]) {
    m.add(box(0.092, 0.1, 0.022, travertine, wx, 0.425, hz + 0.217));
    m.add(box(0.07, 0.076, 0.026, 0xfef08a, wx, 0.425, hz + 0.22, 0xf59e0b));
    m.add(box(0.106, 0.014, 0.03, marbleWhite, wx, 0.482, hz + 0.219));
  }

  // Цеховая вывеска гильдии оптиков (латунная оправа линзы на кованом кронштейне)
  m.add(box(0.1, 0.015, 0.015, iron, hx - 0.28, 0.47, hz + 0.23));
  const signRim = cyl(
    0.038,
    0.038,
    0.016,
    14,
    brass,
    hx - 0.31,
    0.415,
    hz + 0.24,
  );
  signRim.rotation.z = Math.PI / 2;
  m.add(signRim);
  const signGlass = cyl(
    0.028,
    0.028,
    0.02,
    14,
    glass,
    hx - 0.31,
    0.415,
    hz + 0.24,
    glassCyan,
  );
  signGlass.rotation.z = Math.PI / 2;
  m.add(signGlass);

  // 3. Восьмигранная ренессансная башня-обсерватория с куполом и латунным телескопом (справа-сзади)
  const tx = 0.27;
  const tz = -0.15;

  m.add(cyl(0.155, 0.17, 0.26, 8, stone, tx, 0.17, tz));
  m.add(cyl(0.175, 0.175, 0.026, 8, travertine, tx, 0.31, tz));
  m.add(cyl(0.145, 0.155, 0.32, 8, limePlaster, tx, 0.48, tz));
  m.add(cyl(0.168, 0.168, 0.028, 8, travertine, tx, 0.65, tz));

  // Окно обсерватории на башне
  m.add(box(0.072, 0.09, 0.024, travertine, tx, 0.48, tz + 0.145));
  m.add(box(0.05, 0.068, 0.028, 0xfef08a, tx, 0.48, tz + 0.148, 0xf59e0b));

  // Купол-шатёр обсерватории и шпиль с армиллярным навершием
  m.add(cone(0.175, 0.18, 8, roofDarkTeal, tx, 0.75, tz));
  m.add(cyl(0.01, 0.014, 0.09, 8, goldAccent, tx, 0.88, tz));

  // Длинный латунный телескоп-рефрактор, направленный в небо
  const telescope = cyl(0.02, 0.032, 0.3, 12, brass, tx, 0.72, tz + 0.13);
  telescope.rotation.x = Math.PI / 2 - 0.42;
  m.add(telescope);
  const lensCap = cyl(0.024, 0.024, 0.018, 12, goldAccent, tx, 0.78, tz + 0.26);
  lensCap.rotation.x = Math.PI / 2 - 0.42;
  m.add(lensCap);

  // 4. Живая анимация: шлифовальный станок для оптических линз с водяным корытом (слева спереди)
  const grindX = -0.24;
  const grindZ = 0.28;
  m.add(box(0.22, 0.1, 0.15, oakWood, grindX, 0.09, grindZ));
  m.add(box(0.24, 0.016, 0.17, darkWood, grindX, 0.145, grindZ));
  m.add(box(0.13, 0.014, 0.09, 0x0ea5e9, grindX - 0.02, 0.154, grindZ));

  const medRotor = new THREE.Group();
  medRotor.position.set(grindX - 0.02, 0.2, grindZ);
  const grindWheel = cyl(0.068, 0.068, 0.024, 16, travertine, 0, 0, 0);
  grindWheel.rotation.z = Math.PI / 2;
  medRotor.add(grindWheel);
  const axle = cyl(0.014, 0.014, 0.15, 8, iron, 0, 0, 0);
  axle.rotation.z = Math.PI / 2;
  medRotor.add(axle);
  medRotor.add(box(0.028, 0.04, 0.014, iron, 0.082, 0.015, 0));
  medRotor.add(box(0.034, 0.014, 0.014, warmTimber, 0.096, 0.032, 0));
  m.add(medRotor);

  // Полируемая линза в латунной оправе на правом краю верстака
  m.add(cyl(0.036, 0.036, 0.016, 12, brass, grindX + 0.075, 0.16, grindZ));
  m.add(
    cyl(
      0.028,
      0.028,
      0.02,
      12,
      glass,
      grindX + 0.075,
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
  // Готовая латунная подзорная труба на прилавке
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

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, mod.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";
  g.add(med.group, mod.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial: med.group,
    modern: mod.group,
  };
  return 0.94;
}

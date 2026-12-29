import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pedimentWindow,
  balustrade,
  getGlassDomeMaterial,
} from "../meshPrimitives.js";
import {
  buildCornerQuoins,
  buildArcadeLoggia,
  buildCoppiRoof,
} from "../prefabs/era2Prefabs.js";

function buildMedievalUniversity() {
  // Архитектура II эпохи (Ренессанс — Итальянский коллегиум с аркадой-лоджией, куполом Брунеллески и армиллярной сферой)
  const m = new THREE.Group();
  const darkStone = 0x475569;
  const travertine = 0xcbd5e1;
  const marbleWhite = 0xf8fafc;
  const limePlaster = 0xfef3c7;
  const warmStucco = 0xfde68a;
  const coppiTile = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const brass = 0xd97706;
  const goldAccent = 0xf59e0b;
  const iron = 0x1e293b;

  // 1. Парадный мощёный двор университета со стилобатом
  m.add(box(0.92, 0.03, 0.92, darkStone, 0, 0.015, 0));
  m.add(box(0.86, 0.012, 0.86, travertine, 0, 0.036, 0));
  m.add(box(0.46, 0.008, 0.44, marbleWhite, 0, 0.044, 0.14));

  // 2. Главный корпус палаццо с монолитной арочной лоджией (сзади, z = -0.22)
  const cz = -0.22;
  m.add(box(0.82, 0.055, 0.34, darkStone, 0, 0.068, cz));
  m.add(box(0.78, 0.252, 0.04, limePlaster, 0, 0.216, cz - 0.13));

  // Боковые устои лоджии с перевязанным угловым рустом (префаб buildCornerQuoins)
  for (const sx of Array.of(-0.355, 0.355)) {
    m.add(box(0.068, 0.252, 0.28, limePlaster, sx, 0.216, cz));
  }
  m.add(
    buildCornerQuoins({
      x: 0,
      z: cz,
      halfW: 0.389,
      halfD: 0.144,
      startY: 0.13,
      rows: 3,
      stepY: 0.072,
      longSize: 0.064,
      shortSize: 0.042,
      outset: 0.004,
      color: travertine,
    }),
  );

  // Классическая ренессансная лоджия (префаб buildArcadeLoggia)
  m.add(
    buildArcadeLoggia({
      colXs: Array.of(-0.26, -0.086, 0.086, 0.26),
      baseY: 0.095,
      archY: 0.255,
      z: cz + 0.13,
      colRadius: 0.019,
      colHeight: 0.16,
      archThick: 0.022,
      archDepth: 0.038,
      wallColor: limePlaster,
      columnColor: marbleWhite,
      trimColor: travertine,
    }),
  );

  // Парадные двери в глубине галереи
  m.add(box(0.13, 0.18, 0.024, oakWood, 0, 0.18, cz - 0.105));
  m.add(box(0.014, 0.18, 0.028, darkWood, 0, 0.18, cz - 0.103));

  // Межэтажный карниз marcapiano и второй этаж
  m.add(box(0.83, 0.026, 0.35, travertine, 0, 0.354, cz));
  m.add(box(0.78, 0.21, 0.3, warmStucco, 0, 0.472, cz));
  m.add(box(0.83, 0.026, 0.35, travertine, 0, 0.588, cz));

  for (const wx of Array.of(-0.173, 0, 0.173)) {
    m.add(pedimentWindow(0.06, 0.082, wx, 0.482, cz + 0.152));
  }

  // Рельефная терракотовая кровля coppi (префаб buildCoppiRoof)
  m.add(
    buildCoppiRoof({
      w: 0.36,
      h: 0.15,
      d: 0.84,
      x: 0,
      y: 0.601,
      z: cz,
      roofColor: coppiTile,
      ridgeColor: coppiDark,
      withGable: false,
      rotated: true,
    }),
  );

  // 3. Два боковых крыла коллегиума с угловым рустом и кровлей coppi
  for (const sx of Array.of(-0.3, 0.3)) {
    const wz = 0.06;
    m.add(box(0.22, 0.05, 0.3, darkStone, sx, 0.065, wz));
    m.add(box(0.2, 0.25, 0.28, limePlaster, sx, 0.21, wz));
    m.add(box(0.225, 0.024, 0.305, travertine, sx, 0.345, wz));

    m.add(
      buildCornerQuoins({
        x: sx,
        z: wz,
        halfW: 0.1,
        halfD: 0.14,
        startY: 0.13,
        rows: 3,
        stepY: 0.068,
        longSize: 0.064,
        shortSize: 0.042,
        outset: 0.004,
        color: travertine,
      }),
    );

    m.add(pedimentWindow(0.058, 0.082, sx, 0.215, wz + 0.142));

    m.add(
      buildCoppiRoof({
        w: 0.216,
        h: 0.088,
        d: 0.305,
        x: sx,
        y: 0.357,
        z: 0.075,
        roofColor: coppiDark,
        ridgeColor: darkWood,
        gableColor: limePlaster,
        withGable: true,
      }),
    );
  }

  // 4. Восьмигранный купол Брунеллески с ажурной мраморной лантерной и шпилем
  m.add(box(0.22, 0.32, 0.22, limePlaster, 0, 0.748, cz));
  m.add(box(0.24, 0.024, 0.24, travertine, 0, 0.918, cz));

  const clockFrame = cyl(0.058, 0.058, 0.016, 16, brass, 0, 0.798, cz + 0.108);
  clockFrame.rotation.x = Math.PI / 2;
  m.add(clockFrame);
  const clockDial = cyl(
    0.046,
    0.046,
    0.02,
    16,
    marbleWhite,
    0,
    0.798,
    cz + 0.11,
  );
  clockDial.rotation.x = Math.PI / 2;
  m.add(clockDial);
  m.add(box(0.007, 0.032, 0.024, iron, 0, 0.81, cz + 0.111));
  m.add(box(0.026, 0.007, 0.024, iron, 0.011, 0.798, cz + 0.111));

  // Барабан купола (тибуриум) и свод с 8 мраморными нервюрами
  m.add(cyl(0.105, 0.11, 0.1, 8, marbleWhite, 0, 0.978, cz));
  m.add(cyl(0.118, 0.118, 0.018, 8, travertine, 0, 1.033, cz));
  m.add(cone(0.115, 0.16, 8, coppiTile, 0, 1.118, cz));
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rib = box(
      0.012,
      0.175,
      0.014,
      marbleWhite,
      Math.cos(a) * 0.058,
      1.118,
      cz + Math.sin(a) * 0.058,
    );
    rib.rotation.y = -a;
    rib.rotation.z = 0.62;
    m.add(rib);
  }

  // Световой фонарь (лантерна) с 8 колонками, конусом и золотым шпилем
  m.add(cyl(0.036, 0.04, 0.012, 8, travertine, 0, 1.196, cz));
  m.add(cyl(0.014, 0.014, 0.044, 8, 0xfef08a, 0, 1.222, cz));
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    m.add(
      box(
        0.006,
        0.044,
        0.006,
        marbleWhite,
        Math.cos(a) * 0.026,
        1.222,
        cz + Math.sin(a) * 0.026,
      ),
    );
  }
  m.add(cyl(0.034, 0.034, 0.01, 8, travertine, 0, 1.248, cz));
  m.add(cone(0.03, 0.048, 8, marbleWhite, 0, 1.277, cz));
  m.add(cyl(0.004, 0.006, 0.042, 6, goldAccent, 0, 1.318, cz));
  m.add(cyl(0.011, 0.011, 0.012, 8, goldAccent, 0, 1.304, cz));

  // 5. Вращающаяся армиллярная сфера на мраморном постаменте во дворике
  const spX = 0;
  const spZ = 0.14;
  m.add(box(0.14, 0.024, 0.14, travertine, spX, 0.056, spZ));
  m.add(box(0.095, 0.085, 0.095, marbleWhite, spX, 0.11, spZ));
  m.add(box(0.115, 0.018, 0.115, travertine, spX, 0.16, spZ));

  const medRotor = new THREE.Group();
  medRotor.position.set(spX, 0.24, spZ);
  const ringV1 = cyl(0.064, 0.064, 0.01, 18, brass, 0, 0, 0);
  ringV1.rotation.x = Math.PI / 2;
  medRotor.add(ringV1);
  const ringV2 = cyl(0.064, 0.064, 0.01, 18, goldAccent, 0, 0, 0);
  ringV2.rotation.z = Math.PI / 2;
  medRotor.add(ringV2);
  const ecliptic = cyl(0.068, 0.068, 0.01, 18, brass, 0, 0, 0);
  ecliptic.rotation.x = 0.42;
  medRotor.add(ecliptic);
  medRotor.add(cyl(0.024, 0.024, 0.036, 12, 0x0284c7, 0, 0, 0));
  m.add(medRotor);

  // 6. Мраморная балюстрада переднего двора и входные обелиски с фонарями
  m.add(balustrade(0.22, -0.16, 0.044, 0.34, 0, travertine, marbleWhite));
  m.add(balustrade(0.22, 0.16, 0.044, 0.34, 0, travertine, marbleWhite));
  for (const px of Array.of(-0.28, 0.28)) {
    m.add(box(0.048, 0.14, 0.048, travertine, px, 0.11, 0.34));
    m.add(box(0.032, 0.04, 0.032, 0xfef08a, px, 0.2, 0.34, 0xf59e0b));
  }

  return { group: m, rotor: medRotor };
}

function buildFuturisticUniversity() {
  // Архитектура VI эпохи (Горизонт 2126 — Цифровой научно-исследовательский кампус)
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const ecoTeal = 0x14b8a6;
  const darkTeal = 0x0f766e;
  const steel = 0x334155;
  const lawnGreen = 0x16a34a;

  // 1. Многоуровневая плита научного кампуса
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Главный двухкрылый корпус моделирования с панорамным остеклением (сзади)
  m.add(box(0.8, 0.44, 0.38, wallWhite, 0, 0.26, -0.18));
  m.add(box(0.82, 0.038, 0.4, hydroCyan, 0, 0.49, -0.18, deepCyan));
  m.add(box(0.84, 0.026, 0.42, steel, 0, 0.52, -0.18));

  for (const fy of Array.of(0.2, 0.37)) {
    m.add(box(0.7, 0.1, 0.024, 0xbae6fd, 0, fy, 0.015, hydroCyan));
  }

  // 3. Стеклянный купол квантово-голографического лекционного зала на крыше (с вращающимся ядром)
  m.add(cyl(0.18, 0.19, 0.06, 22, wallWhite, 0, 0.56, -0.18));
  m.add(cyl(0.185, 0.185, 0.02, 22, ecoTeal, 0, 0.595, -0.18, darkTeal));

  const futRotor = new THREE.Group();
  futRotor.position.set(0, 0.68, -0.18);
  futRotor.add(cyl(0.048, 0.048, 0.048, 14, hydroCyan, 0, 0, 0, deepCyan));
  futRotor.add(box(0.18, 0.014, 0.02, ecoTeal, 0, 0, 0, darkTeal));
  futRotor.add(box(0.02, 0.014, 0.18, ecoTeal, 0, 0, 0, darkTeal));
  m.add(futRotor);

  const domeMat = getGlassDomeMaterial(0xbae6fd, deepCyan);
  const domeMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.175, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
    domeMat,
  );
  domeMesh.position.set(0, 0.605, -0.18);
  m.add(domeMesh);

  // 4. Входной стеклянный атриум и парковые скверы кампуса (спереди)
  m.add(box(0.28, 0.18, 0.18, wallWhite, 0, 0.13, 0.1));
  m.add(box(0.24, 0.11, 0.024, 0xbae6fd, 0, 0.14, 0.195, hydroCyan));
  m.add(box(0.3, 0.024, 0.2, ecoTeal, 0, 0.23, 0.1, darkTeal));

  for (const lx of Array.of(-0.27, 0.27)) {
    m.add(box(0.22, 0.024, 0.22, lawnGreen, lx, 0.052, 0.24));
    m.add(cone(0.045, 0.11, 10, 0x15803d, lx, 0.115, 0.24));
  }

  return { group: m, rotor: futRotor };
}

export function buildUniversity(g) {
  const med = buildMedievalUniversity();
  const fut = buildFuturisticUniversity();
  fut.group.visible = false;

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, fut.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  g.add(med.group, fut.group);
  g.userData.eraModels = {
    medieval: med.group,
    futuristic: fut.group,
  };

  return 1.32;
}

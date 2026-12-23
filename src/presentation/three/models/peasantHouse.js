import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, fenceBox } from "../meshPrimitives.js";

const HOUSE_VARIANTS = [
  {
    wall: 0xf8fafc,
    roof: 0xb45309,
    roofTrim: 0x92400e,
    flipX: false,
    yardFeature: "woodpile",
  },
  {
    wall: 0xfef3c7,
    roof: 0x9a3412,
    roofTrim: 0x7c2d12,
    flipX: true,
    yardFeature: "well",
  },
  {
    wall: 0xf1f5f9,
    roof: 0x854d0e,
    roofTrim: 0x713f12,
    flipX: false,
    yardFeature: "haystack",
  },
];

function addShutterWindow(parent, x, y, z, frameColor, shutterColor) {
  parent.add(box(0.11, 0.11, 0.022, frameColor, x, y, z));
  parent.add(box(0.086, 0.086, 0.026, 0xfef08a, x, y, z + 0.002, 0xf59e0b));
  parent.add(box(0.024, 0.095, 0.024, shutterColor, x - 0.06, y, z + 0.002));
  parent.add(box(0.024, 0.095, 0.024, shutterColor, x + 0.06, y, z + 0.002));
}

export function buildPeasantHouse(g, seed = 0) {
  const variant = HOUSE_VARIANTS[seed % HOUSE_VARIANTS.length];
  const dir = variant.flipX ? -1 : 1;

  const houseGroup = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const plankWood = 0x92400e;
  const stone = 0x64748b;
  const lightStone = 0x94a3b8;

  // 1. Земляной двор и тропинка к дому
  houseGroup.add(box(0.88, 0.02, 0.88, 0x65a30d, 0, 0.01, 0));
  const pathX = -0.14 * dir;
  houseGroup.add(box(0.16, 0.024, 0.28, 0xa8a29e, pathX, 0.014, 0.28));

  // 2. Каменный цоколь и основной фахверковый корпус
  const hx = -0.07 * dir;
  const hz = -0.09;

  houseGroup.add(box(0.54, 0.09, 0.46, stone, hx, 0.055, hz));
  houseGroup.add(box(0.5, 0.34, 0.42, variant.wall, hx, 0.27, hz));

  // Горизонтальные обвязки и вертикальные стойки фахверка
  houseGroup.add(box(0.525, 0.032, 0.445, darkWood, hx, 0.27, hz));
  houseGroup.add(box(0.525, 0.032, 0.445, darkWood, hx, 0.43, hz));
  for (const dx of [-0.245, 0, 0.245]) {
    for (const dz of [-0.205, 0.205]) {
      houseGroup.add(box(0.032, 0.35, 0.032, darkWood, hx + dx, 0.27, hz + dz));
    }
  }

  // 3. Крутая двускатная крыша с коньковым брусом и ветровыми досками
  houseGroup.add(pitchedRoof(0.6, 0.32, 0.5, variant.roof, hx, 0.445, hz));
  houseGroup.add(box(0.038, 0.038, 0.52, darkWood, hx, 0.765, hz));

  for (const [sx, rot] of [
    [-0.155, 0.81],
    [0.155, -0.81],
  ]) {
    const barge = box(0.42, 0.024, 0.028, darkWood, hx + sx, 0.605, hz + 0.242);
    barge.rotation.z = rot;
    houseGroup.add(barge);
  }

  // Слуховое чердачное окошко на фронтоне
  houseGroup.add(box(0.08, 0.08, 0.024, darkWood, hx, 0.56, hz + 0.242));
  houseGroup.add(box(0.056, 0.056, 0.028, oakWood, hx, 0.56, hz + 0.244));

  // 4. Каменный дымоход с оголовком
  const chimX = hx + 0.16 * dir;
  const chimZ = hz - 0.1;
  houseGroup.add(box(0.105, 0.34, 0.105, 0x475569, chimX, 0.64, chimZ));
  houseGroup.add(box(0.13, 0.028, 0.13, lightStone, chimX, 0.815, chimZ));

  // 5. Дверь с козырьком, каменное крыльцо и окна со ставнями
  const doorX = hx - 0.11 * dir;
  const winX = hx + 0.11 * dir;

  houseGroup.add(box(0.125, 0.22, 0.028, oakWood, doorX, 0.21, hz + 0.215));
  houseGroup.add(box(0.18, 0.045, 0.1, lightStone, doorX, 0.042, hz + 0.26));
  const porchCanopy = box(
    0.19,
    0.022,
    0.11,
    variant.roofTrim,
    doorX,
    0.345,
    hz + 0.265,
  );
  porchCanopy.rotation.x = 0.24;
  houseGroup.add(porchCanopy);

  addShutterWindow(houseGroup, winX, 0.33, hz + 0.21, darkWood, plankWood);

  // Боковое окно на свободной стене
  const sideWinX = hx - 0.252 * dir;
  houseGroup.add(box(0.022, 0.1, 0.1, darkWood, sideWinX, 0.33, hz));
  houseGroup.add(
    box(
      0.026,
      0.076,
      0.076,
      0xfef08a,
      sideWinX - 0.002 * dir,
      0.33,
      hz,
      0xf59e0b,
    ),
  );

  // 6. Боковая хозяйственная пристройка-навес с дровами
  const shedX = 0.28 * dir;
  houseGroup.add(box(0.19, 0.04, 0.32, stone, shedX, 0.03, -0.1));
  for (const dz of [-0.23, 0.03]) {
    houseGroup.add(
      box(0.026, 0.23, 0.026, darkWood, shedX + 0.07 * dir, 0.15, dz),
    );
  }
  const shedRoof = box(0.23, 0.024, 0.36, variant.roofTrim, shedX, 0.27, -0.1);
  shedRoof.rotation.z = -0.24 * dir;
  houseGroup.add(shedRoof);

  // Поленница под навесом
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      const log = cyl(
        0.022,
        0.022,
        0.24,
        6,
        oakWood,
        shedX - 0.02 * dir + col * 0.045 * dir,
        0.068 + row * 0.038,
        -0.1,
      );
      log.rotation.x = Math.PI / 2;
      houseGroup.add(log);
    }
  }

  // Бочка для дождевой воды у угла дома
  houseGroup.add(
    cyl(0.036, 0.034, 0.09, 8, oakWood, hx + 0.27 * dir, 0.065, hz + 0.18),
  );
  houseGroup.add(
    cyl(0.038, 0.038, 0.01, 8, 0x334155, hx + 0.27 * dir, 0.085, hz + 0.18),
  );

  // 7. Огород с грядками и тыквами/капустой + уникальный элемент двора
  const gardenX = 0.15 * dir;
  houseGroup.add(box(0.32, 0.03, 0.22, 0x713f12, gardenX, 0.025, 0.25));
  for (const gz of [0.19, 0.25, 0.31]) {
    houseGroup.add(box(0.28, 0.022, 0.035, 0x4d7c0f, gardenX, 0.045, gz));
  }
  houseGroup.add(box(0.04, 0.035, 0.04, 0xf97316, gardenX - 0.07, 0.06, 0.25));
  houseGroup.add(
    box(0.038, 0.032, 0.038, 0x84cc16, gardenX + 0.06, 0.058, 0.31),
  );

  if (variant.yardFeature === "well") {
    const wx = -0.3 * dir;
    houseGroup.add(cyl(0.055, 0.06, 0.08, 8, lightStone, wx, 0.055, 0.28));
    houseGroup.add(cyl(0.042, 0.042, 0.008, 8, 0x0ea5e9, wx, 0.096, 0.28));
    houseGroup.add(pitchedRoof(0.14, 0.06, 0.12, oakWood, wx, 0.16, 0.28));
    houseGroup.add(box(0.015, 0.11, 0.015, darkWood, wx - 0.045, 0.12, 0.28));
    houseGroup.add(box(0.015, 0.11, 0.015, darkWood, wx + 0.045, 0.12, 0.28));
  } else if (variant.yardFeature === "haystack") {
    const sx = -0.31 * dir;
    houseGroup.add(cyl(0.075, 0.085, 0.11, 10, 0xfacc15, sx, 0.07, 0.28));
    houseGroup.add(cone(0.078, 0.08, 10, 0xeab308, sx, 0.165, 0.28));
  } else {
    houseGroup.add(box(0.12, 0.06, 0.09, plankWood, -0.31 * dir, 0.045, 0.3));
  }

  // 8. Ажурный деревянный заборчик (плетень) по периметру двора
  const fencePosts = [
    [-0.39, 0.14],
    [-0.39, 0.39],
    [-0.22, 0.39],
    [-0.04, 0.39],
    [0.16, 0.39],
    [0.39, 0.39],
    [0.39, 0.16],
  ];
  const fenceRails = [
    [0.2, 0, -0.3, 0.39],
    [0.45, 0, 0.17, 0.39],
    [0, 0.27, -0.39, 0.265],
    [0, 0.25, 0.39, 0.275],
  ];
  houseGroup.add(
    fenceBox(
      fencePosts,
      fenceRails,
      darkWood,
      plankWood,
      0.022,
      0.11,
      0.065,
      Array.of(0.045, 0.085),
      0.014,
    ),
  );

  g.add(houseGroup);
  g.userData.chimneys = [{ x: chimX, y: 0.85, z: chimZ, color: "light" }];

  return 0.92;
}

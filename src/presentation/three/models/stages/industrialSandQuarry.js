import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

function createBeamBetween(x0, y0, z0, x1, y1, z1, thickness, color) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const dz = z1 - z0;
  const len = Math.hypot(dx, dy, dz);
  const mesh = box(
    thickness,
    len,
    thickness,
    color,
    (x0 + x1) / 2,
    (y0 + y1) / 2,
    (z0 + z1) / 2,
  );
  const dir = new THREE.Vector3(dx, dy, dz).normalize();
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  return mesh;
}

export function buildIndustrialSandQuarry() {
  const sandGround = 0xb8862d;
  const sandBank = 0xd99b26;
  const sandMid = 0xeab308;
  const quartzPale = 0xfef3c7;
  const quartzPure = 0xfef9c3;
  const trim = 0xcbd5e1;
  const iron = 0x2d3748;
  const steel = 0x475569;
  const brass = 0xd97706;
  const timber = 0x78350f;
  const darkWood = 0x451a03;
  const waterBlue = 0x0284c7;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  // Координаты парового экскаватора Steam Shovel на рельсах (справа-сзади)
  const exX = 0.24;
  const exZ = -0.1;

  // Координаты промывочно-сортировочной эстакады с барабанным грохотом (слева спереди)
  const washX = -0.22;
  const washZ = 0.22;

  const items = Array.of(
    // 1. Песчано-гравийная площадка карьера (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: sandGround,
      pos: [0, 0.015, 0],
      surface: "soil",
    },

    // 2. Ступенчатый песчаный массив со вскрышей и пластом белого стекольного кварца (сзади, без Z-fighting)
    {
      box: [0.86, 0.3, 0.24],
      color: sandBank,
      pos: [0, 0.18, -0.3],
      surface: "soil",
    },
    {
      box: [0.6, 0.22, 0.17],
      color: sandMid,
      pos: [-0.1, 0.44, -0.32],
      surface: "soil",
    },
    {
      box: [0.36, 0.15, 0.13],
      color: sandBank,
      pos: [-0.19, 0.625, -0.34],
      surface: "soil",
    },
    // Левое песчаное крыло и открытый забой чистого белого кварцевого песка
    {
      box: [0.22, 0.24, 0.24],
      color: sandMid,
      pos: [-0.31, 0.15, -0.1],
      surface: "soil",
    },
    {
      box: [0.38, 0.2, 0.14],
      color: quartzPale,
      pos: [-0.04, 0.13, -0.14],
      surface: "soil",
    },
    // Деревянная крепь откоса от осыпания песка на рельсы экскаватора
    ...Array.of(-0.2, -0.04, 0.12).map((px) => ({
      box: [0.024, 0.24, 0.026],
      color: darkWood,
      pos: [px, 0.15, -0.055],
    })),
    {
      box: [0.38, 0.024, 0.022],
      color: timber,
      pos: [-0.04, 0.2, -0.045],
      surface: "wood",
    },

    // 3. Паровой рельсовый экскаватор Steam Shovel XIX века (справа-сзади)
    {
      prefab: "narrowGaugeTrack",
      props: {
        x: exX,
        baseY: 0.03,
        zStart: -0.22,
        zEnd: 0.06,
        gauge: 0.16,
        sleeperStep: 0.055,
      },
    },
    // Поворотная клёпаная платформа экскаватора
    {
      box: [0.22, 0.035, 0.24],
      color: iron,
      pos: [exX, 0.072, exZ],
      surface: "riveted_iron",
    },
    // Деревянно-железный машинный кузов и вертикальный паровой котёл с трубой
    {
      box: [0.18, 0.15, 0.18],
      color: timber,
      pos: [exX, 0.165, exZ + 0.02],
      surface: "wood",
    },
    {
      roof: [0.2, 0.045, 0.2],
      color: steel,
      pos: [exX, 0.24, exZ + 0.02],
      surface: "slate_roof",
    },
    {
      cyl: [0.048, 0.054, 0.22, 12],
      color: steel,
      pos: [exX + 0.04, 0.2, exZ - 0.05],
    },
    {
      box: [0.046, 0.046, 0.018],
      color: fireOrange,
      emissive: fireGold,
      pos: [exX + 0.04, 0.12, exZ + 0.005],
    },
    {
      cyl: [0.02, 0.024, 0.3, 10],
      color: iron,
      pos: [exX + 0.04, 0.46, exZ - 0.05],
    },
    {
      cyl: [0.034, 0.024, 0.026, 12],
      color: brass,
      pos: [exX + 0.04, 0.62, exZ - 0.05],
    },
    {
      cyl: [0.024, 0.024, 0.006, 12],
      color: 0x090d16,
      pos: [exX + 0.04, 0.636, exZ - 0.05],
    },
    // Клёпаный ковш экскаватора с зубьями, врезанный в кварцевый уступ
    {
      box: [0.085, 0.075, 0.095],
      color: iron,
      pos: [0.02, 0.17, -0.11],
      rot: [0, 0.35, -0.35],
    },
    {
      box: [0.065, 0.03, 0.075],
      color: quartzPure,
      pos: [0.02, 0.205, -0.11],
      rot: [0, 0.35, -0.35],
    },

    // 4. Эстакада промывки и просеивания кварца с отстойником (слева спереди)
    ...Array.of(-0.33, -0.11).flatMap((px) =>
      Array.of(0.12, 0.32).map((pz) => ({
        box: [0.026, 0.24, 0.026],
        color: darkWood,
        pos: [px, 0.15, pz],
      })),
    ),
    {
      box: [0.26, 0.022, 0.24],
      color: timber,
      pos: [washX, 0.26, washZ],
      surface: "wood",
    },
    // Водоподающий деревянный лоток промывки и отстойник воды
    {
      box: [0.075, 0.02, 0.24],
      color: timber,
      pos: [-0.32, 0.33, 0.05],
      rot: [0.28, 0, 0],
    },
    {
      box: [0.045, 0.014, 0.23],
      color: waterBlue,
      pos: [-0.32, 0.342, 0.05],
      rot: [0.28, 0, 0],
    },
    // Конус чистого промытого белого кварцевого песка под грохотом
    {
      box: [0.22, 0.07, 0.16],
      color: quartzPale,
      pos: [washX, 0.065, washZ + 0.03],
      surface: "soil",
    },
    {
      box: [0.14, 0.045, 0.11],
      color: quartzPure,
      pos: [washX, 0.115, washZ + 0.03],
      surface: "soil",
    },

    // 5. Узкоколейный путь и опрокидная вагонетка-думпкар с кварцевым песком (справа спереди)
    {
      prefab: "narrowGaugeTrack",
      props: {
        x: 0.24,
        baseY: 0.03,
        zStart: 0.14,
        zEnd: 0.43,
        gauge: 0.12,
        sleeperStep: 0.055,
      },
    },
    {
      box: [0.16, 0.095, 0.19],
      color: steel,
      pos: [0.24, 0.112, 0.3],
      surface: "riveted_iron",
    },
    {
      box: [0.17, 0.014, 0.2],
      color: iron,
      pos: [0.24, 0.162, 0.3],
    },
    {
      box: [0.135, 0.045, 0.16],
      color: quartzPure,
      pos: [0.24, 0.185, 0.3],
      surface: "soil",
    },
    ...Array.of(0.164, 0.316).flatMap((wx) =>
      Array.of(0.235, 0.365).flatMap((wz) =>
        Array.of(
          {
            cyl: [0.025, 0.025, 0.016, 10],
            color: iron,
            pos: [wx, 0.065, wz],
            rot: [0, 0, Math.PI / 2],
          },
          {
            cyl: [0.01, 0.01, 0.022, 8],
            color: brass,
            pos: [wx, 0.065, wz],
            rot: [0, 0, Math.PI / 2],
          },
        ),
      ),
    ),
  );

  const m = buildBlueprintGroup(items);

  // Точная стыковка А-образной рамы, стрелы и рукояти парового экскаватора Steam Shovel
  m.add(
    createBeamBetween(
      exX - 0.04,
      0.09,
      exZ - 0.08,
      exX - 0.02,
      0.44,
      exZ - 0.02,
      0.022,
      iron,
    ),
    createBeamBetween(
      exX + 0.04,
      0.09,
      exZ + 0.06,
      exX - 0.02,
      0.44,
      exZ - 0.02,
      0.022,
      iron,
    ),
    createBeamBetween(
      exX - 0.04,
      0.12,
      exZ - 0.08,
      0.03,
      0.36,
      -0.11,
      0.028,
      steel,
    ),
    createBeamBetween(
      exX - 0.02,
      0.44,
      exZ - 0.02,
      0.03,
      0.36,
      -0.11,
      0.01,
      brass,
    ),
    createBeamBetween(0.09, 0.31, -0.1, 0.02, 0.17, -0.11, 0.022, timber),
  );

  // Живая анимация: вращающийся цилиндрический барабанный грохот (сито) на промывочной эстакаде (ось X)
  const indRotor = new THREE.Group();
  indRotor.position.set(washX, 0.32, washZ);

  const drum = cyl(0.048, 0.048, 0.17, 14, brass, 0, 0, 0);
  drum.rotation.z = Math.PI / 2;
  indRotor.add(drum);

  for (const ox of Array.of(-0.075, 0, 0.075)) {
    const hoop = cyl(0.053, 0.053, 0.012, 14, iron, ox, 0, 0);
    hoop.rotation.z = Math.PI / 2;
    indRotor.add(hoop);
  }
  const axle = cyl(0.012, 0.012, 0.23, 8, steel, 0, 0, 0);
  axle.rotation.z = Math.PI / 2;
  indRotor.add(axle);

  m.add(indRotor);

  return { group: m, rotor: indRotor };
}

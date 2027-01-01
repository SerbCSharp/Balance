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

export function buildSteamQuarry() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const rockDark = 0x9c968b;
  const rockMid = 0xb3ada1;
  const rockLight = 0xc8c2b8;
  const cutStone = 0xe2e8f0;
  const slate = 0x475569;
  const iron = 0x334155;
  const steel = 0x475569;
  const brass = 0xd97706;
  const oakWood = 0x78350f;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  const craneX = 0.06;
  const craneZ = 0.0;
  const mastX = craneX - 0.02;
  const mastZ = craneZ;
  const loadX = craneX - 0.16;
  const loadZ = craneZ + 0.14;

  const crushX = -0.25;
  const crushZ = 0.25;

  const items = Array.of(
    // 1. Щебёночно-каменная площадка парового карьера (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: 0x8c857b,
      pos: [0, 0.015, 0],
      surface: "soil",
    },

    // 2. Ступенчатый известняково-мраморный массив в единой породе с I–II эпохами
    {
      box: [0.84, 0.34, 0.22],
      color: rockMid,
      pos: [0, 0.2, -0.31],
      surface: "soil",
    },
    {
      box: [0.58, 0.24, 0.16],
      color: rockLight,
      pos: [-0.1, 0.49, -0.33],
      surface: "soil",
    },
    {
      box: [0.34, 0.16, 0.12],
      color: rockDark,
      pos: [-0.19, 0.69, -0.345],
      surface: "soil",
    },

    // Боковые скальные крылья с нахлёстом вглубь заднего уступа
    {
      box: [0.21, 0.26, 0.22],
      color: rockDark,
      pos: [-0.305, 0.16, -0.12],
      surface: "soil",
    },
    {
      box: [0.15, 0.15, 0.16],
      color: rockMid,
      pos: [-0.315, 0.365, -0.15],
      surface: "soil",
    },
    {
      box: [0.21, 0.22, 0.2],
      color: rockLight,
      pos: [0.305, 0.14, -0.13],
      surface: "soil",
    },

    // Отколотый взрывом уступ светлого камня и шпуры закладки пороха
    {
      box: [0.34, 0.16, 0.13],
      color: cutStone,
      pos: [-0.03, 0.11, -0.155],
      surface: "soil",
    },
    ...Array.of(-0.13, -0.03, 0.07).map((sx) => ({
      cyl: [0.01, 0.01, 0.04, 8],
      color: 0x1e293b,
      pos: [sx, 0.2, -0.155],
    })),

    // 3. Паровой деррик-кран на клёпаной платформе с вертикальным котлом (по центру)
    {
      box: [0.24, 0.045, 0.24],
      color: iron,
      pos: [craneX, 0.052, craneZ],
      surface: "riveted_iron",
    },
    // Вертикальный паровой котёл лебёдки крана с топкой и трубой
    {
      cyl: [0.056, 0.062, 0.28, 12],
      color: steel,
      pos: [craneX + 0.065, 0.21, craneZ - 0.045],
    },
    {
      box: [0.055, 0.055, 0.02],
      color: fireOrange,
      emissive: fireGold,
      pos: [craneX + 0.065, 0.12, craneZ + 0.015],
    },
    ...Array.of(0.14, 0.28).map((hy) => ({
      cyl: [0.064, 0.064, 0.012, 12],
      color: brass,
      pos: [craneX + 0.065, hy, craneZ - 0.045],
    })),
    {
      cyl: [0.022, 0.026, 0.34, 10],
      color: iron,
      pos: [craneX + 0.065, 0.52, craneZ - 0.045],
    },
    {
      cyl: [0.038, 0.026, 0.028, 12],
      color: brass,
      pos: [craneX + 0.065, 0.698, craneZ - 0.045],
    },
    {
      cyl: [0.028, 0.028, 0.006, 12],
      color: 0x090d16,
      pos: [craneX + 0.065, 0.715, craneZ - 0.045],
    },

    // Стальная мачта крана, трос и подвешенный каменный блок
    {
      box: [0.042, 0.66, 0.042],
      color: iron,
      pos: [mastX, 0.4, mastZ],
    },
    {
      box: [0.01, 0.34, 0.01],
      color: iron,
      pos: [loadX, 0.52, loadZ],
    },
    {
      box: [0.135, 0.1, 0.115],
      color: cutStone,
      pos: [loadX, 0.3, loadZ],
      surface: "soil",
    },
    {
      box: [0.145, 0.014, 0.125],
      color: iron,
      pos: [loadX, 0.3, loadZ],
    },

    // 4. Щёковая камнедробилка Блейка с бункером щебня (слева спереди)
    {
      box: [0.22, 0.13, 0.18],
      color: iron,
      pos: [crushX, 0.095, crushZ],
      surface: "riveted_iron",
    },
    {
      box: [0.16, 0.075, 0.14],
      color: steel,
      pos: [crushX, 0.195, crushZ],
    },
    {
      box: [0.13, 0.02, 0.11],
      color: rockLight,
      pos: [crushX, 0.235, crushZ],
    },
    {
      box: [0.16, 0.045, 0.12],
      color: cutStone,
      pos: [crushX, 0.052, crushZ + 0.13],
      surface: "soil",
    },

    // 5. Кирпично-чугунный пороховой погреб / будка взрывников (справа, с чистым зазором от скалы)
    {
      box: [0.16, 0.18, 0.16],
      color: darkBrick,
      pos: [0.34, 0.12, 0.07],
      surface: "red_brick",
    },
    {
      roof: [0.19, 0.075, 0.19],
      color: slate,
      pos: [0.34, 0.21, 0.07],
      surface: "slate_roof",
    },
    {
      box: [0.08, 0.13, 0.02],
      color: iron,
      pos: [0.34, 0.095, 0.152],
      surface: "riveted_iron",
    },
    {
      prefab: "barrel",
      props: {
        x: 0.22,
        baseY: 0.03,
        z: 0.11,
        radius: 0.032,
        height: 0.075,
        woodColor: oakWood,
        hoopColor: brass,
      },
    },

    // 6. Узкоколейный рельсовый путь и клёпаная вагонетка с камнем (справа спереди)
    {
      prefab: "narrowGaugeTrack",
      props: {
        x: 0.27,
        baseY: 0.03,
        zStart: 0.19,
        zEnd: 0.43,
        gauge: 0.12,
        sleeperStep: 0.055,
      },
    },
    {
      box: [0.16, 0.095, 0.19],
      color: steel,
      pos: [0.27, 0.112, 0.315],
      surface: "riveted_iron",
    },
    {
      box: [0.17, 0.014, 0.2],
      color: iron,
      pos: [0.27, 0.162, 0.315],
    },
    {
      box: [0.135, 0.045, 0.16],
      color: cutStone,
      pos: [0.27, 0.185, 0.315],
      surface: "soil",
    },
    ...Array.of(0.194, 0.346).flatMap((wx) =>
      Array.of(0.25, 0.38).flatMap((wz) =>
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

  // Точная стыковка стрелы, оранжевой укосины и заднего подкоса парового крана без зазоров
  m.add(
    createBeamBetween(
      mastX,
      0.69,
      mastZ,
      loadX - 0.015,
      0.69,
      loadZ + 0.015,
      0.032,
      steel,
    ),
    createBeamBetween(
      mastX,
      0.51,
      mastZ,
      (mastX + loadX) / 2 - 0.01,
      0.69,
      (mastZ + loadZ) / 2 + 0.01,
      0.022,
      brass,
    ),
    createBeamBetween(
      craneX + 0.08,
      0.075,
      craneZ - 0.09,
      mastX,
      0.52,
      mastZ,
      0.026,
      steel,
    ),
  );

  // Живая анимация: чугунный маховик камнедробилки Блейка на левом торце (ось X)
  const indRotor = new THREE.Group();
  indRotor.position.set(crushX - 0.125, 0.125, crushZ);
  const flyRim = cyl(0.088, 0.088, 0.02, 16, iron, 0, 0, 0);
  flyRim.rotation.z = Math.PI / 2;
  indRotor.add(flyRim);
  const flyHub = cyl(0.024, 0.024, 0.032, 10, brass, 0, 0, 0);
  flyHub.rotation.z = Math.PI / 2;
  indRotor.add(flyHub);
  indRotor.add(box(0.014, 0.16, 0.016, steel, 0, 0, 0));
  indRotor.add(box(0.014, 0.016, 0.16, steel, 0, 0, 0));
  m.add(indRotor);

  return { group: m, rotor: indRotor };
}

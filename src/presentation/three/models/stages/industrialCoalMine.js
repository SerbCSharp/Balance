import * as THREE from "three";
import { box, cyl, cone } from "../../meshPrimitives.js";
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

export function buildIndustrialCoalMine() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const trim = 0xcbd5e1;
  const slate = 0x475569;
  const iron = 0x2d3748;
  const steel = 0x475569;
  const brass = 0xd97706;
  const coalBlack = 0x18181b;
  const coalGloss = 0x27272a;
  const spoilGray = 0x6b7280;
  const spoilDark = 0x525866;

  // Координаты главных зон равнинной угольной копи
  const shaftX = -0.22;
  const shaftZ = -0.14;
  const wheelY = 0.82;

  const engineX = 0.16;
  const engineZ = -0.21;
  const engineW = 0.36;
  const engineD = 0.34;
  const engineFrontZ = engineZ + engineD / 2;
  const engineBackZ = engineZ - engineD / 2;

  const fanX = 0.28;
  const fanZ = 0.11;

  const items = Array.of(
    // 1. Ровный угольно-гравийный шахтный двор (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: 0x68655e,
      pos: [0, 0.015, 0],
      surface: "soil",
    },

    // 2. Конусообразный террикон пустой породы в правом дальнем углу
    {
      cone: [0.16, 0.26, 12],
      color: spoilGray,
      pos: [0.3, 0.16, -0.3],
    },
    {
      cone: [0.11, 0.14, 12],
      color: spoilDark,
      pos: [0.32, 0.28, -0.32],
    },

    // 3. Кирпичное здание паровой подъёмной машины и котельной (справа-сзади)
    {
      prefab: "industrialHall",
      props: {
        w: engineW,
        h: 0.38,
        d: engineD,
        x: engineX,
        y: 0.03,
        z: engineZ,
        plinthH: 0.05,
        baysX: 2,
        wallColor: brick,
        pilasterColor: darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },
    {
      prefab: "clerestoryRoof",
      props: {
        w: engineW + 0.05,
        h: 0.16,
        d: engineD + 0.05,
        x: engineX,
        y: 0.426,
        z: engineZ,
        roofColor: slate,
        monitorColor: iron,
      },
    },
    {
      prefab: "industrialWindow",
      props: {
        x: engineX,
        y: 0.24,
        z: engineFrontZ + 0.004,
        w: 0.14,
        h: 0.18,
        cols: 3,
        rows: 3,
      },
    },
    {
      prefab: "industrialWindow",
      props: {
        x: engineX - 0.04,
        y: 0.25,
        z: engineBackZ - 0.004,
        w: 0.13,
        h: 0.15,
        rotY: Math.PI,
        cols: 3,
        rows: 3,
      },
    },

    // Высокая кирпичная труба котельной шахты (за машинным залом)
    {
      prefab: "industrialChimney",
      props: {
        x: 0.34,
        baseY: 0.03,
        z: -0.34,
        pedestalW: 0.13,
        pedestalH: 0.22,
        shaftH: 0.64,
        rBottom: 0.052,
        rTop: 0.038,
        brickColor: brick,
        darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },

    // 4. Надшахтный кирпично-каменный портал вертикального ствола и высокий копёр (слева-сзади)
    {
      box: [0.3, 0.34, 0.28],
      color: darkBrick,
      pos: [shaftX, 0.2, shaftZ],
      surface: "red_brick",
    },
    {
      box: [0.32, 0.024, 0.3],
      color: trim,
      pos: [shaftX, 0.382, shaftZ],
    },
    {
      box: [0.18, 0.24, 0.03],
      color: 0x090d16,
      pos: [shaftX, 0.15, shaftZ + 0.136],
    },
    {
      box: [0.04, 0.048, 0.04],
      color: 0xfef08a,
      emissive: 0xf59e0b,
      pos: [shaftX, 0.325, shaftZ + 0.15],
    },

    // Четыре вертикальные ферменные колонны высокого копра и верхняя рама шкива
    ...Array.of(shaftX - 0.11, shaftX + 0.11).flatMap((cx) =>
      Array.of(shaftZ - 0.1, shaftZ + 0.1).map((cz) => ({
        box: [0.028, 0.52, 0.028],
        color: iron,
        pos: [cx, 0.65, cz],
      })),
    ),
    ...Array.of(0.62, 0.9).map((ry) => ({
      box: [0.26, 0.024, 0.24],
      color: steel,
      pos: [shaftX, ry, shaftZ],
    })),
    {
      roof: [0.3, 0.095, 0.28],
      color: slate,
      pos: [shaftX, 0.912, shaftZ],
      surface: "slate_roof",
    },

    // 5. Крытая сортировочная галерея — угольный грохот (слева от ствола к бункеру)
    {
      box: [0.22, 0.16, 0.24],
      color: steel,
      pos: [-0.26, 0.26, 0.12],
      surface: "riveted_iron",
    },
    {
      roof: [0.25, 0.085, 0.27],
      color: slate,
      pos: [-0.26, 0.34, 0.12],
      surface: "slate_roof",
    },
    ...Array.of(-0.35, -0.17).flatMap((gx) =>
      Array.of(0.02, 0.22).map((gz) => ({
        box: [0.024, 0.15, 0.024],
        color: iron,
        pos: [gx, 0.105, gz],
      })),
    ),
    // Наклонный сортировочный жёлоб-сито из галереи в угольный закром
    {
      box: [0.12, 0.02, 0.15],
      color: brass,
      pos: [-0.26, 0.15, 0.23],
      rot: [0.58, 0, 0],
    },

    // 6. Мощный центробежный рудничный вентилятор Гибаля для откачки метана (справа по центру)
    {
      box: [0.22, 0.05, 0.22],
      color: trim,
      pos: [fanX, 0.055, fanZ],
    },
    {
      cyl: [0.115, 0.115, 0.075, 18],
      color: iron,
      pos: [fanX, 0.175, fanZ],
      rot: [0, 0, Math.PI / 2],
    },
    {
      cyl: [0.05, 0.05, 0.095, 12],
      color: brass,
      pos: [fanX, 0.175, fanZ],
      rot: [0, 0, Math.PI / 2],
    },
    // Вытяжной раструб-диффузор вентилятора вверх и воздуховод из вентиляционного шурфа
    {
      box: [0.08, 0.18, 0.09],
      color: steel,
      pos: [fanX, 0.29, fanZ - 0.04],
    },
    {
      box: [0.14, 0.14, 0.12],
      color: darkBrick,
      pos: [fanX - 0.14, 0.1, fanZ],
      surface: "red_brick",
    },

    // 7. Клёпаный бункер-закром с сортированным антрацитом (слева спереди)
    {
      prefab: "coalBunker",
      props: {
        x: -0.26,
        baseY: 0.03,
        z: 0.32,
        w: 0.26,
        d: 0.18,
        wallColor: steel,
        coalColor: coalBlack,
        glossColor: coalGloss,
      },
    },

    // 8. Узкоколейный путь погрузки и угольная вагонетка с латунными буксами (по центру спереди)
    {
      prefab: "narrowGaugeTrack",
      props: {
        x: 0.03,
        baseY: 0.03,
        zStart: 0.04,
        zEnd: 0.42,
        gauge: 0.12,
        sleeperStep: 0.055,
      },
    },
    {
      box: [0.16, 0.1, 0.19],
      color: steel,
      pos: [0.03, 0.115, 0.28],
      surface: "riveted_iron",
    },
    {
      box: [0.17, 0.014, 0.2],
      color: iron,
      pos: [0.03, 0.168, 0.28],
    },
    {
      box: [0.135, 0.048, 0.16],
      color: coalBlack,
      pos: [0.03, 0.19, 0.28],
    },
    {
      box: [0.09, 0.036, 0.11],
      color: coalGloss,
      pos: [0.03, 0.22, 0.28],
    },
    ...Array.of(0.03 - 0.076, 0.03 + 0.076).flatMap((wx) =>
      Array.of(0.215, 0.345).flatMap((wz) =>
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

  // Точные укосы-подпоры копра и тяговые стальные канаты к машинному залу справа
  m.add(
    createBeamBetween(
      0.02,
      0.36,
      shaftZ - 0.06,
      shaftX,
      0.84,
      shaftZ,
      0.032,
      iron,
    ),
    createBeamBetween(
      0.02,
      0.36,
      shaftZ + 0.06,
      shaftX,
      0.84,
      shaftZ,
      0.032,
      iron,
    ),
    createBeamBetween(
      0.01,
      0.34,
      shaftZ - 0.04,
      shaftX,
      wheelY,
      shaftZ - 0.04,
      0.006,
      trim,
    ),
    createBeamBetween(
      0.01,
      0.34,
      shaftZ + 0.04,
      shaftX,
      wheelY,
      shaftZ + 0.04,
      0.006,
      trim,
    ),
  );

  // Живая анимация: большой спицованный шкив копра с латунным ободом (ось X)
  const indRotor = new THREE.Group();
  indRotor.position.set(shaftX, wheelY, shaftZ);
  const wheelRim = cyl(0.118, 0.118, 0.024, 18, brass, 0, 0, 0);
  wheelRim.rotation.z = Math.PI / 2;
  indRotor.add(wheelRim);
  const wheelInner = cyl(0.104, 0.104, 0.026, 18, iron, 0, 0, 0);
  wheelInner.rotation.z = Math.PI / 2;
  indRotor.add(wheelInner);
  const hub = cyl(0.028, 0.028, 0.044, 10, brass, 0, 0, 0);
  hub.rotation.z = Math.PI / 2;
  indRotor.add(hub);
  indRotor.add(box(0.026, 0.215, 0.016, steel, 0, 0, 0));
  indRotor.add(box(0.026, 0.016, 0.215, steel, 0, 0, 0));
  m.add(indRotor);

  return { group: m, rotor: indRotor };
}

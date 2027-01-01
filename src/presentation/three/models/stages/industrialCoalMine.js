import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildIndustrialCoalMine() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x475569;
  const trim = 0xcbd5e1;
  const slate = 0x475569;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const brass = 0xd97706;
  const coalBlack = 0x18181b;
  const coalGloss = 0x27272a;
  const darkWood = 0x451a03;

  // Координаты главных зон шахтного двора
  const engineX = -0.22;
  const engineZ = -0.17;
  const engineW = 0.36;
  const engineD = 0.38;
  const engineFrontZ = engineZ + engineD / 2;
  const engineBackZ = engineZ - engineD / 2;

  const shaftX = 0.1;
  const shaftZ = -0.04;
  const wheelY = 0.72;

  const items = Array.of(
    // 1. Угольно-каменная площадка шахтного двора (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: 0x3f3f46,
      pos: [0, 0.015, 0],
      surface: "stone",
    },

    // 2. Угольный уступ и выход пласта антрацита (справа-сзади)
    {
      box: [0.34, 0.38, 0.38],
      color: 0x334155,
      pos: [0.27, 0.22, -0.22],
      surface: "stone",
    },
    {
      box: [0.26, 0.24, 0.28],
      color: stone,
      pos: [0.29, 0.52, -0.25],
      surface: "stone",
    },
    {
      box: [0.16, 0.22, 0.045],
      color: coalBlack,
      pos: [0.31, 0.18, -0.025],
    },
    {
      box: [0.11, 0.14, 0.045],
      color: coalGloss,
      pos: [0.32, 0.42, -0.105],
    },

    // 3. Кирпичное здание паровой подъёмной машины (слева-сзади)
    {
      prefab: "industrialHall",
      props: {
        w: engineW,
        h: 0.42,
        d: engineD,
        x: engineX,
        y: 0.03,
        z: engineZ,
        plinthH: 0.055,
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
        w: engineW + 0.06,
        h: 0.18,
        d: engineD + 0.05,
        x: engineX,
        y: 0.466,
        z: engineZ,
        roofColor: slate,
        monitorColor: iron,
      },
    },

    // Окна машинного зала спереди, сзади и на левом торце
    {
      prefab: "industrialWindow",
      props: {
        x: engineX - 0.07,
        y: 0.26,
        z: engineFrontZ + 0.004,
        w: 0.11,
        h: 0.2,
        cols: 3,
        rows: 3,
      },
    },
    {
      prefab: "industrialWindow",
      props: {
        x: engineX,
        y: 0.28,
        z: engineBackZ - 0.004,
        w: 0.14,
        h: 0.16,
        rotY: Math.PI,
        cols: 3,
        rows: 3,
      },
    },
    {
      prefab: "industrialWindow",
      props: {
        x: engineX - engineW / 2 - 0.004,
        y: 0.28,
        z: engineZ,
        w: 0.13,
        h: 0.16,
        rotY: -Math.PI / 2,
        cols: 3,
        rows: 3,
      },
    },

    // Высокая кирпичная дымовая труба котельной шахты (в левом дальнем углу)
    {
      prefab: "industrialChimney",
      props: {
        x: -0.36,
        baseY: 0.03,
        z: -0.34,
        pedestalW: 0.14,
        pedestalH: 0.24,
        shaftH: 0.62,
        rBottom: 0.056,
        rTop: 0.04,
        brickColor: brick,
        darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },

    // 4. Надшахтный кирпично-каменный портал ствола и стальной копёр (по центру)
    {
      box: [0.3, 0.3, 0.24],
      color: darkBrick,
      pos: [shaftX, 0.18, shaftZ],
      surface: "red_brick",
    },
    {
      box: [0.32, 0.024, 0.26],
      color: trim,
      pos: [shaftX, 0.342, shaftZ],
    },
    // Тёмный проём шахтного ствола с клетью и шахтёрским фонарём
    {
      box: [0.18, 0.24, 0.03],
      color: 0x090d16,
      pos: [shaftX, 0.15, shaftZ + 0.115],
    },
    {
      box: [0.21, 0.022, 0.036],
      color: trim,
      pos: [shaftX, 0.28, shaftZ + 0.115],
    },
    {
      box: [0.042, 0.05, 0.042],
      color: 0xfef08a,
      emissive: 0xf59e0b,
      pos: [shaftX, 0.315, shaftZ + 0.13],
    },

    // Четыре вертикальные ферменные колонны копра и верхняя площадка шкива
    ...Array.of(shaftX - 0.12, shaftX + 0.12).flatMap((cx) =>
      Array.of(shaftZ - 0.09, shaftZ + 0.09).map((cz) => ({
        box: [0.028, 0.46, 0.028],
        color: iron,
        pos: [cx, 0.58, cz],
      })),
    ),
    // Поперечные распорки копра
    ...Array.of(0.54, 0.8).map((ry) => ({
      box: [0.27, 0.024, 0.21],
      color: steel,
      pos: [shaftX, ry, shaftZ],
    })),
    {
      roof: [0.31, 0.1, 0.25],
      color: slate,
      pos: [shaftX, 0.812, shaftZ],
      surface: "slate_roof",
    },

    // Наклонный стальной укос-подпора копра (идёт в сторону машинного зала)
    {
      box: [0.032, 0.56, 0.032],
      color: iron,
      pos: [-0.04, 0.56, shaftZ - 0.05],
      rot: [0.18, 0, -0.44],
    },
    // Тяговые стальные канаты от шкива копра к подъёмной лебёдке машинного зала
    ...Array.of(-0.07, -0.01).map((cz) => ({
      cyl: [0.005, 0.005, 0.44, 6],
      color: trim,
      pos: [-0.06, 0.54, cz],
      rot: [0.22, 0, -0.68],
    })),

    // 5. Сортировочный навес-эстакада у правого борта ствола
    {
      box: [0.2, 0.18, 0.18],
      color: steel,
      pos: [0.32, 0.12, 0.12],
      surface: "riveted_iron",
    },
    {
      roof: [0.23, 0.08, 0.21],
      color: slate,
      pos: [0.32, 0.21, 0.12],
      surface: "slate_roof",
    },

    // 6. Узкоколейный рельсовый путь откатки и клёпаная вагонетка с антрацитом (спереди)
    {
      prefab: "narrowGaugeTrack",
      props: {
        x: shaftX,
        baseY: 0.03,
        zStart: 0.09,
        zEnd: 0.42,
        gauge: 0.12,
        sleeperStep: 0.06,
      },
    },
    // Рудничная вагонетка с чугунными колёсами и горкой блестящего угля
    {
      box: [0.165, 0.105, 0.2],
      color: steel,
      pos: [shaftX, 0.118, 0.29],
      surface: "riveted_iron",
    },
    {
      box: [0.176, 0.014, 0.21],
      color: iron,
      pos: [shaftX, 0.172, 0.29],
    },
    {
      box: [0.14, 0.048, 0.165],
      color: coalBlack,
      pos: [shaftX, 0.195, 0.29],
    },
    {
      box: [0.095, 0.036, 0.11],
      color: coalGloss,
      pos: [shaftX, 0.226, 0.29],
    },
    ...Array.of(shaftX - 0.072, shaftX + 0.072).flatMap((wx) =>
      Array.of(0.225, 0.355).map((wz) => ({
        cyl: [0.026, 0.026, 0.018, 10],
        color: iron,
        pos: [wx, 0.068, wz],
        rot: [0, 0, Math.PI / 2],
      })),
    ),

    // 7. Клёпаный бункер-закром с добытым каменным углём (слева спереди)
    {
      prefab: "coalBunker",
      props: {
        x: -0.26,
        baseY: 0.03,
        z: 0.29,
        w: 0.26,
        d: 0.2,
        wallColor: steel,
        coalColor: coalBlack,
        glossColor: coalGloss,
      },
    },
    // Стойка с рудничными инструментами и лампой у закрома
    {
      box: [0.016, 0.18, 0.016],
      color: darkWood,
      pos: [-0.08, 0.12, 0.22],
      rot: [0, 0, 0.22],
    },
    {
      box: [0.065, 0.014, 0.014],
      color: iron,
      pos: [-0.1, 0.2, 0.22],
      rot: [0, 0, 0.22],
    },
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация: большой спицованный шкив копра с латунным ободом (ось X)
  const indRotor = new THREE.Group();
  indRotor.position.set(shaftX, wheelY, shaftZ);
  const wheelRim = cyl(0.115, 0.115, 0.024, 18, brass, 0, 0, 0);
  wheelRim.rotation.z = Math.PI / 2;
  indRotor.add(wheelRim);
  const wheelInner = cyl(0.102, 0.102, 0.026, 18, iron, 0, 0, 0);
  wheelInner.rotation.z = Math.PI / 2;
  indRotor.add(wheelInner);
  const hub = cyl(0.028, 0.028, 0.044, 10, brass, 0, 0, 0);
  hub.rotation.z = Math.PI / 2;
  indRotor.add(hub);
  indRotor.add(box(0.026, 0.21, 0.016, steel, 0, 0, 0));
  indRotor.add(box(0.026, 0.016, 0.21, steel, 0, 0, 0));
  m.add(indRotor);

  return { group: m, rotor: indRotor };
}

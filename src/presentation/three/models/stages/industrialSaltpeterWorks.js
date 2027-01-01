import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildIndustrialSaltpeterWorks() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x475569;
  const trim = 0xcbd5e1;
  const slate = 0x475569;
  const iron = 0x2d3748;
  const steel = 0x475569;
  const brass = 0xd97706;
  const timber = 0x78350f;
  const darkWood = 0x451a03;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const saltWhite = 0xffffff;
  const saltCream = 0xfef3c7;
  const brineCyan = 0x38bdf8;

  // Кристаллизационный и сушильный амбар с жалюзийным фонарём (слева-сзади)
  const barnX = -0.21;
  const barnZ = -0.17;
  const barnW = 0.4;
  const barnD = 0.42;
  const barnFrontZ = barnZ + barnD / 2;
  const barnBackZ = barnZ - barnD / 2;
  const barnLeftX = barnX - barnW / 2;

  // Кирпичная выпарная печь с двумя клёпаными варочными сковородами (справа-сзади)
  const panX = 0.16;
  const panZ = -0.15;

  const items = Array.of(
    // 1. Булыжно-каменная площадка селитряного завода (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: stone,
      pos: [0, 0.015, 0],
      surface: "cobblestone",
    },

    // 2. Кирпично-деревянный кристаллизационный амбар с жалюзийным проветриванием (слева-сзади)
    {
      prefab: "industrialHall",
      props: {
        w: barnW,
        h: 0.38,
        d: barnD,
        x: barnX,
        y: 0.03,
        z: barnZ,
        plinthH: 0.055,
        baysX: 2,
        wallColor: brick,
        pilasterColor: darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },
    // Деревянный проветриваемый ярус сушки кристаллов под двускатной фальцевой кровлей
    {
      box: [barnW - 0.02, 0.1, barnD - 0.02],
      color: timber,
      pos: [barnX, 0.465, barnZ],
      surface: "wood",
    },
    {
      roof: [barnW + 0.06, 0.17, barnD + 0.05],
      color: slate,
      pos: [barnX, 0.515, barnZ],
      surface: "slate_roof",
    },

    // Окованные ворота амбара спереди и заводские окна сзади и слева
    {
      box: [0.15, 0.21, 0.024],
      color: darkWood,
      pos: [barnX, 0.195, barnFrontZ + 0.004],
      surface: "wood",
    },
    {
      box: [0.01, 0.212, 0.028],
      color: iron,
      pos: [barnX, 0.195, barnFrontZ + 0.006],
    },
    {
      box: [0.17, 0.018, 0.032],
      color: trim,
      pos: [barnX, 0.308, barnFrontZ + 0.006],
    },
    ...Array.of(barnX - 0.09, barnX + 0.09).map((wx) => ({
      prefab: "industrialWindow",
      props: {
        x: wx,
        y: 0.25,
        z: barnBackZ - 0.004,
        w: 0.1,
        h: 0.15,
        rotY: Math.PI,
        cols: 2,
        rows: 3,
      },
    })),
    ...Array.of(barnZ - 0.1, barnZ + 0.1).map((wz) => ({
      prefab: "industrialWindow",
      props: {
        x: barnLeftX - 0.004,
        y: 0.25,
        z: wz,
        w: 0.1,
        h: 0.15,
        rotY: -Math.PI / 2,
        cols: 2,
        rows: 3,
      },
    })),

    // 3. Кирпичная выпарная печь с двумя клёпаными варочными чанами-сковородами (справа-сзади)
    {
      box: [0.26, 0.16, 0.42],
      color: brick,
      pos: [panX, 0.11, panZ],
      surface: "red_brick",
    },
    {
      box: [0.28, 0.018, 0.44],
      color: trim,
      pos: [panX, 0.198, panZ],
    },
    // Пылающая топка выпарной печи спереди
    {
      box: [0.1, 0.085, 0.024],
      color: fireOrange,
      emissive: fireGold,
      pos: [panX, 0.095, panZ + 0.212],
    },
    // Две круглые клёпаные выпарные сковороды с кипящим щелочным раствором наверху печи
    ...Array.of(panZ - 0.1, panZ + 0.1).flatMap((cz) =>
      Array.of(
        {
          cyl: [0.095, 0.09, 0.075, 16],
          color: iron,
          pos: [panX, 0.24, cz],
        },
        {
          cyl: [0.098, 0.098, 0.012, 16],
          color: brass,
          pos: [panX, 0.275, cz],
        },
        {
          cyl: [0.086, 0.086, 0.01, 16],
          color: brineCyan,
          pos: [panX, 0.28, cz],
        },
      ),
    ),

    // 4. Высокая кирпичная дымовая труба выпарной печи (в правом дальнем углу)
    {
      prefab: "industrialChimney",
      props: {
        x: 0.35,
        baseY: 0.03,
        z: -0.33,
        pedestalW: 0.13,
        pedestalH: 0.24,
        shaftH: 0.68,
        rBottom: 0.052,
        rTop: 0.038,
        brickColor: brick,
        darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },

    // 5. Угольный бункер для топки выпарных сковород (слева спереди)
    {
      prefab: "coalBunker",
      props: {
        x: -0.27,
        baseY: 0.03,
        z: 0.28,
        w: 0.24,
        d: 0.18,
        wallColor: steel,
        coalColor: 0x18181b,
        glossColor: 0x27272a,
      },
    },

    // 6. Деревянный помост со штабелем бочек и мешков очищенной калиевой селитры (справа спереди)
    {
      box: [0.34, 0.022, 0.2],
      color: darkWood,
      pos: [0.23, 0.041, 0.29],
      surface: "wood",
    },
    ...Array.of(
      Array.of(0.13, 0.24, saltWhite),
      Array.of(0.24, 0.24, saltCream),
      Array.of(0.13, 0.34, saltCream),
      Array.of(0.24, 0.34, saltWhite),
    ).map(([bx, bz, col]) => ({
      prefab: "barrel",
      props: {
        x: bx,
        baseY: 0.052,
        z: bz,
        radius: 0.036,
        height: 0.095,
        woodColor: timber,
        hoopColor: iron,
        fillColor: col,
      },
    })),
    {
      box: [0.085, 0.075, 0.15],
      color: saltWhite,
      pos: [0.34, 0.09, 0.29],
    },
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация: центрифуга отжима и сушки кристаллов селитры с приводным маховиком (в центре спереди, ось X)
  const centX = -0.04;
  const centZ = 0.28;
  m.add(cyl(0.075, 0.082, 0.11, 14, steel, centX, 0.085, centZ));
  m.add(cyl(0.085, 0.085, 0.014, 14, brass, centX, 0.14, centZ));
  m.add(cyl(0.068, 0.068, 0.01, 14, saltWhite, centX, 0.144, centZ));

  const indRotor = new THREE.Group();
  indRotor.position.set(centX + 0.095, 0.13, centZ);
  const flyRim = cyl(0.078, 0.078, 0.016, 16, iron, 0, 0, 0);
  flyRim.rotation.z = Math.PI / 2;
  indRotor.add(flyRim);
  const flyHub = cyl(0.02, 0.02, 0.03, 10, brass, 0, 0, 0);
  flyHub.rotation.z = Math.PI / 2;
  indRotor.add(flyHub);
  indRotor.add(box(0.012, 0.14, 0.014, steel, 0, 0, 0));
  indRotor.add(box(0.012, 0.014, 0.14, steel, 0, 0, 0));
  m.add(indRotor);

  return { group: m, rotor: indRotor };
}

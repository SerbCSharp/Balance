import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildMedievalIronMine() {
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const plankTint = 0x9c8770;
  const rockDark = 0x525760;
  const rockMid = 0x676d78;
  const rockLight = 0x7d8491;
  const oreRust = 0x8c462b;
  const oreRich = 0xa85532;
  const oreBright = 0xc46b3b;
  const yardGravel = 0x5c5349;
  const iron = 0x262626;

  const portalX = 0.03;
  const portalZ = -0.11;
  const wX = portalX;
  const wY = 0.43;
  const wZ = portalZ + 0.06;
  const cartZ = 0.26;

  const items = Array.of(
    // 1. Каменисто-рудный двор выработки (верх на y = 0.036)
    {
      box: [0.88, 0.03, 0.88],
      color: rockMid,
      pos: [0, 0.015, 0],
      surface: "soil",
    },
    {
      box: [0.76, 0.01, 0.62],
      color: yardGravel,
      pos: [0, 0.034, 0.08],
      surface: "soil",
    },

    // 2. U-образный скальный массив с выходом железной жилы
    {
      box: [0.84, 0.42, 0.24],
      color: rockMid,
      pos: [0, 0.24, -0.3],
      surface: "soil",
    },
    {
      box: [0.6, 0.32, 0.2],
      color: rockLight,
      pos: [-0.1, 0.61, -0.32],
      surface: "soil",
    },
    {
      box: [0.36, 0.22, 0.16],
      color: rockDark,
      pos: [-0.18, 0.88, -0.34],
      surface: "soil",
    },

    // Левое и правое скальные крылья с прожилками бурого железняка
    {
      box: [0.22, 0.32, 0.26],
      color: rockDark,
      pos: [-0.31, 0.19, -0.05],
      surface: "soil",
    },
    {
      box: [0.16, 0.2, 0.2],
      color: rockMid,
      pos: [-0.32, 0.45, -0.08],
      surface: "soil",
    },
    {
      box: [0.14, 0.18, 0.03],
      color: oreRust,
      pos: [-0.31, 0.2, 0.085],
      surface: "soil",
    },

    {
      box: [0.22, 0.28, 0.24],
      color: rockLight,
      pos: [0.31, 0.17, -0.06],
      surface: "soil",
    },
    {
      box: [0.16, 0.18, 0.18],
      color: rockMid,
      pos: [0.3, 0.4, -0.09],
      surface: "soil",
    },
    {
      box: [0.14, 0.16, 0.03],
      color: oreRich,
      pos: [0.31, 0.18, 0.065],
      surface: "soil",
    },

    // Вентиляционный короб-шахта на правом уступе
    {
      box: [0.085, 0.3, 0.085],
      color: agedWood,
      pos: [0.22, 0.56, -0.28],
      surface: "wood",
    },
    { box: [0.11, 0.024, 0.11], color: darkWood, pos: [0.22, 0.72, -0.28] },

    // 3. Устье штольни с массивной дубовой крепью и рудничным фонарём
    {
      box: [0.38, 0.34, 0.14],
      color: rockDark,
      pos: [portalX, 0.2, portalZ],
      surface: "soil",
    },
    {
      box: [0.24, 0.24, 0.04],
      color: 0x171717,
      pos: [portalX, 0.15, portalZ + 0.065],
    },
    {
      box: [0.05, 0.29, 0.12],
      color: agedWood,
      pos: [portalX - 0.13, 0.175, portalZ + 0.06],
      surface: "wood",
    },
    {
      box: [0.05, 0.29, 0.12],
      color: agedWood,
      pos: [portalX + 0.13, 0.175, portalZ + 0.06],
      surface: "wood",
    },
    {
      box: [0.36, 0.05, 0.14],
      color: weatheredTimber,
      pos: [portalX, 0.335, portalZ + 0.06],
      surface: "wood",
    },
    {
      box: [0.036, 0.28, 0.036],
      color: darkWood,
      pos: [portalX - 0.175, 0.17, portalZ + 0.1],
      rot: [0, 0, -0.22],
    },
    {
      box: [0.036, 0.28, 0.036],
      color: darkWood,
      pos: [portalX + 0.175, 0.17, portalZ + 0.1],
      rot: [0, 0, 0.22],
    },
    {
      box: [0.044, 0.052, 0.044],
      color: 0xe8b86b,
      emissive: 0x8a5219,
      pos: [portalX, 0.275, portalZ + 0.115],
    },

    // Опоры горного ворота над шурфом
    { box: [0.026, 0.11, 0.026], color: darkWood, pos: [wX - 0.12, 0.4, wZ] },
    { box: [0.026, 0.11, 0.026], color: darkWood, pos: [wX + 0.12, 0.4, wZ] },

    // 4. Деревянные лежни и рудничная вагонетка («собака» / хунт) с богатой рудой
    ...Array.from({ length: 6 }, (_, i) => ({
      box: [0.22, 0.014, 0.022],
      color: darkWood,
      pos: [portalX, 0.042, 0.04 + i * 0.065],
    })),
    {
      box: [0.018, 0.018, 0.42],
      color: plankTint,
      pos: [portalX - 0.055, 0.056, 0.23],
      surface: "wood",
    },
    {
      box: [0.018, 0.018, 0.42],
      color: plankTint,
      pos: [portalX + 0.055, 0.056, 0.23],
      surface: "wood",
    },

    {
      box: [0.16, 0.105, 0.2],
      color: agedWood,
      pos: [portalX, 0.125, cartZ],
      surface: "wood",
    },
    {
      box: [0.172, 0.016, 0.212],
      color: iron,
      pos: [portalX, 0.17, cartZ],
    },
    {
      box: [0.13, 0.045, 0.16],
      color: oreRich,
      pos: [portalX, 0.195, cartZ],
      surface: "soil",
    },
    {
      box: [0.085, 0.035, 0.11],
      color: oreBright,
      pos: [portalX, 0.225, cartZ],
      surface: "soil",
    },
    ...Array.of(-0.075, 0.075).flatMap((dx) =>
      Array.of(cartZ - 0.065, cartZ + 0.065).map((dz) => ({
        cyl: [0.028, 0.028, 0.018, 10],
        color: iron,
        pos: [portalX + dx, 0.075, dz],
        rot: [0, 0, Math.PI / 2],
      })),
    ),

    // 5. Навес рудоразборщиков с тёсовой крышей (префаб timberCanopy), столом дробления и кадкой
    {
      prefab: "timberCanopy",
      props: {
        x: -0.28,
        z: 0.26,
        baseY: 0.04,
        postSpanX: 0.22,
        postSpanZ: 0.24,
        postH: 0.28,
        postSize: 0.028,
        roofSpanX: 0.28,
        roofHeight: 0.11,
        roofLengthZ: 0.3,
      },
    },
    {
      prefab: "workBench",
      props: {
        w: 0.18,
        h: 0.085,
        d: 0.17,
        x: -0.28,
        y: 0.082,
        z: 0.26,
        topColor: darkWood,
        topH: 0.014,
        overhang: 0.004,
      },
    },
    {
      box: [0.14, 0.055, 0.13],
      color: oreRust,
      pos: [-0.28, 0.145, 0.26],
      surface: "soil",
    },
    {
      box: [0.09, 0.04, 0.09],
      color: oreRich,
      pos: [-0.28, 0.185, 0.26],
      surface: "soil",
    },
    {
      prefab: "barrel",
      props: {
        x: -0.13,
        baseY: 0.036,
        z: 0.35,
        radius: 0.034,
        height: 0.082,
        woodColor: agedWood,
      },
    },

    // 6. Поленница дров для огневой проходки породы (справа спереди)
    {
      box: [0.2, 0.02, 0.16],
      color: darkWood,
      pos: [0.31, 0.05, 0.27],
      surface: "wood",
    },
    {
      prefab: "logPile",
      props: {
        length: 0.15,
        radius: 0.024,
        logs: Array.of(
          Array.of(0.25, 0.082, 0.27),
          Array.of(0.306, 0.082, 0.27),
          Array.of(0.362, 0.082, 0.27),
          Array.of(0.25, 0.128, 0.27),
          Array.of(0.306, 0.128, 0.27),
          Array.of(0.362, 0.128, 0.27),
        ),
      },
    },
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация: горный ворот (windlass) с вращающимся маховиком над шурфом
  const medRotor = new THREE.Group();
  medRotor.position.set(wX, wY, wZ);

  const drum = cyl(0.034, 0.034, 0.22, 12, agedWood, 0, 0, 0);
  drum.rotation.z = Math.PI / 2;
  medRotor.add(drum);

  const ropeCoil = cyl(0.04, 0.04, 0.1, 12, weatheredTimber, 0, 0, 0);
  ropeCoil.rotation.z = Math.PI / 2;
  medRotor.add(ropeCoil);

  const flyRim = cyl(0.085, 0.085, 0.016, 14, darkWood, 0.14, 0, 0);
  flyRim.rotation.z = Math.PI / 2;
  medRotor.add(flyRim);
  medRotor.add(box(0.018, 0.16, 0.016, agedWood, 0.14, 0, 0));
  medRotor.add(box(0.018, 0.016, 0.16, agedWood, 0.14, 0, 0));

  m.add(medRotor);

  return { group: m, rotor: medRotor };
}

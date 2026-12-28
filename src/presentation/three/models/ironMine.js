import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";

function buildMedievalIronMine() {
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

    // 5. Навес рудоразборщиков с тёсовой крышей, столом дробления и кадкой (слева спереди)
    ...Array.of(-0.39, -0.17).flatMap((dx) =>
      Array.of(0.14, 0.38).map((dz) => ({
        box: [0.028, 0.28, 0.028],
        color: darkWood,
        pos: [dx, 0.18, dz],
      })),
    ),
    {
      prefab: "timberRoof",
      props: {
        spanX: 0.28,
        height: 0.11,
        lengthZ: 0.3,
        ridgeRadius: 0.014,
        bargeThickness: 0.015,
        bargeDepth: 0.013,
        x: -0.28,
        y: 0.32,
        z: 0.26,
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

function buildIndustrialIronMine() {
  const m = new THREE.Group();
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brick = 0x991b1b;

  m.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));

  m.add(box(0.86, 0.44, 0.46, 0x475569, 0, 0.23, -0.19));
  m.add(box(0.6, 0.34, 0.34, 0x64748b, -0.11, 0.54, -0.23));
  m.add(box(0.36, 0.24, 0.26, 0x334155, -0.2, 0.78, -0.25));
  m.add(box(0.18, 0.22, 0.055, 0x9a3412, -0.28, 0.2, 0.048));
  m.add(box(0.16, 0.2, 0.055, 0xb45309, 0.3, 0.2, 0.048));

  for (const dx of Array.of(-0.07, 0.21)) {
    for (const dz of Array.of(-0.04, 0.16)) {
      m.add(box(0.032, 0.74, 0.032, iron, dx, 0.38, dz));
    }
  }
  m.add(box(0.32, 0.035, 0.24, iron, 0.07, 0.75, 0.06));
  m.add(pitchedRoof(0.36, 0.12, 0.28, steel, 0.07, 0.77, 0.06));

  const indRotor = new THREE.Group();
  indRotor.position.set(0.07, 0.67, 0.06);
  const sheave = cyl(0.1, 0.1, 0.024, 14, 0xd97706, 0, 0, 0);
  sheave.rotation.z = Math.PI / 2;
  indRotor.add(sheave);
  indRotor.add(box(0.028, 0.18, 0.018, iron, 0, 0, 0));
  indRotor.add(box(0.028, 0.018, 0.18, iron, 0, 0, 0));
  m.add(indRotor);

  m.add(box(0.26, 0.28, 0.18, 0x0f172a, 0.07, 0.16, 0.06));
  m.add(box(0.32, 0.045, 0.2, 0x94a3b8, 0.07, 0.31, 0.07));

  m.add(box(0.22, 0.24, 0.26, brick, 0.33, 0.14, 0.12));
  m.add(pitchedRoof(0.26, 0.1, 0.3, steel, 0.33, 0.26, 0.12));
  m.add(cyl(0.025, 0.032, 0.36, 8, iron, 0.37, 0.44, 0.06));

  for (let z = 0.16; z <= 0.42; z += 0.065) {
    m.add(box(0.22, 0.014, 0.024, 0x451a03, 0.07, 0.032, z));
  }
  m.add(box(0.018, 0.02, 0.32, 0x94a3b8, 0.01, 0.045, 0.28));
  m.add(box(0.018, 0.02, 0.32, 0x94a3b8, 0.13, 0.045, 0.28));

  m.add(box(0.18, 0.12, 0.2, steel, 0.07, 0.11, 0.31));
  m.add(box(0.15, 0.05, 0.16, 0xb45309, 0.07, 0.18, 0.31));
  m.add(box(0.1, 0.04, 0.11, 0xd97706, 0.07, 0.21, 0.31));

  m.add(box(0.24, 0.1, 0.2, steel, -0.27, 0.07, 0.29));
  m.add(box(0.2, 0.07, 0.16, 0x9a3412, -0.27, 0.13, 0.29));
  m.add(box(0.14, 0.05, 0.11, 0xc2410c, -0.27, 0.175, 0.29));

  return { group: m, rotor: indRotor };
}

function buildModernIronMine() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const oreRust = 0xc2410c;
  const oreDeep = 0x9a3412;
  const oreBright = 0xf97316;
  const copper = 0xd97706;
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));
  m.add(box(0.36, 0.36, 0.44, wallWhite, -0.23, 0.22, -0.17));
  m.add(box(0.38, 0.036, 0.46, oreRust, -0.23, 0.41, -0.17, oreDeep));
  m.add(box(0.26, 0.16, 0.28, wallWhite, -0.25, 0.51, -0.22));
  m.add(box(0.28, 0.028, 0.3, oreBright, -0.25, 0.6, -0.22, oreRust));
  m.add(box(0.24, 0.12, 0.024, 0xbae6fd, -0.23, 0.24, 0.056, 0x38bdf8));
  m.add(box(0.26, 0.05, 0.26, steel, 0.08, 0.065, -0.16));
  m.add(box(0.22, 0.26, 0.22, darkIron, 0.08, 0.21, -0.16));
  m.add(box(0.24, 0.03, 0.24, deckSlab, 0.08, 0.35, -0.16));
  for (const [lx, lz] of Array.of(
    Array.of(-0.02, -0.26),
    Array.of(0.18, -0.26),
    Array.of(-0.02, -0.06),
    Array.of(0.18, -0.06),
  )) {
    m.add(box(0.024, 0.52, 0.024, steel, lx, 0.62, lz));
  }
  const backstay = box(0.032, 0.54, 0.032, oreRust, 0.24, 0.58, -0.16);
  backstay.rotation.z = 0.38;
  m.add(backstay);
  m.add(box(0.26, 0.028, 0.26, steel, 0.08, 0.87, -0.16));
  const modRotor = new THREE.Group();
  modRotor.position.set(0.08, 0.86, -0.16);
  const modRim = cyl(0.125, 0.125, 0.026, 18, copper, 0, 0, 0);
  modRim.rotation.z = Math.PI / 2;
  modRotor.add(modRim);
  const modHub = cyl(0.032, 0.032, 0.05, 12, darkIron, 0, 0, 0);
  modHub.rotation.z = Math.PI / 2;
  modRotor.add(modHub);
  modRotor.add(box(0.036, 0.23, 0.022, oreBright, 0, 0, 0, oreRust));
  modRotor.add(box(0.036, 0.022, 0.23, oreBright, 0, 0, 0, oreRust));
  m.add(modRotor);
  const liftGallery = box(0.28, 0.055, 0.11, steel, -0.08, 0.36, -0.16);
  liftGallery.rotation.z = -0.32;
  m.add(liftGallery);
  m.add(cyl(0.088, 0.088, 0.56, 18, wallWhite, 0.35, 0.32, -0.26));
  m.add(cone(0.098, 0.1, 18, oreRust, 0.35, 0.65, -0.26));
  m.add(cyl(0.092, 0.092, 0.024, 18, oreBright, 0.35, 0.48, -0.26, oreRust));
  m.add(box(0.18, 0.22, 0.22, wallWhite, 0.35, 0.15, 0.0));
  m.add(box(0.2, 0.03, 0.24, oreRust, 0.35, 0.27, 0.0));
  for (const dz of Array.of(-0.05, 0.05)) {
    m.add(cyl(0.014, 0.018, 0.07, 8, copper, 0.35, 0.32, dz));
  }
  m.add(box(0.32, 0.06, 0.24, steel, -0.24, 0.07, 0.27));
  m.add(box(0.26, 0.07, 0.18, oreDeep, -0.24, 0.13, 0.27));
  m.add(box(0.17, 0.055, 0.12, oreRust, -0.24, 0.185, 0.27));
  const outConveyor = box(0.1, 0.045, 0.32, steel, 0.14, 0.16, 0.12);
  outConveyor.rotation.x = 0.32;
  m.add(outConveyor);
  m.add(box(0.38, 0.05, 0.24, steel, 0.2, 0.065, 0.28));
  m.add(box(0.28, 0.09, 0.18, darkIron, 0.2, 0.13, 0.28));
  m.add(box(0.22, 0.04, 0.14, oreRust, 0.2, 0.19, 0.28));
  return { group: m, rotor: modRotor };
}
export function buildIronMine(g) {
  const med = buildMedievalIronMine();
  const ind = buildIndustrialIronMine();
  const mod = buildModernIronMine();
  ind.group.visible = false;
  mod.group.visible = false;
  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, ind.rotor, mod.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";
  g.add(med.group, ind.group, mod.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial: ind.group,
    modern: mod.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: Array.of({
      x: 0.37,
      y: 0.64,
      z: 0.06,
      color: "dark",
      scale: 0.6,
    }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.98;
}

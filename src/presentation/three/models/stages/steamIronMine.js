import * as THREE from "three";
import { box, cyl, cone } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

function createSlopedBeam(x0, y0, z0, x1, y1, z1, w, d, color) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const dz = z1 - z0;
  const len = Math.hypot(dx, dy, dz);
  const mesh = box(
    w,
    len,
    d,
    color,
    (x0 + x1) / 2,
    (y0 + y1) / 2,
    (z0 + z1) / 2,
  );
  const dir = new THREE.Vector3(dx, dy, dz).normalize();
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  return mesh;
}

export function buildSteamIronMine() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const rockDark = 0x8f95a1;
  const rockMid = 0xa2a8b2;
  const rockLight = 0xb6bcc6;
  const trim = 0xcbd5e1;
  const slate = 0x475569;
  const iron = 0x334155;
  const steel = 0x475569;
  const brass = 0xd97706;
  const oreDark = 0x8c3818;
  const oreRust = 0xb84a1e;
  const oreBright = 0xd9622b;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  const portalX = 0.04;
  const portalZ = -0.14;

  const winchX = -0.31;
  const winchZ = 0.03;

  const kilnX = 0.31;
  const kilnZ = -0.02;

  const items = Array.of(
    // 1. Рудный двор у подножия горы (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: 0x8a8379,
      pos: [0, 0.015, 0],
      surface: "soil",
    },

    // 2. Ступенчатый горный массив с жилами красного и бурого железняка (сзади, все грани разведены без мерцания)
    {
      box: [0.86, 0.38, 0.28],
      color: rockMid,
      pos: [0, 0.22, -0.28],
      surface: "soil",
    },
    {
      box: [0.64, 0.28, 0.2],
      color: rockLight,
      pos: [-0.08, 0.55, -0.3],
      surface: "soil",
    },
    {
      box: [0.4, 0.2, 0.15],
      color: rockDark,
      pos: [-0.16, 0.79, -0.32],
      surface: "soil",
    },
    // Правый и левый горные отроги с обнажением железной жилы
    {
      box: [0.22, 0.26, 0.18],
      color: rockDark,
      pos: [-0.31, 0.16, -0.11],
      surface: "soil",
    },
    {
      box: [0.2, 0.24, 0.16],
      color: rockLight,
      pos: [0.32, 0.15, -0.12],
      surface: "soil",
    },
    // Выходы железной руды на склонах
    {
      box: [0.14, 0.16, 0.035],
      color: oreRust,
      pos: [-0.31, 0.18, -0.015],
    },
    {
      box: [0.15, 0.18, 0.035],
      color: oreBright,
      pos: [0.24, 0.48, -0.195],
    },

    // 3. Кирпично-гранитный портал горной штольни с козырьком и рудничным фонарём
    {
      box: [0.34, 0.32, 0.16],
      color: darkBrick,
      pos: [portalX, 0.19, portalZ],
      surface: "red_brick",
    },
    {
      box: [0.37, 0.026, 0.18],
      color: trim,
      pos: [portalX, 0.362, portalZ],
    },
    {
      roof: [0.39, 0.085, 0.2],
      color: slate,
      pos: [portalX, 0.375, portalZ],
      surface: "slate_roof",
    },
    // Темный свод штольни и шахтёрский фонарь
    {
      box: [0.2, 0.24, 0.03],
      color: 0x090d16,
      pos: [portalX, 0.15, portalZ + 0.076],
    },
    {
      box: [0.23, 0.024, 0.038],
      color: trim,
      pos: [portalX, 0.282, portalZ + 0.076],
    },
    {
      box: [0.04, 0.048, 0.04],
      color: 0xfef08a,
      emissive: 0xf59e0b,
      pos: [portalX, 0.32, portalZ + 0.095],
    },

    // 4. Паровая лебёдка наклонного бремсберга с вертикальным котлом и кирпичной будкой (слева)
    {
      box: [0.22, 0.2, 0.2],
      color: brick,
      pos: [winchX, 0.13, winchZ],
      surface: "red_brick",
    },
    {
      roof: [0.25, 0.08, 0.23],
      color: slate,
      pos: [winchX, 0.23, winchZ],
      surface: "slate_roof",
    },
    // Вертикальный клёпаный котёл перед будкой лебёдки
    {
      cyl: [0.056, 0.062, 0.28, 12],
      color: steel,
      pos: [winchX, 0.17, winchZ + 0.145],
    },
    {
      box: [0.055, 0.055, 0.02],
      color: fireOrange,
      emissive: fireGold,
      pos: [winchX, 0.1, winchZ + 0.205],
    },
    ...Array.of(0.11, 0.24).map((hy) => ({
      cyl: [0.064, 0.064, 0.012, 12],
      color: brass,
      pos: [winchX, hy, winchZ + 0.145],
    })),
    // Высокая дымовая труба котла лебёдки с латунным раструбом и устьем
    {
      cyl: [0.024, 0.028, 0.42, 10],
      color: iron,
      pos: [winchX, 0.52, winchZ + 0.145],
    },
    {
      cyl: [0.04, 0.028, 0.03, 12],
      color: brass,
      pos: [winchX, 0.742, winchZ + 0.145],
    },
    {
      cyl: [0.028, 0.028, 0.006, 12],
      color: 0x090d16,
      pos: [winchX, 0.76, winchZ + 0.145],
    },

    // Барабан бремсберга и тяговый трос на верхний уступ горы
    {
      cyl: [0.042, 0.042, 0.11, 12],
      color: trim,
      pos: [winchX + 0.06, 0.14, winchZ - 0.04],
      rot: [0, 0, Math.PI / 2],
    },

    // 5. Рудообжигательная шахтная печь (справа, для обжига железной руды перед плавкой)
    {
      box: [0.22, 0.05, 0.22],
      color: iron,
      pos: [kilnX, 0.055, kilnZ],
      surface: "riveted_iron",
    },
    {
      cyl: [0.088, 0.105, 0.34, 14],
      color: brick,
      pos: [kilnX, 0.25, kilnZ],
    },
    ...Array.of(0.16, 0.32).map((hy) => ({
      cyl: [0.108, 0.108, 0.014, 14],
      color: iron,
      pos: [kilnX, hy, kilnZ],
    })),
    {
      cone: [0.095, 0.11, 14],
      color: darkBrick,
      pos: [kilnX, 0.475, kilnZ],
    },
    // Вытяжная труба обжигательной печи с устьем
    {
      cyl: [0.036, 0.044, 0.24, 12],
      color: iron,
      pos: [kilnX, 0.62, kilnZ],
    },
    {
      cyl: [0.05, 0.05, 0.018, 12],
      color: trim,
      pos: [kilnX, 0.745, kilnZ],
    },
    {
      cyl: [0.036, 0.036, 0.006, 12],
      color: 0x090d16,
      pos: [kilnX, 0.757, kilnZ],
    },
    // Пылающая топка обжигательной печи спереди
    {
      box: [0.075, 0.075, 0.028],
      color: fireOrange,
      emissive: fireGold,
      pos: [kilnX, 0.13, kilnZ + 0.095],
    },

    // 6. Узкоколейный рельсовый путь из штольни и клёпаная вагонетка с железной рудой (по центру спереди)
    {
      prefab: "narrowGaugeTrack",
      props: {
        x: portalX,
        baseY: 0.03,
        zStart: -0.05,
        zEnd: 0.42,
        gauge: 0.12,
        sleeperStep: 0.055,
      },
    },
    {
      box: [0.16, 0.095, 0.19],
      color: steel,
      pos: [portalX, 0.112, 0.25],
      surface: "riveted_iron",
    },
    {
      box: [0.17, 0.014, 0.2],
      color: iron,
      pos: [portalX, 0.162, 0.25],
    },
    {
      box: [0.135, 0.045, 0.16],
      color: oreRust,
      pos: [portalX, 0.185, 0.25],
    },
    {
      box: [0.09, 0.034, 0.11],
      color: oreBright,
      pos: [portalX, 0.214, 0.25],
    },
    ...Array.of(portalX - 0.076, portalX + 0.076).flatMap((wx) =>
      Array.of(0.185, 0.315).flatMap((wz) =>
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

    // 7. Клёпаный рудный бункер-закром с кучей обожжённого железняка (справа спереди)
    {
      prefab: "coalBunker",
      props: {
        x: 0.29,
        baseY: 0.03,
        z: 0.29,
        w: 0.24,
        d: 0.2,
        wallColor: steel,
        coalColor: oreDark,
        glossColor: oreBright,
      },
    },
  );

  const m = buildBlueprintGroup(items);

  // Наклонный рельсовый бремсберг и тяговый трос от верхнего уступа горы к паровой лебёдке слева
  m.add(
    createSlopedBeam(
      -0.22,
      0.42,
      -0.22,
      -0.22,
      0.05,
      0.02,
      0.085,
      0.018,
      steel,
    ),
    createSlopedBeam(
      -0.25,
      0.42,
      -0.22,
      -0.25,
      0.14,
      -0.01,
      0.006,
      0.006,
      trim,
    ),
  );

  // Живая анимация: чугунно-латунный маховик паровой лебёдки бремсберга (слева сбоку, ось X)
  const indRotor = new THREE.Group();
  indRotor.position.set(winchX - 0.125, 0.15, winchZ + 0.05);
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

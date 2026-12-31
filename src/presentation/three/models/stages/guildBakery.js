import * as THREE from "three";
import { box, cyl, romanArch } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildGuildBakery() {
  // Архитектура II эпохи (Ренессанс — Городская гильдейская пекарня XVI века с аркадой прилавка и черепичной кровлей coppi)
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const freshCut = 0xfde68a;
  const limePlaster = 0xfef3c7;
  const linenCloth = 0xf8fafc;
  const coppiTile = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const brickColor = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const rustStone = 0x64748b;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const iron = 0x1e293b;
  const brass = 0xd97706;
  const breadGold = 0xd97706;
  const breadCrust = 0xf59e0b;

  const bx = -0.08;
  const bz = -0.1;
  const archX = bx + 0.01;
  const frontZ = bz + 0.22;
  const doorX = archX - 0.082;
  const winX = archX + 0.056;
  const winW = 0.148;
  const chX = 0.25;
  const chZ = -0.24;
  const mixX = 0.32;
  const mixZ = 0.3;

  const woodLogs = Array.of(0, 1, 2).flatMap((row) =>
    Array.of(0, 1, 2).map((col) =>
      Array.of(0.26 + col * 0.05 + (row % 2) * 0.012, 0.08 + row * 0.042, 0.02),
    ),
  );

  const items = Array.of(
    // 1. Булыжная городская площадка с каменным поребриком
    { box: [0.9, 0.03, 0.9], color: rustStone, pos: [0, 0.015, 0] },
    { box: [0.84, 0.01, 0.84], color: lightStone, pos: [0, 0.035, 0] },

    // 2. Цоколь, первый этаж с перевязанным угловым рустом (префаб cornerQuoins)
    { box: [0.64, 0.055, 0.48], color: rustStone, pos: [bx, 0.068, bz] },
    { box: [0.6, 0.27, 0.44], color: lightStone, pos: [bx, 0.23, bz] },
    {
      prefab: "cornerQuoins",
      props: {
        x: bx,
        z: bz,
        halfW: 0.3,
        halfD: 0.22,
        startY: 0.13,
        rows: 4,
        stepY: 0.062,
        longSize: 0.068,
        shortSize: 0.046,
        thicknessRatio: 0.77,
        outset: 0.004,
        color: travertine,
      },
    },

    // Аркада торгового прилавка и двери на 1-м этаже
    {
      box: [0.032, 0.12, 0.034],
      color: travertine,
      pos: [archX - 0.145, 0.155, frontZ + 0.01],
    },
    {
      box: [0.032, 0.12, 0.034],
      color: travertine,
      pos: [archX + 0.145, 0.155, frontZ + 0.01],
    },
    {
      box: [0.258, 0.12, 0.016],
      color: 0x1e293b,
      pos: [archX, 0.155, frontZ + 0.002],
    },
    {
      box: [0.088, 0.165, 0.022],
      color: oakWood,
      pos: [doorX, 0.178, frontZ + 0.015],
    },
    ...Array.of(0.135, 0.22).map((hy) => ({
      box: [0.076, 0.011, 0.026],
      color: iron,
      pos: [doorX, hy, frontZ + 0.017],
    })),
    {
      box: [0.02, 0.185, 0.034],
      color: travertine,
      pos: [archX - 0.028, 0.188, frontZ + 0.012],
    },

    // Откидной деревянный прилавок и навесная ставня-козырёк
    {
      box: [winW, 0.02, 0.055],
      color: warmTimber,
      pos: [winX, 0.162, frontZ + 0.012],
    },
    {
      box: [winW + 0.008, 0.016, 0.088],
      color: oakWood,
      pos: [winX, 0.156, frontZ + 0.064],
    },
    ...Array.of(winX - 0.052, winX + 0.052).map((ux) => ({
      box: [0.013, 0.076, 0.013],
      color: darkWood,
      pos: [ux, 0.122, frontZ + 0.044],
      rot: [0.62, 0, 0],
    })),
    {
      box: [winW + 0.008, 0.015, 0.092],
      color: warmTimber,
      pos: [winX, 0.258, frontZ + 0.054],
      rot: [0.62, 0, 0],
    },
    ...Array.of(winX - 0.056, winX + 0.056).map((tx) => ({
      box: [0.007, 0.082, 0.007],
      color: iron,
      pos: [tx, 0.292, frontZ + 0.056],
      rot: [-0.68, 0, 0],
    })),

    // 3. Межэтажный карниз marcapiano и второй жилой этаж
    { box: [0.63, 0.028, 0.47], color: travertine, pos: [bx, 0.378, bz] },
    { box: [0.58, 0.195, 0.42], color: limePlaster, pos: [bx, 0.49, bz] },
    { box: [0.61, 0.022, 0.45], color: travertine, pos: [bx, 0.598, bz] },
    ...Array.of(bx - 0.13, bx + 0.14).flatMap((wx) =>
      Array.of(
        {
          box: [0.088, 0.096, 0.022],
          color: travertine,
          pos: [wx, 0.49, bz + 0.212],
        },
        {
          box: [0.066, 0.074, 0.026],
          color: 0xfef08a,
          emissive: 0xf59e0b,
          pos: [wx, 0.49, bz + 0.215],
        },
        {
          box: [0.102, 0.013, 0.03],
          color: rustStone,
          pos: [wx, 0.438, bz + 0.214],
        },
      ),
    ),

    // 4. Черепичная кровля coppi с тимпаном и консолями (префаб coppiRoof)
    {
      prefab: "coppiRoof",
      props: {
        w: 0.7,
        h: 0.24,
        d: 0.54,
        x: bx,
        y: 0.609,
        z: bz,
        roofColor: coppiTile,
        ridgeColor: coppiDark,
        gableColor: limePlaster,
        consoleColor: darkWood,
        withGable: true,
        consolesZ: 0.232,
        consoleY: -0.027,
        consoleSize: [0.02, 0.028, 0.06],
        consoleXs: Array.of(bx - 0.25, bx - 0.125, bx, bx + 0.125, bx + 0.25),
      },
    },

    // 5. Кирпичная печная башня и дымоход II эпохи (префаб era2Chimney, без Z-fighting на оголовке)
    { box: [0.24, 0.42, 0.24], color: brickColor, pos: [chX, 0.25, chZ] },
    {
      prefab: "era2Chimney",
      props: {
        x: chX,
        y: 0.68,
        z: chZ,
        w: 0.2,
        h: 0.46,
        brickColor: darkBrick,
        trimColor: travertine,
      },
    },
    { box: [0.21, 0.056, 0.21], color: brickColor, pos: [chX, 0.96, chZ] },
    { box: [0.25, 0.026, 0.25], color: travertine, pos: [chX, 1.001, chZ] },
    { box: [0.15, 0.008, 0.15], color: 0x0f172a, pos: [chX, 1.018, chZ] },

    // 6. Цеховая вывеска гильдии пекарей (префаб guildSign)
    {
      prefab: "guildSign",
      props: {
        x: bx - 0.31,
        y: 0.46,
        z: bz + 0.24,
        dir: -1,
        bracketLen: 0.12,
        ironColor: iron,
        emblemColor: brass,
      },
    },

    // 7. Свежая выпечка на прилавке и пекарский инвентарь у входа
    {
      box: [0.095, 0.008, 0.07],
      color: linenCloth,
      pos: [winX - 0.024, 0.172, frontZ + 0.064],
    },
    ...Array.of(winX - 0.042, winX - 0.006).flatMap((lx) =>
      Array.of(
        {
          cyl: [0.017, 0.02, 0.016, 10],
          color: breadGold,
          pos: [lx, 0.183, frontZ + 0.062],
        },
        {
          box: [0.02, 0.005, 0.004],
          color: breadCrust,
          pos: [lx, 0.192, frontZ + 0.062],
        },
      ),
    ),
    {
      cyl: [0.028, 0.022, 0.03, 8],
      color: warmTimber,
      pos: [winX + 0.046, 0.183, frontZ + 0.068],
    },
    {
      cyl: [0.023, 0.023, 0.013, 8],
      color: breadCrust,
      pos: [winX + 0.046, 0.2, frontZ + 0.068],
    },
    {
      box: [0.012, 0.27, 0.012],
      color: oakWood,
      pos: [doorX - 0.072, 0.19, frontZ + 0.032],
      rot: [0, 0, 0.14],
    },
    {
      box: [0.05, 0.058, 0.01],
      color: darkWood,
      pos: [doorX - 0.089, 0.075, frontZ + 0.032],
    },
    {
      box: [0.009, 0.23, 0.009],
      color: iron,
      pos: [doorX - 0.112, 0.165, frontZ + 0.032],
      rot: [0, 0, 0.12],
    },

    // 8. Мешки с мукой (префабы grainSack)
    {
      prefab: "grainSack",
      props: {
        x: -0.34,
        baseY: 0.04,
        z: 0.18,
        radiusTop: 0.044,
        radiusBot: 0.052,
        height: 0.11,
        clothColor: limePlaster,
        tieColor: oakWood,
      },
    },
    {
      prefab: "grainSack",
      props: {
        x: -0.33,
        baseY: 0.04,
        z: 0.29,
        radiusTop: 0.044,
        radiusBot: 0.052,
        height: 0.1,
        clothColor: linenCloth,
        tieColor: oakWood,
      },
    },

    // 9. Дровяник с поленницей под односкатным черепичным навесом (префабы leanToShed и logPile)
    {
      box: [0.18, 0.016, 0.2],
      color: darkWood,
      pos: [0.31, 0.05, 0.02],
    },
    {
      prefab: "leanToShed",
      props: {
        posts: Array.of(
          Array.of(0.39, 0.12, -0.08, 0.16),
          Array.of(0.39, 0.12, 0.12, 0.16),
        ),
        postSize: 0.02,
        postColor: darkWood,
        roofSize: [0.21, 0.018, 0.24],
        roofPos: [0.31, 0.22, 0.02],
        roofRot: [0, 0, -0.22],
        roofSurface: "terracotta_tile",
      },
    },
    {
      prefab: "logPile",
      props: {
        logs: woodLogs,
        length: 0.17,
        radius: 0.022,
        barkColor: warmTimber,
        cutColor: freshCut,
        segments: 8,
      },
    },

    // 10. Дубовая кадка с водой (префаб barrel) и кувшин
    {
      prefab: "barrel",
      props: {
        x: 0.135,
        baseY: 0.04,
        z: 0.23,
        radius: 0.043,
        height: 0.12,
        woodColor: oakWood,
        hoopColor: iron,
        fillColor: 0x0ea5e9,
      },
    },
    {
      cyl: [0.02, 0.026, 0.055, 8],
      color: coppiTile,
      pos: [0.075, 0.068, 0.26],
    },

    // 11. Дежа для замеса теста
    { cyl: [0.075, 0.07, 0.1, 12], color: oakWood, pos: [mixX, 0.09, mixZ] },
    { cyl: [0.078, 0.078, 0.012, 12], color: iron, pos: [mixX, 0.065, mixZ] },
    {
      cyl: [0.066, 0.066, 0.01, 12],
      color: limePlaster,
      pos: [mixX, 0.142, mixZ],
    },
  );

  const m = buildBlueprintGroup(items);

  // Полуциркульная арка и тимпан над прилавком
  m.add(
    romanArch(
      0.129,
      0.032,
      0.034,
      lightStone,
      archX,
      0.215,
      frontZ + 0.01,
      travertine,
    ),
  );
  const tympanumGeo = new THREE.CylinderGeometry(
    0.127,
    0.127,
    0.014,
    18,
    1,
    false,
    0,
    Math.PI,
  );
  tympanumGeo.rotateZ(Math.PI / 2);
  tympanumGeo.rotateY(Math.PI / 2);
  const tympanum = new THREE.Mesh(
    tympanumGeo,
    new THREE.MeshStandardMaterial({ color: darkWood, roughness: 0.88 }),
  );
  tympanum.position.set(archX, 0.215, frontZ + 0.002);
  m.add(tympanum);

  // Живая анимация: мешалка в деже для теста
  const indRotor = new THREE.Group();
  indRotor.position.set(mixX, 0.17, mixZ);
  indRotor.add(cyl(0.013, 0.015, 0.125, 8, darkWood, 0, -0.005, 0));
  indRotor.add(box(0.165, 0.015, 0.015, oakWood, 0.024, 0.05, 0));
  indRotor.add(box(0.013, 0.105, 0.013, warmTimber, 0.098, 0.002, 0));
  m.add(indRotor);
  return { group: m, rotor: indRotor };
}

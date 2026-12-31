import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildMarbleQuarry() {
  // Архитектура II эпохи (Ренессанс — Мраморный карьер с поворотным деррик-краном и черепичным навесом каменотёсов)
  const rockDark = 0x475569;
  const rockMid = 0x64748b;
  const rockLight = 0x94a3b8;
  const marblePale = 0xe2e8f0;
  const marbleWhite = 0xf8fafc;
  const limePlaster = 0xfef3c7;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const roofTerracotta = 0xb91c1c;
  const roofDark = 0x991b1b;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  const cx = 0.15;
  const cz = -0.02;
  const loadX = cx - 0.17;
  const loadZ = cz + 0.16;

  const canopyPosts = Array.of(-0.39, -0.17).flatMap((dx) =>
    Array.of(0.14, 0.38).map((dz) => ({
      box: [0.032, 0.29, 0.032],
      color: rockLight,
      pos: [dx, 0.185, dz],
    })),
  );

  const marbleBlocks = Array.of(
    Array.of(0.175, 0.098, 0.228, 0.118, 0.068, 0.082, marbleWhite),
    Array.of(0.325, 0.098, 0.228, 0.118, 0.068, 0.082, marblePale),
    Array.of(0.175, 0.098, 0.332, 0.118, 0.068, 0.082, marblePale),
    Array.of(0.325, 0.098, 0.332, 0.118, 0.068, 0.082, marbleWhite),
    Array.of(0.25, 0.163, 0.28, 0.16, 0.06, 0.12, marbleWhite),
  ).map(([bx, by, bz, w, h, d, col]) => ({
    box: [w, h, d],
    color: col,
    pos: [bx, by, bz],
  }));

  const items = Array.of(
    // 1. Щебёночно-каменная площадка мраморного карьера
    { box: [0.88, 0.03, 0.88], color: rockMid, pos: [0, 0.015, 0] },
    { box: [0.78, 0.01, 0.62], color: rockDark, pos: [0, 0.034, 0.1] },

    // 2. Многоуровневый скальный массив с выходом белого каррарского мрамора
    { box: [0.84, 0.44, 0.24], color: rockMid, pos: [0, 0.25, -0.3] },
    { box: [0.6, 0.36, 0.18], color: marblePale, pos: [-0.09, 0.64, -0.315] },
    { box: [0.36, 0.26, 0.14], color: rockLight, pos: [-0.17, 0.93, -0.325] },

    { box: [0.21, 0.36, 0.25], color: rockDark, pos: [-0.305, 0.21, -0.045] },
    { box: [0.15, 0.24, 0.18], color: marblePale, pos: [-0.315, 0.5, -0.075] },

    { box: [0.21, 0.32, 0.23], color: marblePale, pos: [0.305, 0.19, -0.055] },
    { box: [0.15, 0.22, 0.17], color: rockLight, pos: [0.295, 0.44, -0.085] },

    // Отколотый мраморный уступ с латунными клиньями
    { box: [0.36, 0.22, 0.16], color: marbleWhite, pos: [-0.04, 0.14, -0.13] },
    ...Array.of(-0.14, -0.04, 0.06).map((wx) => ({
      box: [0.018, 0.04, 0.02],
      color: brass,
      pos: [wx, 0.265, -0.13],
    })),

    // 3. Поворотный деррик-кран со стрелой, подкосом и подвешенным мраморным блоком
    { box: [0.18, 0.08, 0.18], color: rockLight, pos: [cx, 0.075, cz] },
    { box: [0.048, 0.66, 0.048], color: darkWood, pos: [cx, 0.43, cz] },
    {
      box: [0.032, 0.54, 0.032],
      color: oakWood,
      pos: [cx + 0.1, 0.36, cz - 0.1],
      rot: [0.36, 0, -0.34],
    },
    {
      box: [0.036, 0.036, 0.36],
      color: oakWood,
      pos: [cx - 0.08, 0.72, cz + 0.08],
      rot: [-0.22, -0.62, 0],
    },
    {
      box: [0.026, 0.026, 0.24],
      color: warmTimber,
      pos: [cx - 0.05, 0.58, cz + 0.05],
      rot: [-0.78, -0.62, 0],
    },
    { box: [0.012, 0.36, 0.012], color: iron, pos: [loadX, 0.55, loadZ] },
    { box: [0.14, 0.11, 0.12], color: marbleWhite, pos: [loadX, 0.32, loadZ] },
    { box: [0.15, 0.014, 0.13], color: brass, pos: [loadX, 0.32, loadZ] },

    // 4. Навес каменотёсов с черепичной кровлей coppi (префаб coppiRoof), верстаком (workBench) и кадкой (barrel)
    ...canopyPosts,
    {
      prefab: "coppiRoof",
      props: {
        w: 0.28,
        h: 0.11,
        d: 0.3,
        x: -0.28,
        y: 0.33,
        z: 0.26,
        roofColor: roofTerracotta,
        ridgeColor: roofDark,
        gableColor: limePlaster,
        withGable: true,
      },
    },
    {
      prefab: "workBench",
      props: {
        w: 0.18,
        h: 0.075,
        d: 0.15,
        x: -0.28,
        y: 0.078,
        z: 0.26,
        topColor: oakWood,
        topH: 0.014,
        overhang: 0.004,
      },
    },
    {
      cyl: [0.028, 0.034, 0.14, 12],
      color: marbleWhite,
      pos: [-0.28, 0.155, 0.26],
      rot: [0, 0, Math.PI / 2],
    },
    {
      prefab: "barrel",
      props: {
        x: -0.13,
        baseY: 0.035,
        z: 0.35,
        radius: 0.036,
        height: 0.095,
        woodColor: warmTimber,
        hoopColor: iron,
        fillColor: 0x0284c7,
      },
    },

    // 5. Штабель готовых мраморных блоков на деревянных слегах
    { box: [0.29, 0.024, 0.21], color: darkWood, pos: [0.25, 0.052, 0.28] },
    ...marbleBlocks,
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация: маховое колесо лебёдки деррик-крана
  const indRotor = new THREE.Group();
  indRotor.position.set(cx + 0.06, 0.28, cz + 0.04);
  const rim = cyl(0.11, 0.11, 0.022, 14, oakWood, 0, 0, 0);
  rim.rotation.z = Math.PI / 2;
  indRotor.add(rim);
  indRotor.add(box(0.016, 0.21, 0.016, darkWood, 0, 0, 0));
  indRotor.add(box(0.016, 0.016, 0.21, darkWood, 0, 0, 0));
  m.add(indRotor);

  return { group: m, rotor: indRotor };
}

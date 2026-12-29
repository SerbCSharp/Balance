import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";

const BURGHER_PALETTES = Array.of(
  {
    stucco: 0xfef3c7,
    upperStucco: 0xfde68a,
    roof: 0xb91c1c,
    darkRoof: 0x991b1b,
    flipX: false,
  },
  {
    stucco: 0xf8fafc,
    upperStucco: 0xfef3c7,
    roof: 0x9a3412,
    darkRoof: 0x7c2d12,
    flipX: true,
  },
  {
    stucco: 0xfde68a,
    upperStucco: 0xf8fafc,
    roof: 0x0f766e,
    darkRoof: 0x115e59,
    flipX: false,
  },
);

export function buildBurgherHouse(g, seed = 0) {
  const pal = BURGHER_PALETTES[seed % BURGHER_PALETTES.length];
  const dir = pal.flipX ? -1 : 1;

  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const travertine = 0xcbd5e1;
  const marbleWhite = 0xf8fafc;
  const terracotta = 0xc2410c;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  const hx = -0.04 * dir;
  const hz = -0.06;
  const frontZ = hz + 0.28;
  const chimX = hx + 0.22 * dir;
  const chimZ = -0.22;
  const doorX = hx - 0.155 * dir;
  const bayX = hx + 0.16 * dir;
  const sideX = hx - 0.332 * dir;
  const gardenX = 0.24 * dir;
  const lampX = -0.35 * dir;

  const pilasters = Array.of(hx - 0.318, hx - 0.04 * dir, hx + 0.318).flatMap(
    (px) =>
      Array.of(hz - 0.278, hz + 0.278).map((pz) => ({
        box: [0.032, 0.31, 0.032],
        color: travertine,
        pos: [px, 0.555, pz],
      })),
  );

  const gables = Array.of(1, -1).map((sideZ) => ({
    prefab: "steppedGable",
    props: {
      x: hx,
      z: hz + sideZ * 0.326,
      sideZ,
      wallColor: pal.upperStucco,
      trimColor: travertine,
      finialColor: brass,
      depth: 0.036,
      tiers: Array.of(
        { w: 0.38, h: 0.114, y: 0.794 },
        { w: 0.25, h: 0.11, y: 0.906 },
        { w: 0.13, h: 0.09, y: 1.006 },
      ),
      obeliskX: 0.148,
      obeliskY: 0.888,
      winY: 0.885,
      winW: 0.064,
      winH: 0.072,
      sillColor: marbleWhite,
      withCraneBeam: true,
      craneBeamY: 0.995,
    },
  }));

  const items = Array.of(
    // 1. Булыжный городской тротуар с каменным поребриком
    { box: [0.88, 0.03, 0.88], color: stone, pos: [0, 0.015, 0] },
    { box: [0.82, 0.01, 0.82], color: travertine, pos: [0, 0.035, 0] },

    // 2. Первый этаж: рустованный камень с перевязанным угловым рустом (префаб cornerQuoins)
    { box: [0.68, 0.06, 0.6], color: darkStone, pos: [hx, 0.07, hz] },
    { box: [0.64, 0.27, 0.56], color: stone, pos: [hx, 0.235, hz] },
    {
      prefab: "cornerQuoins",
      props: {
        x: hx,
        z: hz,
        halfW: 0.32,
        halfD: 0.28,
        startY: 0.132,
        rows: 4,
        stepY: 0.062,
        longSize: 0.072,
        shortSize: 0.048,
        outset: 0.004,
        color: travertine,
      },
    },

    // Межэтажный карниз marcapiano и второй этаж со штукатуркой и пилястрами
    { box: [0.69, 0.03, 0.61], color: travertine, pos: [hx, 0.385, hz] },
    { box: [0.66, 0.31, 0.58], color: pal.stucco, pos: [hx, 0.555, hz] },
    { box: [0.7, 0.032, 0.62], color: travertine, pos: [hx, 0.726, hz] },
    ...pilasters,

    // 3. Рельефная черепичная кровля coppi с деревянными консолями (префаб coppiRoof)
    {
      prefab: "coppiRoof",
      props: {
        w: 0.76,
        h: 0.3,
        d: 0.66,
        x: hx,
        y: 0.742,
        z: hz,
        roofColor: pal.roof,
        ridgeColor: pal.darkRoof,
        consoleColor: darkWood,
        withGable: false,
        consolesZ: 0.3,
        bothSidesConsoles: true,
        consoleY: -0.03,
        consoleSize: [0.022, 0.03, 0.06],
        consoleXs: Array.of(hx - 0.26, hx - 0.13, hx, hx + 0.13, hx + 0.26),
      },
    },

    // Двусторонний ступенчатый ренессансный щипец с обелисками и кран-балкой (префаб steppedGable)
    ...gables,

    // 4. Тосканская дымовая труба с травертиновым оголовком (префаб era2Chimney)
    {
      prefab: "era2Chimney",
      props: {
        x: chimX,
        y: 0.96,
        z: chimZ,
        w: 0.11,
        h: 0.36,
        brickColor: 0x991b1b,
        trimColor: travertine,
      },
    },

    // 5. Арочный парадный портал входа с каменными пилонами и замковым камнем (префаб archedPortal)
    {
      prefab: "archedPortal",
      props: {
        x: doorX,
        z: frontZ + 0.004,
        baseY: 0.075,
        innerR: 0.05,
        pillarW: 0.028,
        doorH: 0.17,
        depth: 0.034,
        stoneColor: travertine,
        keystoneColor: marbleWhite,
        doorColor: oakWood,
        ironColor: iron,
        stepW: 0.21,
        stepH: 0.036,
        stepD: 0.1,
        stepZOffset: 0.046,
      },
    },

    // 6. Ренессансный эркер на консолях с черепичной кровлей (префаб coppiRoof)
    {
      box: [0.23, 0.22, 0.11],
      color: marbleWhite,
      pos: [bayX, 0.535, hz + 0.33],
    },
    ...Array.of(bayX - 0.08, bayX + 0.08).map((cx) => ({
      box: [0.03, 0.05, 0.085],
      color: travertine,
      pos: [cx, 0.405, hz + 0.315],
    })),
    {
      box: [0.245, 0.018, 0.118],
      color: travertine,
      pos: [bayX, 0.65, hz + 0.33],
    },
    {
      prefab: "coppiRoof",
      props: {
        w: 0.26,
        h: 0.06,
        d: 0.104,
        x: bayX,
        y: 0.659,
        z: hz + 0.344,
        roofColor: pal.darkRoof,
        ridgeColor: darkWood,
        gableColor: marbleWhite,
        withGable: true,
      },
    },

    // Окна первого и второго этажей с треугольными сандриками (префаб pedimentWindow)
    {
      prefab: "pedimentWindow",
      props: { w: 0.072, h: 0.082, x: bayX, y: 0.53, z: hz + 0.394 },
    },
    {
      prefab: "pedimentWindow",
      props: { w: 0.074, h: 0.084, x: doorX, y: 0.54, z: hz + 0.298 },
    },
    {
      prefab: "pedimentWindow",
      props: { w: 0.074, h: 0.086, x: bayX, y: 0.235, z: frontZ + 0.008 },
    },

    // Боковое окно на свободном торце здания
    {
      box: [0.022, 0.105, 0.095],
      color: travertine,
      pos: [sideX, 0.555, hz],
    },
    {
      box: [0.026, 0.082, 0.072],
      color: 0xfef08a,
      emissive: 0xf59e0b,
      pos: [sideX - 0.002 * dir, 0.555, hz],
    },

    // 7. Палисадник с мраморной балюстрадой (префаб balustrade), вазоном и фонарём (префаб streetLantern)
    {
      prefab: "balustrade",
      props: {
        length: 0.3,
        x: gardenX,
        y: 0.04,
        z: 0.38,
        rotY: 0,
        color: travertine,
        topColor: marbleWhite,
      },
    },
    {
      cyl: [0.052, 0.04, 0.072, 10],
      color: terracotta,
      pos: [0.3 * dir, 0.076, 0.29],
    },
    {
      cone: [0.044, 0.14, 10],
      color: 0x15803d,
      pos: [0.3 * dir, 0.18, 0.29],
    },
    {
      cone: [0.032, 0.1, 10],
      color: 0x16a34a,
      pos: [0.3 * dir, 0.25, 0.29],
    },
    {
      prefab: "streetLantern",
      props: {
        x: lampX,
        z: 0.36,
        baseY: 0.04,
        postH: 0.34,
        armX: 0.03 * dir,
        lanternX: 0.06 * dir,
        postColor: iron,
        emissiveColor: 0xf59e0b,
      },
    },
  );

  buildBlueprintGroup(items, g);
  g.userData.chimneys = Array.of({
    x: chimX,
    y: 1.18,
    z: chimZ,
    color: "light",
  });
  return 1.24;
}

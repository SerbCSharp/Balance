import { box, cyl, cone } from "../meshPrimitives.js";

export function buildBioResidence(g) {
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const ecoTeal = 0x14b8a6;
  const darkTeal = 0x0f766e;
  const parkGreen = 0x16a34a;
  const lawnLight = 0x4ade80;
  const solarBlue = 0x1e3a8a;
  const glass = 0xbae6fd;
  const cyan = 0x38bdf8;
  const steel = 0x334155;

  // 1. Благоустроенный двор с зелёным газоном и входным шлюзом
  g.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));
  g.add(box(0.8, 0.02, 0.8, lawnLight, 0, 0.034, 0));

  // Общественный первый этаж (без парковки)
  g.add(box(0.56, 0.2, 0.56, steel, 0, 0.14, -0.02));
  g.add(box(0.32, 0.14, 0.025, glass, 0, 0.13, 0.265, cyan));

  // 2. Три ступенчатых модульных жилых яруса с озеленёнными террасами
  const tiers = [
    { w: 0.68, h: 0.26, y: 0.37, terrace: true },
    { w: 0.56, h: 0.26, y: 0.65, terrace: true },
    { w: 0.44, h: 0.24, y: 0.92, terrace: false },
  ];

  for (const tier of tiers) {
    g.add(box(tier.w, tier.h, tier.w, wallWhite, 0, tier.y, -0.02));
    g.add(
      box(
        tier.w + 0.02,
        0.028,
        tier.w + 0.02,
        ecoTeal,
        0,
        tier.y + tier.h * 0.5,
        -0.02,
        darkTeal,
      ),
    );
    // Электрохромное остекление по фасаду и тылу
    const winW = tier.w * 0.72;
    g.add(
      box(
        winW,
        tier.h * 0.48,
        0.02,
        glass,
        0,
        tier.y,
        tier.w * 0.5 - 0.015,
        cyan,
      ),
    );
    g.add(
      box(
        winW,
        tier.h * 0.48,
        0.02,
        glass,
        0,
        tier.y,
        -tier.w * 0.5 - 0.025,
        cyan,
      ),
    );

    if (tier.terrace) {
      const topY = tier.y + tier.h * 0.5 + 0.02;
      const offset = tier.w * 0.5 - 0.04;
      for (const sx of [-1, 1]) {
        g.add(
          cone(
            0.036,
            0.075,
            7,
            parkGreen,
            sx * offset,
            topY + 0.035,
            offset - 0.02,
          ),
        );
      }
    }
  }

  // 3. Солнечная кровля и климатический теплообменник
  const roofY = 1.06;
  const panel = box(
    0.32,
    0.016,
    0.24,
    solarBlue,
    0,
    roofY + 0.03,
    -0.02,
    0x2563eb,
  );
  panel.rotation.x = 0.24;
  g.add(panel);
  g.add(cyl(0.04, 0.045, 0.06, 10, steel, 0.14, roofY + 0.03, -0.14));

  return 1.16;
}

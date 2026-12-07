import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildMarket(g) {
  // Брусчатка площади + каменный колодец в центре
  g.add(box(0.92, 0.05, 0.92, 0x94a3b8, 0, 0.025, 0));
  g.add(cyl(0.11, 0.12, 0.14, 10, 0x475569, 0, 0.12, 0.05));
  g.add(pitchedRoof(0.26, 0.12, 0.24, 0x78350f, 0, 0.32, 0.05));

  // Три торговых шатра со стойками и товарами на прилавках
  const stalls = [
    { x: -0.24, z: -0.24, roof: 0xec4899, goods: 0xfacc15 },
    { x: 0.24, z: -0.24, roof: 0x2563eb, goods: 0xdc2626 },
    { x: -0.24, z: 0.24, roof: 0xd97706, goods: 0x4ade80 },
  ];
  for (const s of stalls) {
    g.add(box(0.32, 0.12, 0.24, 0x78350f, s.x, 0.11, s.z));
    g.add(box(0.26, 0.05, 0.18, s.goods, s.x, 0.19, s.z));
    g.add(pitchedRoof(0.36, 0.16, 0.3, s.roof, s.x, 0.34, s.z));
    for (const ox of [-0.14, 0.14]) {
      for (const oz of [-0.1, 0.1]) {
        g.add(box(0.025, 0.28, 0.025, 0x451a03, s.x + ox, 0.2, s.z + oz));
      }
    }
  }

  // Тележка с товаром
  g.add(box(0.24, 0.1, 0.16, 0x92400e, 0.24, 0.12, 0.24));
  g.add(
    cyl(0.07, 0.07, 0.03, 10, 0x451a03, 0.24, 0.08, 0.33).rotateX(
      Math.PI / 2,
    ),
  );

  return 0.65;
}

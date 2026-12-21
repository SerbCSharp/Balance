import { box, cyl, pitchedRoof, windowBox } from "../meshPrimitives.js";

const BURGHER_PALETTES = [
  { wall: 0xfef3c7, lower: 0xf1f5f9, roof: 0xb91c1c, darkRoof: 0x991b1b },
  { wall: 0xe0f2fe, lower: 0xe2e8f0, roof: 0x1d4ed8, darkRoof: 0x1e40af },
  { wall: 0xfde68a, lower: 0xf8fafc, roof: 0x15803d, darkRoof: 0x166534 },
];

export function buildBurgherHouse(g, seed = 0) {
  const pal = BURGHER_PALETTES[seed % BURGHER_PALETTES.length];
  const beam = 0x451a03;
  const oak = 0x78350f;
  const stone = 0x64748b;
  const trim = 0x94a3b8;

  g.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));
  g.add(box(0.68, 0.11, 0.62, stone, -0.04, 0.075, -0.05));

  g.add(box(0.64, 0.29, 0.58, pal.lower, -0.04, 0.275, -0.05));
  g.add(box(0.7, 0.3, 0.64, pal.wall, -0.04, 0.57, -0.05));

  for (const ky of [0.42, 0.72]) {
    g.add(box(0.72, 0.035, 0.66, beam, -0.04, ky, -0.05));
  }
  for (const dx of [-0.37, -0.04, 0.29]) {
    for (const dz of [-0.35, 0.25]) {
      g.add(box(0.035, 0.6, 0.035, beam, dx, 0.42, dz));
    }
  }
  for (const [dx, rot] of [
    [-0.28, 0.45],
    [0.2, -0.45],
  ]) {
    const brace = box(0.025, 0.22, 0.02, beam, dx, 0.57, 0.278);
    brace.rotation.z = rot;
    g.add(brace);
  }

  g.add(pitchedRoof(0.78, 0.36, 0.7, pal.roof, -0.04, 0.73, -0.05));
  g.add(box(0.04, 0.04, 0.72, beam, -0.04, 1.09, -0.05));

  g.add(box(0.46, 0.14, 0.04, pal.wall, -0.04, 0.8, 0.305));
  g.add(box(0.28, 0.14, 0.04, pal.wall, -0.04, 0.94, 0.305));
  g.add(box(0.14, 0.11, 0.04, pal.wall, -0.04, 1.06, 0.305));
  g.add(box(0.5, 0.025, 0.055, pal.darkRoof, -0.04, 0.875, 0.305));
  g.add(box(0.32, 0.025, 0.055, pal.darkRoof, -0.04, 1.015, 0.305));
  g.add(box(0.18, 0.025, 0.055, pal.darkRoof, -0.04, 1.12, 0.305));

  g.add(box(0.11, 0.38, 0.11, 0x7f1d1d, 0.2, 0.95, -0.2));
  g.add(box(0.14, 0.03, 0.14, trim, 0.2, 1.15, -0.2));

  g.add(box(0.22, 0.04, 0.11, trim, -0.19, 0.05, 0.3));
  g.add(box(0.14, 0.23, 0.03, oak, -0.19, 0.245, 0.252));
  const porchRoof = box(0.22, 0.025, 0.14, pal.darkRoof, -0.19, 0.38, 0.3);
  porchRoof.rotation.x = 0.22;
  g.add(porchRoof);

  g.add(box(0.22, 0.23, 0.13, 0xf8fafc, 0.11, 0.56, 0.32));
  g.add(pitchedRoof(0.26, 0.12, 0.17, pal.darkRoof, 0.11, 0.68, 0.32));

  for (const [wx, wy, wz] of [
    [0.11, 0.56, 0.39],
    [-0.2, 0.56, 0.275],
    [0.11, 0.28, 0.245],
  ]) {
    g.add(windowBox(0.11, 0.12, wx, wy, wz, beam));
  }

  g.add(box(0.32, 0.06, 0.03, trim, 0.24, 0.06, 0.4));
  g.add(cyl(0.055, 0.045, 0.08, 8, oak, 0.31, 0.07, 0.3));
  g.add(cyl(0.065, 0.045, 0.09, 7, 0x4d7c0f, 0.31, 0.15, 0.3));

  g.add(box(0.025, 0.34, 0.025, beam, -0.36, 0.2, 0.37));
  g.add(box(0.048, 0.055, 0.048, 0xfef08a, -0.36, 0.39, 0.37, 0xf59e0b));

  g.userData.chimneys = [{ x: 0.2, y: 1.18, z: -0.2, color: "light" }];
  return 1.24;
}

import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

export function buildGrainFarm(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const soilDark = 0x713f12;
  const soilFurrow = 0x854d0e;
  const wheatGold = 0xfacc15;
  const wheatRipe = 0xeab308;
  const sackCream = 0xfef3c7;

  // 1. Вспаханная земля с межой
  g.add(box(0.88, 0.03, 0.88, soilDark, 0, 0.015, 0));

  // 2. Полевой навес для снопов и зерна (слева-сзади)
  for (const dx of [-0.38, -0.14]) {
    for (const dz of [-0.38, -0.16]) {
      g.add(box(0.03, 0.28, 0.03, darkWood, dx, 0.16, dz));
    }
  }
  g.add(pitchedRoof(0.32, 0.12, 0.28, oakWood, -0.26, 0.3, -0.27));

  // Мешки с зерном и куча снопов под навесом
  g.add(cyl(0.05, 0.055, 0.11, 8, sackCream, -0.31, 0.08, -0.24));
  g.add(cyl(0.05, 0.055, 0.1, 8, 0xfde68a, -0.21, 0.075, -0.26));
  g.add(box(0.14, 0.08, 0.1, wheatRipe, -0.26, 0.065, -0.34));

  // 3. Грядки и золотистые полосы спелой пшеницы (справа и спереди)
  // Правый участок — высокие спелые колосья
  for (let z = -0.32; z <= 0.06; z += 0.12) {
    g.add(box(0.42, 0.02, 0.08, soilFurrow, 0.16, 0.035, z));
    g.add(box(0.4, 0.13, 0.065, wheatGold, 0.16, 0.1, z));
  }

  // Нижний (передний) участок — длинные ряды пшеницы
  for (let z = 0.18; z <= 0.33; z += 0.13) {
    g.add(box(0.74, 0.02, 0.08, soilFurrow, -0.02, 0.035, z));
    g.add(box(0.72, 0.13, 0.065, wheatRipe, -0.02, 0.1, z));
  }

  // 4. Сжатые снопы пшеницы, сложенные «бабкой» (в центре слева)
  const sheaves = [
    { x: -0.28, z: 0.02 },
    { x: -0.15, z: 0.04 },
  ];
  for (const s of sheaves) {
    g.add(cyl(0.035, 0.065, 0.16, 8, wheatGold, s.x, 0.1, s.z));
    // Перевясло снопа
    g.add(cyl(0.042, 0.042, 0.02, 8, oakWood, s.x, 0.11, s.z));
  }

  // 5. Огородное пугало в соломенной шляпе (справа спереди)
  g.add(box(0.03, 0.34, 0.03, darkWood, 0.3, 0.19, 0.25));
  // Синяя рубаха и перекладина рук
  g.add(box(0.24, 0.045, 0.045, 0x2563eb, 0.3, 0.25, 0.25));
  g.add(box(0.08, 0.11, 0.055, 0x1d4ed8, 0.3, 0.22, 0.25));
  // Голова из тыквы/мешковины и широкая соломенная шляпа
  g.add(box(0.075, 0.075, 0.075, 0xfde047, 0.3, 0.33, 0.25));
  g.add(cyl(0.11, 0.11, 0.015, 10, wheatGold, 0.3, 0.37, 0.25));
  g.add(cone(0.065, 0.06, 10, wheatRipe, 0.3, 0.4, 0.25));

  // 6. Деревянный плетень по краям пашни
  const posts = [
    [-0.41, -0.41],
    [0.0, -0.41],
    [0.41, -0.41],
    [-0.41, 0.0],
    [-0.41, 0.41],
    [0.41, 0.0],
    [0.41, 0.41],
  ];
  for (const [px, pz] of posts) {
    g.add(box(0.028, 0.12, 0.028, darkWood, px, 0.08, pz));
  }
  for (const ry of [0.06, 0.105]) {
    g.add(box(0.84, 0.016, 0.016, oakWood, 0, ry, -0.41));
    g.add(box(0.016, 0.016, 0.84, oakWood, -0.41, ry, 0));
    g.add(box(0.016, 0.016, 0.84, oakWood, 0.41, ry, 0));
  }

  return 0.48;
}

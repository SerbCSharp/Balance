import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

export function buildUniversity(g) {
  const wall = 0xf8fafc;
  const trim = 0x94a3b8;
  const stone = 0x64748b;
  const roof = 0x1e40af;
  const darkRoof = 0x1e3a8a;
  const copper = 0x0d9488;
  const gold = 0xf59e0b;

  // 1. Мощёный двор и цоколь
  g.add(box(0.9, 0.03, 0.9, 0xcbd5e1, 0, 0.015, 0));
  g.add(box(0.84, 0.08, 0.56, trim, 0.02, 0.06, -0.1));

  // 2. Главный аудиторный корпус с пилястрами и высокими окнами
  g.add(box(0.8, 0.42, 0.52, wall, 0.02, 0.31, -0.1));
  g.add(box(0.84, 0.035, 0.56, trim, 0.02, 0.52, -0.1));
  for (const dx of [-0.34, -0.1, 0.14, 0.38]) {
    g.add(box(0.045, 0.43, 0.55, trim, dx, 0.31, -0.1));
  }
  for (const dx of [-0.22, 0.26]) {
    g.add(box(0.09, 0.2, 0.025, 0xfef08a, dx, 0.31, 0.165, gold));
  }

  g.add(pitchedRoof(0.86, 0.26, 0.58, roof, 0.02, 0.54, -0.1));

  // 3. Портик с фронтоном и ступенями по центру
  g.add(box(0.26, 0.03, 0.1, stone, 0.02, 0.045, 0.21));
  for (const dx of [-0.08, 0.12]) {
    g.add(cyl(0.02, 0.022, 0.26, 8, wall, dx, 0.19, 0.2));
  }
  g.add(box(0.12, 0.22, 0.025, 0x78350f, 0.02, 0.17, 0.162));
  g.add(pitchedRoof(0.28, 0.11, 0.12, darkRoof, 0.02, 0.33, 0.2));

  // 4. Барабан обсерватории, патинированный купол и шпиль
  g.add(cyl(0.21, 0.23, 0.22, 16, wall, 0.06, 0.69, -0.1));
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    g.add(
      box(
        0.045,
        0.09,
        0.045,
        0x1e293b,
        0.06 + Math.cos(a) * 0.2,
        0.7,
        -0.1 + Math.sin(a) * 0.2,
      ),
    );
  }
  g.add(cyl(0.16, 0.225, 0.13, 16, copper, 0.06, 0.86, -0.1));
  g.add(cone(0.16, 0.14, 16, copper, 0.06, 0.99, -0.1));
  g.add(cyl(0.012, 0.014, 0.12, 6, gold, 0.06, 1.11, -0.1));

  // 5. Угловая башня с часами (слева спереди)
  g.add(box(0.22, 0.62, 0.22, wall, -0.3, 0.34, 0.1));
  g.add(box(0.25, 0.03, 0.25, trim, -0.3, 0.65, 0.1));
  const clock = cyl(0.055, 0.055, 0.02, 12, 0xfef08a, -0.3, 0.52, 0.212);
  clock.rotation.x = Math.PI / 2;
  g.add(clock);
  const spire = cone(0.16, 0.28, 4, darkRoof, -0.3, 0.8, 0.1);
  spire.rotation.y = Math.PI / 4;
  g.add(spire);

  // 6. Дворик со сквером и армиллярной сферой (справа спереди)
  g.add(box(0.26, 0.03, 0.2, 0x65a30d, 0.27, 0.035, 0.3));
  g.add(cyl(0.045, 0.055, 0.11, 8, trim, 0.27, 0.1, 0.3));
  const ring1 = cyl(0.065, 0.065, 0.014, 14, gold, 0.27, 0.2, 0.3);
  ring1.rotation.x = 0.55;
  g.add(ring1);
  const ring2 = cyl(0.065, 0.065, 0.014, 14, gold, 0.27, 0.2, 0.3);
  ring2.rotation.z = Math.PI / 2 - 0.35;
  g.add(ring2);

  return 1.2;
}

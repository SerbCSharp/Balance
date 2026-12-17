import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildSteelworks(g) {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brightSteel = 0x94a3b8;

  // 1. Тяжёлая бетонно-шлаковая площадка сталелитейного цеха
  g.add(box(0.88, 0.03, 0.88, 0x334155, 0, 0.015, 0));

  // 2. Высокий главный пролёт цеха с мостовым фонарём (слева-сзади)
  g.add(box(0.58, 0.47, 0.56, brick, -0.13, 0.265, -0.1));
  for (const dx of [-0.4, -0.13, 0.14]) {
    g.add(box(0.045, 0.47, 0.6, iron, dx, 0.265, -0.1));
  }
  g.add(pitchedRoof(0.64, 0.26, 0.62, steel, -0.13, 0.5, -0.1));
  g.add(box(0.34, 0.09, 0.16, iron, -0.13, 0.765, -0.1));
  g.add(pitchedRoof(0.38, 0.07, 0.18, brightSteel, -0.13, 0.81, -0.1));

  // 3. Бессемеровский грушевидный конвертер с заревом продувки (справа-сзади)
  for (const dx of [0.16, 0.4]) {
    g.add(box(0.036, 0.31, 0.06, iron, dx, 0.185, -0.12));
  }
  // Цапфы и корпус конвертера
  const trunnion = cyl(0.024, 0.024, 0.26, 8, brightSteel, 0.28, 0.28, -0.12);
  trunnion.rotation.z = Math.PI / 2;
  g.add(trunnion);

  g.add(cyl(0.11, 0.09, 0.2, 14, iron, 0.28, 0.24, -0.12));
  g.add(cyl(0.065, 0.106, 0.14, 14, steel, 0.28, 0.41, -0.12));
  // Ослепительное пламя продувки стали из горловины конвертера
  g.add(cyl(0.075, 0.05, 0.12, 10, 0xf97316, 0.28, 0.53, -0.12));
  g.add(cyl(0.045, 0.03, 0.08, 10, 0xfef08a, 0.28, 0.56, -0.12));

  // Вытяжной зонт и труба над конвертером
  g.add(cyl(0.08, 0.15, 0.14, 12, iron, 0.28, 0.72, -0.12));
  g.add(cyl(0.07, 0.08, 0.34, 12, darkBrick, 0.28, 0.94, -0.12));

  // 4. Изложницы со слитками и штабель стальных балок (спереди)
  for (const dx of [0.18, 0.32]) {
    g.add(box(0.09, 0.14, 0.09, iron, dx, 0.1, 0.28));
    g.add(box(0.06, 0.026, 0.06, 0xf97316, dx, 0.175, 0.28, 0xef4444));
  }

  // Штабель стального проката на поддоне слева спереди
  g.add(box(0.38, 0.025, 0.18, 0x78350f, -0.18, 0.0425, 0.32));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const bx = -0.3 + col * 0.12;
      const by = 0.072 + row * 0.042;
      g.add(box(0.095, 0.032, 0.15, brightSteel, bx, by, 0.32));
    }
  }

  g.userData.chimneys = [{ x: 0.28, y: 1.14, z: -0.12, color: "dark" }];
  g.userData.sparks = [
    { x: 0.28, y: 0.58, z: -0.12, scale: 0.3 },
    { x: 0.28, y: 1.13, z: -0.12, scale: 0.24 },
  ];
  return 1.2;
}

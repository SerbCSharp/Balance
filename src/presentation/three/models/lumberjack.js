import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildLumberjack(g) {
  const darkWood = 0x451a03;
  const wallWood = 0x92400e;
  const logBark = 0x78350f;
  const logCut = 0xfef3c7;

  // 1. Земляной настил лесной делянки с опилками
  g.add(box(0.88, 0.03, 0.88, 0x854d0e, 0, 0.015, 0));

  // 2. Бревенчатая изба лесоруба (слева-сзади)
  // Каменный подклет
  g.add(box(0.48, 0.07, 0.46, 0x64748b, -0.16, 0.055, -0.12));

  // Стены сруба и угловые перерубы
  g.add(box(0.44, 0.34, 0.42, wallWood, -0.16, 0.26, -0.12));
  for (const dx of [-0.37, 0.05]) {
    for (const dz of [-0.32, 0.08]) {
      g.add(box(0.05, 0.34, 0.05, darkWood, dx, 0.26, dz));
    }
  }

  // Двускатная крыша из тёса + коньковый брус
  g.add(pitchedRoof(0.54, 0.28, 0.52, 0x166534, -0.16, 0.43, -0.12));
  g.add(box(0.035, 0.035, 0.54, darkWood, -0.16, 0.71, -0.12));

  // Небольшая каменная труба на крыше
  g.add(box(0.09, 0.26, 0.09, 0x475569, -0.26, 0.62, -0.2));
  g.add(box(0.11, 0.03, 0.11, 0x334155, -0.26, 0.75, -0.2));

  // Дверь, козырёк и светящееся окошко
  g.add(box(0.12, 0.23, 0.03, darkWood, -0.22, 0.19, 0.095));
  g.add(box(0.18, 0.03, 0.1, darkWood, -0.22, 0.32, 0.13));
  g.add(box(0.09, 0.09, 0.03, 0xfef08a, -0.04, 0.28, 0.095, 0xf59e0b));

  // 3. Навес и штабель заготовленных брёвен (справа)
  // Опорные столбы и односкатный навес
  for (const dx of [0.14, 0.4]) {
    for (const dz of [-0.28, 0.24]) {
      g.add(box(0.035, 0.38, 0.035, darkWood, dx, 0.21, dz));
    }
  }
  const shedRoof = box(0.34, 0.03, 0.6, 0x78350f, 0.27, 0.41, -0.02);
  shedRoof.rotation.z = -0.18;
  g.add(shedRoof);

  // Штабель круглых брёвен со светлыми спилами
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3 - row; col++) {
      const lx = 0.19 + col * 0.08 + row * 0.04;
      const ly = 0.07 + row * 0.07;
      const log = cyl(0.04, 0.04, 0.46, 8, logBark, lx, ly, -0.02);
      log.rotation.x = Math.PI / 2;
      g.add(log);

      // Светлый торец бревна спереди
      const cut = cyl(0.032, 0.032, 0.465, 8, logCut, lx, ly, -0.02);
      cut.rotation.x = Math.PI / 2;
      g.add(cut);
    }
  }

  // 4. Колода для колки дров с воткнутым топором и козлы с бревном (спереди)
  // Колода и колун
  g.add(cyl(0.085, 0.095, 0.14, 10, logBark, -0.24, 0.09, 0.29));
  g.add(cyl(0.075, 0.075, 0.01, 10, logCut, -0.24, 0.16, 0.29));
  // Лезвие топора и топорище
  g.add(box(0.02, 0.09, 0.07, 0x94a3b8, -0.24, 0.19, 0.29));
  const handle = box(0.022, 0.22, 0.025, 0xb45309, -0.24, 0.27, 0.33);
  handle.rotation.x = 0.45;
  g.add(handle);

  // Рассыпанные поленья вокруг колоды
  g.add(box(0.09, 0.035, 0.04, logCut, -0.35, 0.04, 0.33));
  g.add(box(0.08, 0.035, 0.04, logBark, -0.13, 0.04, 0.36));

  // Деревянные козлы для пилки и свежеспиленный пень (спереди справа)
  for (const dz of [0.28, 0.4]) {
    const leg1 = box(0.025, 0.22, 0.025, darkWood, 0.02, 0.12, dz);
    leg1.rotation.z = 0.35;
    g.add(leg1);

    const leg2 = box(0.025, 0.22, 0.025, darkWood, 0.02, 0.12, dz);
    leg2.rotation.z = -0.35;
    g.add(leg2);
  }
  const sawnLog = cyl(0.042, 0.042, 0.28, 8, logBark, 0.02, 0.19, 0.34);
  sawnLog.rotation.x = Math.PI / 2;
  g.add(sawnLog);

  // Свежий пень сбоку
  g.add(cyl(0.07, 0.09, 0.11, 8, logBark, 0.3, 0.07, 0.36));
  g.add(cyl(0.062, 0.062, 0.01, 8, logCut, 0.3, 0.125, 0.36));

  // Координаты трубы для лёгкого печного дыма
  g.userData.chimneys = [{ x: -0.26, y: 0.77, z: -0.2, color: "light" }];

  return 0.85;
}

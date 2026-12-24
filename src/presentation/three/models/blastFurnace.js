import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildBlastFurnace(g) {
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const lavaOrange = 0xf97316;
  const lavaYellow = 0xfef08a;
  const sandBed = 0xd6cbb9;

  // 1. Каменно-шлаковый двор доменной мануфактуры с поребриком
  g.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  g.add(box(0.84, 0.01, 0.84, stone, 0, 0.035, 0));

  // 2. Высокая ренессансная доменная печь (Stückofen) с контрфорсами и железными стяжками (по центру-сзади)
  const fx = -0.02;
  const fz = -0.14;

  // Массивный каменный фундамент горна
  g.add(box(0.42, 0.08, 0.42, darkStone, fx, 0.075, fz));

  // Нижний широкий ярус горна и распара из огнеупорного кирпича (y = 0.11..0.47)
  g.add(box(0.36, 0.36, 0.36, brick, fx, 0.295, fz));

  // Ступенчатые кирпичные контрфорсы по углам против термического распора
  for (const dx of [fx - 0.175, fx + 0.175]) {
    for (const dz of [fz - 0.175, fz + 0.175]) {
      g.add(box(0.055, 0.38, 0.055, darkBrick, dx, 0.295, dz));
    }
  }

  // Кованые железные стяжные ленты вокруг шахты печи
  for (const hy of [0.22, 0.36, 0.46]) {
    g.add(box(0.385, 0.016, 0.385, iron, fx, hy, fz));
  }

  // Сужающийся верхний ярус шахты и колошниковая площадка (y = 0.48..0.86)
  g.add(box(0.3, 0.26, 0.3, darkBrick, fx, 0.605, fz));
  g.add(box(0.32, 0.016, 0.32, iron, fx, 0.66, fz));
  g.add(box(0.35, 0.028, 0.35, lightStone, fx, 0.745, fz));

  // Ограждение колошниковой площадки и вытяжная труба колошника
  for (const dz of [fz - 0.16, fz + 0.16]) {
    g.add(box(0.34, 0.014, 0.014, iron, fx, 0.81, dz));
  }
  for (const dx of [fx - 0.16, fx + 0.16]) {
    for (const dz of [fz - 0.16, fz + 0.16]) {
      g.add(box(0.014, 0.06, 0.014, iron, dx, 0.785, dz));
    }
  }
  g.add(cyl(0.095, 0.115, 0.24, 12, darkBrick, fx, 0.875, fz));
  g.add(cyl(0.115, 0.115, 0.024, 12, iron, fx, 0.995, fz));

  // Пылающий чугунный горн (летка) спереди печи
  g.add(box(0.18, 0.16, 0.036, darkStone, fx, 0.185, fz + 0.185));
  g.add(box(0.115, 0.105, 0.042, lavaOrange, fx, 0.168, fz + 0.19, 0xef4444));
  g.add(box(0.065, 0.06, 0.048, lavaYellow, fx, 0.155, fz + 0.194, 0xf59e0b));

  // 3. Литейный двор: песчаная форма, огненная канава с жидким чугуном и слитки-«свинки» (спереди)
  g.add(box(0.34, 0.018, 0.28, sandBed, fx, 0.046, 0.22));
  g.add(box(0.36, 0.024, 0.022, darkWood, fx, 0.048, 0.36));

  // Главный ручей расплавленного чугуна и боковые ответвления в изложницы
  g.add(box(0.034, 0.014, 0.25, lavaOrange, fx, 0.056, 0.18, 0xef4444));
  g.add(box(0.016, 0.016, 0.23, lavaYellow, fx, 0.058, 0.18, 0xf59e0b));
  for (const iz of [0.16, 0.22, 0.28]) {
    g.add(box(0.22, 0.014, 0.022, lavaOrange, fx, 0.056, iz, 0xef4444));
  }

  // Штабель остывших серых чугунных чушек рядом с формой
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      g.add(
        box(
          0.032,
          0.024,
          0.11,
          steel,
          0.22 + col * 0.038,
          0.052 + row * 0.026,
          0.26,
        ),
      );
    }
  }

  // 4. Живая анимация: водяное колесо воздуходувных мехов и кожаные меха (слева)
  const wx = -0.34;
  const wz = -0.08;

  // Деревянный водоподводящий лоток (акведук) на опорах и каменный сливной канал
  g.add(box(0.09, 0.02, 0.46, darkStone, wx, 0.045, wz + 0.06));
  g.add(box(0.05, 0.024, 0.44, 0x0ea5e9, wx, 0.048, wz + 0.06));
  g.add(box(0.075, 0.028, 0.36, oakWood, wx, 0.48, wz - 0.18));
  g.add(box(0.045, 0.018, 0.34, 0x38bdf8, wx, 0.496, wz - 0.18));
  for (const pz of [-0.34, -0.2]) {
    g.add(box(0.032, 0.44, 0.032, darkWood, wx, 0.25, pz));
  }

  // Стойки подшипников вала водяного колеса
  for (const sx of [wx - 0.055, wx + 0.055]) {
    g.add(box(0.026, 0.26, 0.03, darkWood, sx, 0.16, wz));
  }

  // Вращающееся водяное колесо (rotor, ось X)
  const rotor = new THREE.Group();
  rotor.position.set(wx, 0.26, wz);
  const wheelRim = cyl(0.18, 0.18, 0.065, 16, oakWood, 0, 0, 0);
  wheelRim.rotation.z = Math.PI / 2;
  rotor.add(wheelRim);
  const wheelInner = cyl(0.135, 0.135, 0.07, 16, darkWood, 0, 0, 0);
  wheelInner.rotation.z = Math.PI / 2;
  rotor.add(wheelInner);
  for (let i = 0; i < 8; i++) {
    const paddle = box(0.076, 0.39, 0.014, warmTimber, 0, 0, 0);
    paddle.rotation.x = (i * Math.PI) / 4;
    rotor.add(paddle);
  }
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  // Воздуходувный кожух и клинчатые кожаные меха с железной фурмой в горн
  g.add(box(0.14, 0.14, 0.18, oakWood, -0.24, 0.16, -0.14));
  g.add(box(0.15, 0.018, 0.19, darkWood, -0.24, 0.235, -0.14));
  const tuyere = cyl(0.018, 0.024, 0.12, 8, iron, -0.16, 0.17, -0.14);
  tuyere.rotation.z = Math.PI / 2;
  g.add(tuyere);

  // 5. Колошниковый загрузочный мост-пандус и бункеры руды и угля (справа)
  const ramp = box(0.34, 0.024, 0.12, oakWood, 0.26, 0.59, -0.14);
  ramp.rotation.z = -0.58;
  g.add(ramp);

  // Опоры загрузочной эстакады точно до нижнего края настила (без коротких обрубков)
  for (const [rx, rh] of [
    [0.23, 0.57],
    [0.35, 0.49],
  ]) {
    for (const rz of [-0.19, -0.09]) {
      g.add(box(0.024, rh, 0.024, darkWood, rx, 0.04 + rh / 2, rz));
    }
  }

  // Деревянные лари-бункеры с железной рудой и древесным углём справа
  g.add(box(0.18, 0.12, 0.16, oakWood, 0.31, 0.095, 0.08));
  g.add(box(0.15, 0.04, 0.13, 0xc2410c, 0.31, 0.165, 0.08));

  g.add(box(0.18, 0.12, 0.16, darkWood, 0.31, 0.095, 0.28));
  g.add(box(0.15, 0.04, 0.13, 0x18181b, 0.31, 0.165, 0.28));

  // Навес над углём от дождя
  const coalRoof = pitchedRoof(0.21, 0.08, 0.2, warmTimber, 0.31, 0.26, 0.27);
  coalRoof.rotation.y = Math.PI / 2;
  g.add(coalRoof);
  for (const dx of [0.23, 0.39]) {
    for (const dz of [0.19, 0.35]) {
      g.add(box(0.02, 0.22, 0.02, darkWood, dx, 0.15, dz));
    }
  }

  // 6. Дым из колошника и снопы искр из чугунной летки
  g.userData.chimneys = [{ x: fx, y: 1.02, z: fz, color: "dark" }];
  g.userData.sparks = [{ x: fx, y: 0.17, z: fz + 0.22, scale: 0.24 }];

  return 1.04;
}

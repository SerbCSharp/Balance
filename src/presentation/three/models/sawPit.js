import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildSawPit(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const logBark = 0x92400e;
  const warmTimber = 0xb45309;
  const freshPlank = 0xfef3c7;
  const cutCream = 0xfde68a;
  const sawdust = 0xd97706;
  const stone = 0x64748b;
  const lightStone = 0x94a3b8;
  const iron = 0x334155;

  // 1. Земляная площадка двора с россыпью свежих золотистых опилок вокруг ямы (верх на y = 0.028)
  g.add(box(0.88, 0.028, 0.88, 0x78716c, 0, 0.014, 0));
  g.add(box(0.62, 0.01, 0.52, sawdust, -0.06, 0.033, -0.05));

  // 2. Углублённая пильная яма с бревенчатым окладом и лежнями
  const pitX = -0.06;
  const pitZ = -0.05;

  // Тёмная глубина ямы (y = 0.038..0.046)
  g.add(box(0.48, 0.008, 0.34, 0x0f172a, pitX, 0.042, pitZ));

  // Два венца толстых дубовых брёвен сруба вокруг ямы (y = 0.038..0.094)
  for (let row = 0; row < 2; row++) {
    const ry = 0.052 + row * 0.028;
    const col = row === 0 ? darkWood : oakWood;

    for (const dz of [-0.185, 0.185]) {
      const sideLog = cyl(0.017, 0.017, 0.56, 8, col, pitX, ry, pitZ + dz);
      sideLog.rotation.z = Math.PI / 2;
      g.add(sideLog);
    }
    for (const dx of [-0.26, 0.26]) {
      const endLog = cyl(0.017, 0.017, 0.41, 8, col, pitX + dx, ry, pitZ);
      endLog.rotation.x = Math.PI / 2;
      g.add(endLog);
    }
  }

  // Продольные мостки верхнего пильщика («top-man») поверх сруба
  for (const dz of [-0.145, 0.145]) {
    g.add(box(0.52, 0.016, 0.065, warmTimber, pitX, 0.098, pitZ + dz));
  }

  // Приставная лестница нижнего пильщика («pit-man») с правого торца ямы
  for (const lz of [-0.035, 0.035]) {
    const rail = box(0.18, 0.014, 0.014, darkWood, pitX + 0.19, 0.072, pitZ + lz);
    rail.rotation.z = -0.52;
    g.add(rail);
  }
  for (let s = 0; s < 3; s++) {
    g.add(
      box(
        0.012,
        0.01,
        0.082,
        oakWood,
        pitX + 0.14 + s * 0.045,
        0.048 + s * 0.025,
        pitZ,
      ),
    );
  }

  // 3. Поперечные дубовые лежни-козлы и обтёсанный в брус ствол на пилении
  for (const dx of [-0.22, 0.1]) {
    g.add(box(0.048, 0.04, 0.42, darkWood, dx, 0.126, pitZ));
    g.add(box(0.056, 0.022, 0.14, iron, dx, 0.152, pitZ));
  }

  // Крупное бревно, уложенное на лежни над самой ямой (центр на y = 0.205)
  const log = cyl(0.064, 0.064, 0.58, 12, logBark, pitX, 0.205, pitZ);
  log.rotation.z = Math.PI / 2;
  g.add(log);

  const logCore = cyl(0.054, 0.054, 0.592, 12, cutCream, pitX, 0.205, pitZ);
  logCore.rotation.z = Math.PI / 2;
  g.add(logCore);

  // Продольный распил в передней половине бревна с забитым деревянным клином
  g.add(box(0.32, 0.132, 0.014, freshPlank, pitX - 0.11, 0.205, pitZ));
  g.add(box(0.036, 0.055, 0.022, darkWood, pitX - 0.18, 0.28, pitZ));

  // 4. Возвратно-поступательное движение двуручной продольной пилы вверх-вниз в распиле!
  const rotor = new THREE.Group();
  rotor.position.set(pitX + 0.05, 0.265, pitZ);

  // Стальное полотно продольной пилы с зубьями
  const sawBlade = box(0.048, 0.34, 0.008, lightStone, 0, -0.02, 0);
  sawBlade.rotation.z = -0.12;
  rotor.add(sawBlade);

  // Верхняя и нижняя поперечные рукояти пильщиков
  rotor.add(box(0.15, 0.022, 0.022, darkWood, -0.02, 0.145, 0));
  rotor.add(box(0.15, 0.022, 0.022, darkWood, 0.02, -0.185, 0));

  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";
  g.userData.rotorMode = "reciprocating";
  g.userData.rotorAmp = 0.055;

  // 5. Каркасный навес над пильной ямой с раскосами и ветровыми досками
  for (const dx of [-0.36, 0.24]) {
    for (const dz of [-0.31, 0.21]) {
      g.add(box(0.044, 0.5, 0.044, darkWood, dx, 0.278, dz));
    }
    g.add(box(0.036, 0.036, 0.56, darkWood, dx, 0.525, pitZ));
  }

  for (const [bx, rot] of [
    [-0.31, -0.68],
    [0.19, 0.68],
  ]) {
    const brace = box(0.024, 0.15, 0.024, darkWood, bx, 0.47, 0.21);
    brace.rotation.z = rot;
    g.add(brace);
  }

  g.add(pitchedRoof(0.72, 0.25, 0.62, warmTimber, pitX, 0.542, pitZ));
  g.add(box(0.038, 0.038, 0.64, darkWood, pitX, 0.792, pitZ));

  // Причелины на переднем фронтоне навеса
  for (const [sx, rot] of [
    [-0.24, 0.61],
    [0.12, -0.61],
  ]) {
    const barge = box(0.43, 0.024, 0.028, darkWood, sx, 0.672, 0.258);
    barge.rotation.z = rot;
    g.add(barge);
  }

  // Подвешенная лучковая пила и угольник на переднем левом столбе
  g.add(box(0.012, 0.16, 0.04, lightStone, -0.36, 0.34, 0.24));
  g.add(box(0.024, 0.028, 0.028, oakWood, -0.36, 0.43, 0.24));

  // 6. Штабель готовых струганых досок на прокладках (слева спереди)
  g.add(box(0.42, 0.024, 0.17, darkWood, -0.14, 0.04, 0.33));
  for (let row = 0; row < 3; row++) {
    const py = 0.064 + row * 0.038;
    g.add(box(0.4, 0.024, 0.15, freshPlank, -0.14, py, 0.33));
    if (row < 2) {
      g.add(box(0.024, 0.014, 0.16, darkWood, -0.27, py + 0.019, 0.33));
      g.add(box(0.024, 0.014, 0.16, darkWood, -0.01, py + 0.019, 0.33));
    }
  }

  // 7. Козлы для окорки брёвен и запас кругляка (справа) + куча опилок
  g.add(box(0.22, 0.022, 0.46, darkWood, 0.34, 0.039, -0.05));
  for (const [lx, ly] of [
    [0.29, 0.094],
    [0.39, 0.094],
    [0.34, 0.168],
  ]) {
    const spareLog = cyl(0.046, 0.046, 0.46, 10, logBark, lx, ly, -0.05);
    spareLog.rotation.x = Math.PI / 2;
    g.add(spareLog);

    const endF = cyl(0.037, 0.037, 0.008, 10, cutCream, lx, ly, 0.182);
    endF.rotation.x = Math.PI / 2;
    g.add(endF);
  }

  // Куча свежих опилок и деревянная лопата (справа спереди)
  g.add(box(0.2, 0.055, 0.15, 0xfacc15, 0.28, 0.055, 0.33));
  g.add(box(0.13, 0.04, 0.1, cutCream, 0.28, 0.095, 0.33));
  g.add(box(0.045, 0.065, 0.014, stone, 0.16, 0.065, 0.33));
  const shovel = box(0.016, 0.22, 0.016, oakWood, 0.16, 0.17, 0.35);
  shovel.rotation.x = 0.24;
  g.add(shovel);

  return 0.88;
}

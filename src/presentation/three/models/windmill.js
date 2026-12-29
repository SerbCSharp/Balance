import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";
import {
  buildArchedPortal,
  buildTimberLouvreWindow,
} from "../prefabs/era2Prefabs.js";

function buildRenaissanceWindmill() {
  // Архитектура II эпохи (Ренессанс — Голландско-итальянская башенная мельница XVI века с галереей и парусными крыльями)
  const m = new THREE.Group();
  const earthGround = 0x57534e;
  const fieldStone = 0x64748b;
  const darkStone = 0x475569;
  const warmStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const limePlaster = 0xfef3c7;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const shingleRoof = 0x7c2d12;
  const sailCloth = 0xf8fafc;
  const sackCloth = 0xfef3c7;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Загородная утрамбованная площадка и круговая дорожка вокруг мельницы
  m.add(cyl(0.45, 0.47, 0.026, 20, earthGround, 0, 0.013, 0));
  m.add(cyl(0.36, 0.38, 0.012, 16, darkStone, 0, 0.03, 0));

  // 2. Каменное основание восьмигранной башни и вынесенный арочный портал (префаб buildArchedPortal)
  m.add(cyl(0.175, 0.205, 0.285, 8, fieldStone, 0, 0.178, 0));
  m.add(cyl(0.186, 0.186, 0.022, 8, travertine, 0, 0.326, 0));

  m.add(
    buildArchedPortal({
      x: 0,
      z: 0.186,
      baseY: 0.036,
      innerR: 0.037,
      pillarW: 0.022,
      doorH: 0.135,
      depth: 0.042,
      stoneColor: warmStone,
      keystoneColor: travertine,
      doorColor: oakWood,
    }),
  );

  // 3. Высокий стройный фахверковый ярус мельницы и технологическая галерея-балкон (y = 0.336..0.77)
  m.add(cyl(0.135, 0.172, 0.435, 8, limePlaster, 0, 0.554, 0));

  // Восемь наклонных дубовых угловых стоек фахверка
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    const r = 0.15;
    const post = box(
      0.018,
      0.438,
      0.018,
      darkWood,
      Math.cos(a) * r,
      0.554,
      Math.sin(a) * r,
    );
    post.rotation.y = -a;
    post.rotation.z = 0.055;
    m.add(post);
  }

  // Деревянная галерея вокруг башни для управления парусами и хвостом-водилом (r = 0.215 < hubZ = 0.228)
  const galY = 0.51;
  m.add(cyl(0.215, 0.215, 0.016, 12, oakWood, 0, galY, 0));
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rPost = 0.203;
    m.add(
      box(
        0.013,
        0.068,
        0.013,
        darkWood,
        Math.cos(a) * rPost,
        galY + 0.042,
        Math.sin(a) * rPost,
      ),
    );
    const strut = box(
      0.013,
      0.092,
      0.013,
      darkWood,
      Math.cos(a) * 0.172,
      galY - 0.036,
      Math.sin(a) * 0.172,
    );
    strut.rotation.y = -a;
    strut.rotation.z = -0.58;
    m.add(strut);
  }
  for (const ry of Array.of(galY + 0.045, galY + 0.072)) {
    for (let i = 0; i < 8; i++) {
      const a1 = (i * Math.PI) / 4;
      const a2 = ((i + 1) * Math.PI) / 4;
      const mx = ((Math.cos(a1) + Math.cos(a2)) * 0.203) / 2;
      const mz = ((Math.sin(a1) + Math.sin(a2)) * 0.203) / 2;
      const seg = box(0.16, 0.009, 0.009, warmTimber, mx, ry, mz);
      seg.rotation.y = -(a1 + a2) / 2 + Math.PI / 2;
      m.add(seg);
    }
  }

  // Жалюзийные вентиляционные окошки мельницы (префаб buildTimberLouvreWindow)
  for (const [wy, wz] of Array.of(
    Array.of(0.42, 0.162),
    Array.of(0.65, 0.143),
  )) {
    const louvre = buildTimberLouvreWindow({
      x: 0,
      y: wy,
      z: wz,
      w: 0.052,
      h: 0.064,
      slatCount: 3,
      frameColor: darkWood,
      slatColor: warmTimber,
    });
    louvre.rotation.x = -0.085;
    m.add(louvre);
  }

  // 4. Поворотный деревянный шатёр-оголовок со шпилем и хвостовым водилом (сзади)
  m.add(cyl(0.145, 0.145, 0.022, 8, darkWood, 0, 0.78, 0));
  m.add(cone(0.17, 0.21, 8, shingleRoof, 0, 0.895, 0));
  m.add(cyl(0.007, 0.011, 0.06, 8, brass, 0, 1.025, 0));

  // Хвостовое бревно-водило для разворота шатра на ветер (сзади, -Z)
  const tailPole = box(0.016, 0.68, 0.016, oakWood, 0, 0.56, -0.23);
  tailPole.rotation.x = 0.36;
  m.add(tailPole);

  // 5. Главный ветряной вал и 4 парусных крыла размахом 0.50 (ось Z)
  const hubY = 0.845;
  const hubZ = 0.228;

  const windShaft = cyl(0.024, 0.028, 0.24, 10, darkWood, 0, hubY - 0.01, 0.12);
  windShaft.rotation.x = Math.PI / 2 - 0.08;
  m.add(windShaft);

  const medRotor = new THREE.Group();
  medRotor.position.set(0, hubY, hubZ);
  medRotor.rotation.x = -0.08;

  const hub = cyl(0.034, 0.034, 0.062, 12, iron, 0, 0, 0);
  hub.rotation.x = Math.PI / 2;
  medRotor.add(hub);

  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Group();
    blade.rotation.z = (i * Math.PI) / 2;

    blade.add(box(0.022, 0.5, 0.024, darkWood, 0, 0.25, 0));
    blade.add(box(0.009, 0.37, 0.01, warmTimber, 0.095, 0.3, 0.014));
    for (let r = 0; r < 6; r++) {
      blade.add(
        box(0.11, 0.009, 0.01, warmTimber, 0.048, 0.14 + r * 0.062, 0.014),
      );
    }
    blade.add(box(0.092, 0.35, 0.005, sailCloth, 0.05, 0.3, 0.004));

    medRotor.add(blade);
  }
  m.add(medRotor);

  // 6. Запасной мельничный жёрнов у цоколя и мешки с зерном и мукой на поддоне
  const millstone = cyl(0.056, 0.056, 0.022, 14, travertine, -0.22, 0.085, 0.12);
  millstone.rotation.x = Math.PI / 2 - 0.22;
  m.add(millstone);
  const eyeHole = cyl(0.016, 0.016, 0.026, 10, darkWood, -0.22, 0.085, 0.12);
  eyeHole.rotation.x = Math.PI / 2 - 0.22;
  m.add(eyeHole);

  m.add(box(0.16, 0.016, 0.13, darkWood, 0.21, 0.034, 0.21));
  for (const [mx, mz, h, col] of Array.of(
    Array.of(0.17, 0.19, 0.09, sackCloth),
    Array.of(0.24, 0.2, 0.085, sailCloth),
    Array.of(0.2, 0.25, 0.08, sackCloth),
  )) {
    m.add(cyl(0.03, 0.036, h, 8, col, mx, 0.042 + h * 0.5, mz));
    m.add(cyl(0.033, 0.033, 0.009, 8, oakWood, mx, 0.042 + h * 0.72, mz));
  }

  return { group: m, rotor: medRotor };
}

function buildModernWindmill() {
  // Архитектура IV эпохи (Электричество — Электрифицированный вальцовый мукомольный комбинат с зерновыми силосами)
  const m = new THREE.Group();
  const asphalt = 0x64748b;
  const concrete = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const brightCyan = 0x38bdf8;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const zinc = 0xcbd5e1;
  const flourWhite = 0xffffff;

  // 1. Бетонная площадка мукомольного комбината
  m.add(box(0.9, 0.03, 0.9, asphalt, 0, 0.015, 0));
  m.add(box(0.84, 0.014, 0.84, concrete, 0, 0.034, 0));

  // 2. Трёхэтажный вальцовый размольный корпус с норийной башней (слева-сзади)
  m.add(box(0.46, 0.56, 0.46, wallWhite, -0.17, 0.31, -0.14));
  m.add(box(0.48, 0.04, 0.48, accentBlue, -0.17, 0.58, -0.14));
  m.add(pitchedRoof(0.5, 0.14, 0.5, steel, -0.17, 0.6, -0.14));

  // Ленточные окна этажей вальцового цеха
  for (const fy of Array.of(0.24, 0.44)) {
    m.add(box(0.34, 0.11, 0.024, 0xbae6fd, -0.17, fy, 0.095, brightCyan));
  }

  // Высокая норийная башня-элеватор с галереей на силосы
  m.add(box(0.16, 0.74, 0.18, wallWhite, -0.02, 0.4, -0.22));
  m.add(box(0.18, 0.035, 0.2, accentBlue, -0.02, 0.76, -0.22));
  m.add(box(0.44, 0.065, 0.12, steel, 0.16, 0.66, -0.22));

  // 3. Три высоких цилиндрических силоса для зерна и муки (справа-сзади)
  for (const [sx, sz] of Array.of(
    Array.of(0.18, -0.27),
    Array.of(0.34, -0.27),
    Array.of(0.26, -0.07),
  )) {
    m.add(cyl(0.078, 0.078, 0.6, 16, zinc, sx, 0.33, sz));
    m.add(cone(0.088, 0.095, 16, accentBlue, sx, 0.675, sz));
  }

  // 4. Крышная турбина аспирации и обеспыливания (modRotor)
  m.add(cyl(0.065, 0.075, 0.04, 14, steel, -0.24, 0.66, -0.14));
  m.add(cyl(0.055, 0.055, 0.044, 14, iron, -0.24, 0.662, -0.14));
  const modRotor = new THREE.Group();
  modRotor.position.set(-0.24, 0.69, -0.14);
  modRotor.add(box(0.11, 0.01, 0.02, brightCyan, 0, 0, 0, accentBlue));
  modRotor.add(box(0.02, 0.01, 0.11, brightCyan, 0, 0, 0, accentBlue));
  m.add(modRotor);

  // 5. Погрузочная рампа и паллеты с мешками сортовой муки (спереди)
  m.add(box(0.74, 0.055, 0.22, concrete, 0, 0.062, 0.28));
  m.add(box(0.76, 0.024, 0.2, accentBlue, 0, 0.31, 0.26));
  for (const [px, py] of Array.of(
    Array.of(-0.24, 0.115),
    Array.of(-0.08, 0.115),
    Array.of(-0.16, 0.168),
    Array.of(0.12, 0.115),
    Array.of(0.28, 0.115),
    Array.of(0.2, 0.168),
  )) {
    m.add(box(0.13, 0.045, 0.15, flourWhite, px, py, 0.28));
    m.add(box(0.134, 0.012, 0.154, accentBlue, px, py, 0.28));
  }

  return { group: m, rotor: modRotor };
}

export function buildWindmill(g) {
  const ren = buildRenaissanceWindmill();
  const mod = buildModernWindmill();
  mod.group.visible = false;

  // Ориентируем локальную ось Z крышной турбины современной стадии вертикально вверх (по оси Y)
  const modPivot = new THREE.Group();
  modPivot.position.copy(mod.rotor.position);
  modPivot.rotation.x = Math.PI / 2;
  mod.rotor.position.set(0, 0, 0);
  mod.rotor.rotation.x = -Math.PI / 2;
  modPivot.add(mod.rotor);
  mod.group.add(modPivot);

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(ren.rotor, modPivot);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "z";

  g.add(ren.group, mod.group);
  g.userData.eraModels = {
    medieval: ren.group,
    modern: mod.group,
  };

  return 1.06;
}

import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalFineryForge() {
  // Архитектура II эпохи (Ренессанс — Вододействующий кричный горн с хвостовым молотом XVI века)
  const m = new THREE.Group();
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const coppiTile = 0xb91c1c;
  const limePlaster = 0xfef3c7;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brightSteel = 0xcbd5e1;

  // 1. Булыжный двор кричной мануфактуры с каменным поребриком (верх мостовой y = 0.04)
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, stone, 0, 0.035, 0));

  // 2. Ренессансный кузнечный корпус с угловым рустом и черепичной кровлей coppi (по центру-сзади)
  const hx = 0.02;
  const hz = -0.15;

  m.add(box(0.46, 0.06, 0.42, darkStone, hx, 0.065, hz));
  m.add(box(0.42, 0.34, 0.38, limePlaster, hx, 0.265, hz));
  m.add(box(0.45, 0.026, 0.41, travertine, hx, 0.445, hz));

  // Массивные дубовые угловые стойки и пояс обвязки (вместо парадного руста)
  for (const dx of [hx - 0.198, hx + 0.198]) {
    for (const dz of [hz - 0.178, hz + 0.178]) {
      m.add(box(0.032, 0.35, 0.032, darkWood, dx, 0.265, dz));
    }
  }
  m.add(box(0.435, 0.024, 0.395, darkWood, hx, 0.265, hz));

  // Двускатная терракотовая кровля coppi с глубоким выносом на резных деревянных консолях
  m.add(pitchedRoof(0.5, 0.2, 0.46, coppiTile, hx, 0.46, hz));
  m.add(box(0.032, 0.032, 0.48, darkWood, hx, 0.66, hz));
  for (const cx of [hx - 0.17, hx, hx + 0.17]) {
    m.add(box(0.02, 0.028, 0.055, darkWood, cx, 0.448, hz + 0.2));
  }

  // Окованная дверь и окно со ставнями в каменных наличниках (без крестов)
  m.add(box(0.115, 0.2, 0.024, oakWood, hx - 0.08, 0.195, hz + 0.192));
  for (const hy of [0.145, 0.245]) {
    m.add(box(0.1, 0.012, 0.028, iron, hx - 0.08, hy, hz + 0.194));
  }
  m.add(box(0.095, 0.105, 0.022, travertine, hx + 0.09, 0.3, hz + 0.192));
  m.add(
    box(0.072, 0.082, 0.026, 0xfef08a, hx + 0.09, 0.3, hz + 0.195, 0xf59e0b),
  );

  // 3. Массивный кричный горн с пылающим устьем и тосканской трубой (слева-сзади)
  const fx = -0.27;
  const fz = -0.17;

  m.add(box(0.24, 0.38, 0.3, brick, fx, 0.225, fz));
  for (const hy of [0.16, 0.32]) {
    m.add(box(0.254, 0.014, 0.314, iron, fx, hy, fz));
  }

  // Пылающее устье кричного горна
  m.add(box(0.15, 0.14, 0.026, darkStone, fx, 0.195, fz + 0.154));
  m.add(box(0.1, 0.095, 0.03, 0xf97316, fx, 0.18, fz + 0.158, 0xef4444));
  m.add(box(0.06, 0.058, 0.034, 0xfef08a, fx, 0.168, fz + 0.161, 0xf59e0b));

  // Высокая кирпичная дымовая труба кричного горна с тосканским искрогасителем (верх y = 0.96)
  m.add(box(0.15, 0.44, 0.15, darkBrick, -0.22, 0.63, -0.22));
  m.add(box(0.19, 0.024, 0.19, travertine, -0.22, 0.85, -0.22));
  m.add(box(0.17, 0.048, 0.17, brick, -0.22, 0.885, -0.22));
  m.add(box(0.2, 0.024, 0.2, travertine, -0.22, 0.92, -0.22));

  // 4. Живая анимация: водяное колесо, акведук и кулачковый вал хвостового молота (справа)
  const wx = 0.34;
  const wz = -0.06;

  // Каменный водоотводный канал и верхний деревянный лоток-акведук
  m.add(box(0.09, 0.02, 0.48, darkStone, wx, 0.045, wz + 0.05));
  m.add(box(0.05, 0.024, 0.46, 0x0ea5e9, wx, 0.048, wz + 0.05));
  m.add(box(0.075, 0.026, 0.34, oakWood, wx, 0.46, wz - 0.17));
  m.add(box(0.045, 0.018, 0.32, 0x38bdf8, wx, 0.475, wz - 0.17));
  for (const pz of [-0.32, -0.18]) {
    m.add(box(0.03, 0.42, 0.03, darkWood, wx, 0.24, pz));
  }

  // Стойки подшипников кулачкового вала
  for (const sx of [0.16, 0.29, 0.39]) {
    m.add(box(0.026, 0.26, 0.03, darkWood, sx, 0.165, wz));
  }

  // Вращающееся водяное колесо с кулачковым валом (medRotor, ось X)
  const medRotor = new THREE.Group();
  medRotor.position.set(wx, 0.255, wz);
  const wheelRim = cyl(0.17, 0.17, 0.062, 16, oakWood, 0, 0, 0);
  wheelRim.rotation.z = Math.PI / 2;
  medRotor.add(wheelRim);
  const wheelInner = cyl(0.128, 0.128, 0.068, 16, darkWood, 0, 0, 0);
  wheelInner.rotation.z = Math.PI / 2;
  medRotor.add(wheelInner);
  for (let i = 0; i < 8; i++) {
    const paddle = box(0.074, 0.37, 0.014, warmTimber, 0, 0, 0);
    paddle.rotation.x = (i * Math.PI) / 4;
    medRotor.add(paddle);
  }
  // Вал и кулачки привода хвостового молота (тянутся влево к рычагу молота)
  const camShaft = cyl(0.022, 0.022, 0.24, 10, oakWood, -0.1, 0, 0);
  camShaft.rotation.z = Math.PI / 2;
  medRotor.add(camShaft);
  for (let c = 0; c < 4; c++) {
    const cam = box(0.028, 0.072, 0.018, iron, -0.16, 0, 0);
    cam.rotation.x = (c * Math.PI) / 2;
    medRotor.add(cam);
  }
  m.add(medRotor);

  // 5. Хвостовой кузнечный молот на дубовой станине, наковальня с раскалённой крицей и кадка закалки
  const anvilX = 0.05;
  const anvilZ = 0.17;

  // Станина молота и дубовое рычажное рукоятище с массивным железным бойком
  m.add(box(0.032, 0.24, 0.032, darkWood, 0.13, 0.155, 0.07));
  const helve = box(0.036, 0.036, 0.28, oakWood, 0.11, 0.245, 0.06);
  helve.rotation.y = 0.42;
  helve.rotation.x = 0.12;
  m.add(helve);
  m.add(box(0.065, 0.085, 0.055, iron, anvilX + 0.01, 0.245, anvilZ - 0.01));

  // Массивный дубовый стул и наковальня с раскалённой крицей
  m.add(cyl(0.072, 0.082, 0.11, 10, oakWood, anvilX, 0.092, anvilZ));
  m.add(box(0.14, 0.048, 0.065, steel, anvilX, 0.168, anvilZ));
  m.add(box(0.075, 0.022, 0.036, 0xf97316, anvilX, 0.2, anvilZ, 0xef4444));

  // Дубовая кадка закалки с водой и железными обручами
  m.add(cyl(0.046, 0.042, 0.11, 10, warmTimber, -0.1, 0.092, 0.17));
  for (const hy of [0.068, 0.125]) {
    m.add(cyl(0.048, 0.048, 0.011, 10, iron, -0.1, hy, 0.17));
  }
  m.add(cyl(0.038, 0.038, 0.008, 10, 0x0ea5e9, -0.1, 0.148, 0.17));

  // 6. Сырьё и готовая продукция: штабель чугунных чушек, ларь древесного угля и полосы ковкого железа
  // Штабель чугунных чушек (слева спереди)
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      m.add(
        box(
          0.032,
          0.024,
          0.11,
          steel,
          -0.33 + col * 0.038,
          0.052 + row * 0.026,
          0.26,
        ),
      );
    }
  }
  // Ларь с древесным углём
  m.add(box(0.14, 0.1, 0.12, darkWood, -0.16, 0.088, 0.31));
  m.add(box(0.11, 0.03, 0.09, 0x18181b, -0.16, 0.142, 0.31));

  // Стойка с готовыми полосами ковкого кричного железа (справа спереди)
  m.add(box(0.24, 0.022, 0.16, darkWood, 0.24, 0.048, 0.3));
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      m.add(
        box(
          0.18,
          0.02,
          0.034,
          brightSteel,
          0.24,
          0.068 + row * 0.024,
          0.25 + col * 0.046,
        ),
      );
    }
  }

  return { group: m, rotor: medRotor };
}

function buildIndustrialFineryForge() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const brass = 0xd97706;
  const brightSteel = 0xcbd5e1;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.64, 0.42, 0.5, brick, -0.08, 0.23, -0.12));
  for (const dx of [-0.38, -0.08, 0.22]) {
    m.add(box(0.045, 0.44, 0.53, darkBrick, dx, 0.23, -0.12));
  }
  m.add(pitchedRoof(0.7, 0.22, 0.56, steel, -0.08, 0.44, -0.12));
  m.add(box(0.26, 0.07, 0.14, iron, -0.08, 0.66, -0.12));

  for (const fx of [-0.22, 0.06]) {
    m.add(box(0.15, 0.16, 0.028, iron, fx, 0.14, 0.135));
    m.add(box(0.1, 0.09, 0.032, 0xf97316, fx, 0.12, 0.138, 0xef4444));
  }

  m.add(box(0.2, 0.24, 0.2, darkBrick, 0.32, 0.14, -0.18));
  m.add(cyl(0.055, 0.075, 0.72, 12, brick, 0.32, 0.62, -0.18));
  m.add(cyl(0.075, 0.075, 0.03, 12, iron, 0.32, 0.98, -0.18));

  m.add(box(0.24, 0.06, 0.2, iron, 0.24, 0.05, 0.25));
  m.add(box(0.08, 0.3, 0.1, steel, 0.28, 0.21, 0.25));
  m.add(box(0.14, 0.06, 0.08, brass, 0.21, 0.32, 0.25));
  m.add(box(0.09, 0.07, 0.08, brightSteel, 0.19, 0.11, 0.25));

  m.add(box(0.26, 0.025, 0.18, 0x78350f, -0.18, 0.04, 0.31));
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      m.add(
        box(
          0.2,
          0.02,
          0.036,
          brightSteel,
          -0.18,
          0.062 + row * 0.025,
          0.26 + col * 0.048,
        ),
      );
    }
  }

  return m;
}

function buildModernFineryForge() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf1f5f9;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const copper = 0xd97706;
  const brightSteel = 0xcbd5e1;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.66, 0.44, 0.5, wallLight, -0.06, 0.24, -0.12));
  m.add(box(0.68, 0.045, 0.52, accentBlue, -0.06, 0.44, -0.12));
  m.add(pitchedRoof(0.7, 0.16, 0.54, steel, -0.06, 0.465, -0.12));

  for (const dx of [-0.22, 0.1]) {
    m.add(box(0.16, 0.13, 0.025, 0xbae6fd, dx, 0.3, 0.135, 0x38bdf8));
  }

  m.add(box(0.22, 0.24, 0.22, steel, 0.3, 0.14, 0.24));
  for (const dz of [0.18, 0.3]) {
    m.add(cyl(0.016, 0.02, 0.08, 8, copper, 0.3, 0.3, dz));
  }
  m.add(box(0.028, 0.54, 0.028, iron, 0.36, 0.29, 0.36));

  m.add(box(0.28, 0.03, 0.2, steel, -0.16, 0.04, 0.29));
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      m.add(
        box(
          0.22,
          0.022,
          0.04,
          brightSteel,
          -0.16,
          0.065 + row * 0.026,
          0.23 + col * 0.052,
        ),
      );
    }
  }

  return m;
}

export function buildFineryForge(g) {
  const med = buildMedievalFineryForge();
  const industrial = buildIndustrialFineryForge();
  const modern = buildModernFineryForge();
  industrial.visible = false;
  modern.visible = false;
  g.add(med.group, industrial, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "x";
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: -0.22, y: 0.99, z: -0.22, color: "dark" }],
    industrial: [{ x: 0.32, y: 1.02, z: -0.18, color: "dark" }],
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = [{ x: -0.27, y: 0.2, z: 0.03, scale: 0.2 }];
  return 1.02;
}

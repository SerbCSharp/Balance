import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalOptician() {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const plank = 0xb45309;
  const stone = 0x64748b;
  const trim = 0x94a3b8;
  const roof = 0x4f46e5;
  const darkRoof = 0x3730a3;
  const brass = 0xf59e0b;

  // 1. Мощёный двор оптической мастерской
  m.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));

  // 2. Дом оптика с каменным цоколем и фахверком (слева-сзади)
  m.add(box(0.56, 0.09, 0.5, stone, -0.12, 0.07, -0.1));
  m.add(box(0.52, 0.34, 0.46, 0xf8fafc, -0.12, 0.285, -0.1));
  for (const ky of [0.28, 0.45]) {
    m.add(box(0.54, 0.03, 0.48, beam, -0.12, ky, -0.1));
  }
  for (const dx of [-0.37, -0.12, 0.13]) {
    for (const dz of [-0.32, 0.12]) {
      m.add(box(0.03, 0.35, 0.03, beam, dx, 0.285, dz));
    }
  }

  m.add(pitchedRoof(0.6, 0.3, 0.54, roof, -0.12, 0.46, -0.1));
  m.add(box(0.032, 0.032, 0.56, beam, -0.12, 0.76, -0.1));

  // Застеклённая мансарда для точной проверки линз
  m.add(box(0.2, 0.14, 0.16, 0xf1f5f9, -0.12, 0.59, 0.08));
  m.add(pitchedRoof(0.24, 0.09, 0.18, darkRoof, -0.12, 0.66, 0.08));
  m.add(box(0.14, 0.085, 0.02, 0xbae6fd, -0.12, 0.585, 0.162, 0x38bdf8));

  // Дверь и светлое окно мастерской
  m.add(box(0.12, 0.21, 0.026, oak, -0.24, 0.22, 0.142));
  m.add(box(0.12, 0.12, 0.025, 0xfef08a, -0.01, 0.34, 0.135, brass));

  // 3. Каменная наблюдательная терраса и латунная труба на треноге (справа-сзади)
  m.add(box(0.26, 0.34, 0.34, stone, 0.27, 0.19, -0.08));
  m.add(box(0.28, 0.03, 0.36, trim, 0.27, 0.37, -0.08));

  for (const [lx, lz, rz, rx] of [
    [0.22, -0.13, -0.22, 0.18],
    [0.32, -0.13, 0.22, 0.18],
    [0.27, -0.02, 0, -0.22],
  ]) {
    const leg = box(0.018, 0.22, 0.018, beam, lx, 0.48, lz);
    leg.rotation.z = rz;
    leg.rotation.x = rx;
    m.add(leg);
  }
  const scope = cyl(0.024, 0.04, 0.36, 12, brass, 0.27, 0.62, -0.06);
  scope.rotation.x = Math.PI / 3;
  m.add(scope);
  m.add(cyl(0.042, 0.042, 0.014, 12, 0xbae6fd, 0.27, 0.71, 0.09));

  // 4. Шлифовальный станок для линз (слева спереди)
  m.add(box(0.22, 0.12, 0.16, oak, -0.25, 0.09, 0.3));
  m.add(cyl(0.065, 0.065, 0.03, 12, 0xcbd5e1, -0.25, 0.165, 0.3));
  m.add(cyl(0.036, 0.036, 0.016, 12, 0xbae6fd, -0.25, 0.188, 0.3));

  // 5. Верстак с оправами и готовыми линзами (справа спереди)
  m.add(box(0.32, 0.11, 0.18, oak, 0.18, 0.085, 0.3));
  m.add(box(0.34, 0.02, 0.2, plank, 0.18, 0.148, 0.3));
  for (const lx of [0.11, 0.21]) {
    g.add(cyl(0.034, 0.034, 0.012, 12, brass, lx, 0.164, 0.3));
    m.add(cyl(0.026, 0.026, 0.015, 12, 0xbae6fd, lx, 0.165, 0.3));
  }
  m.add(box(0.06, 0.04, 0.08, 0x334155, 0.29, 0.178, 0.3));

  return m;
}

function buildModernOptician() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const cleanWhite = 0xf8fafc;
  const opticBlue = 0x0284c7;
  const steel = 0x334155;
  const glass = 0xbae6fd;

  // 1. Бетонный двор оптико-механического завода
  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  // 2. Стерильный корпус прецизионной оптики и фотолитографии (слева-сзади)
  m.add(box(0.62, 0.42, 0.5, cleanWhite, -0.1, 0.23, -0.12));
  m.add(box(0.64, 0.045, 0.52, opticBlue, -0.1, 0.42, -0.12));
  m.add(box(0.66, 0.028, 0.54, steel, -0.1, 0.455, -0.12));

  // Стеклянный фасад оптической лаборатории
  m.add(box(0.42, 0.2, 0.028, glass, -0.1, 0.24, 0.135, 0x38bdf8));

  // 3. Климатическая установка чистой зоны на крыше и купол лазерного интерферометра (справа-сзади)
  m.add(box(0.36, 0.08, 0.28, 0xe2e8f0, -0.1, 0.51, -0.12));
  m.add(box(0.2, 0.26, 0.24, cleanWhite, 0.32, 0.15, -0.16));
  m.add(cyl(0.075, 0.085, 0.08, 14, opticBlue, 0.32, 0.32, -0.16));

  // 4. Транспортные кейсы и прецизионные оптические линзы на стенде (спереди)
  m.add(box(0.44, 0.05, 0.18, steel, -0.12, 0.045, 0.31));
  for (const lx of [-0.24, -0.12, 0.0]) {
    const lens = cyl(0.042, 0.042, 0.016, 14, glass, lx, 0.105, 0.31);
    lens.rotation.x = 0.4;
    m.add(lens);
  }

  m.add(box(0.24, 0.09, 0.18, 0x1e293b, 0.28, 0.065, 0.31));
  m.add(box(0.25, 0.02, 0.19, opticBlue, 0.28, 0.115, 0.31));

  return m;
}

export function buildOptician(g) {
  const medieval = buildMedievalOptician();
  const modern = buildModernOptician();
  modern.visible = false;

  g.add(medieval, modern);
  g.userData.eraModels = {
    medieval,
    industrial: medieval,
    modern,
  };

  return 0.82;
}

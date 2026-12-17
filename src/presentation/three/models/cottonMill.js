import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalCottonMill() {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const plank = 0xb45309;
  const stone = 0x64748b;
  const roof = 0x0f766e;
  const darkRoof = 0x115e59;

  // 1. Мощёный двор
  m.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));

  // 2. Высокий двухъярусный склад кип слева (конёк вдоль Z)
  m.add(box(0.38, 0.1, 0.62, stone, -0.21, 0.08, -0.06));
  m.add(box(0.34, 0.48, 0.58, 0xf8fafc, -0.21, 0.37, -0.06));
  for (const ky of [0.35, 0.6]) {
    m.add(box(0.37, 0.03, 0.61, beam, -0.21, ky, -0.06));
  }
  for (const dx of [-0.37, -0.05]) {
    for (const dz of [-0.34, -0.06, 0.22]) {
      m.add(box(0.03, 0.49, 0.03, beam, dx, 0.37, dz));
    }
  }
  m.add(pitchedRoof(0.42, 0.24, 0.66, roof, -0.21, 0.61, -0.06));
  m.add(box(0.032, 0.032, 0.68, beam, -0.21, 0.85, -0.06));

  // Погрузочный люк наверху и кран-балка с подвешенной кипой хлопка
  m.add(box(0.13, 0.14, 0.024, oak, -0.21, 0.47, 0.235));
  m.add(box(0.032, 0.032, 0.18, beam, -0.21, 0.72, 0.31));
  m.add(box(0.012, 0.18, 0.012, 0x334155, -0.21, 0.62, 0.38));
  m.add(box(0.11, 0.095, 0.11, 0xffffff, -0.21, 0.49, 0.38));
  m.add(box(0.122, 0.014, 0.122, oak, -0.21, 0.49, 0.38));

  // 3. Низкое прядильное крыло справа
  m.add(box(0.44, 0.08, 0.38, stone, 0.18, 0.07, -0.18));
  m.add(box(0.42, 0.26, 0.34, 0xf1f5f9, 0.18, 0.24, -0.18));
  m.add(box(0.44, 0.028, 0.36, beam, 0.18, 0.37, -0.18));

  const wingRoof = pitchedRoof(0.4, 0.2, 0.46, darkRoof, 0.18, 0.38, -0.18);
  wingRoof.rotation.y = Math.PI / 2;
  m.add(wingRoof);
  m.add(box(0.48, 0.03, 0.03, beam, 0.18, 0.58, -0.18));

  m.add(box(0.16, 0.11, 0.024, 0xfef08a, 0.18, 0.25, -0.005, 0xf59e0b));
  m.add(box(0.165, 0.014, 0.032, beam, 0.18, 0.25, 0.001));

  // 4. Кипы хлопка у входа в башню
  for (const [bx, by, bz] of [
    [-0.31, 0.08, 0.34],
    [-0.16, 0.08, 0.36],
  ]) {
    m.add(box(0.12, 0.095, 0.13, 0xffffff, bx, by, bz));
    m.add(box(0.132, 0.014, 0.142, oak, bx, by, bz));
  }

  // 5. Красильный чан с индиго
  m.add(cyl(0.095, 0.085, 0.14, 12, oak, 0.1, 0.1, 0.12));
  m.add(cyl(0.098, 0.098, 0.016, 12, 0x334155, 0.1, 0.07, 0.12));
  m.add(cyl(0.082, 0.082, 0.01, 12, 0x1d4ed8, 0.1, 0.174, 0.12));

  // 6. Вешала с крашеной пряжей
  for (const dx of [0.12, 0.38]) {
    m.add(box(0.024, 0.26, 0.024, beam, dx, 0.16, 0.33));
  }
  m.add(box(0.29, 0.022, 0.022, plank, 0.25, 0.28, 0.33));

  for (const [sx, color] of [
    [0.18, 0xf59e0b],
    [0.25, 0x2563eb],
    [0.32, 0xe11d48],
  ]) {
    m.add(cyl(0.024, 0.018, 0.14, 8, color, sx, 0.19, 0.33));
  }

  return m;
}

function buildModernCottonMill() {
  const m = new THREE.Group();
  const asphalt = 0x64748b;
  const concrete = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const accentTeal = 0x0f766e;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const copper = 0xd97706;

  // 1. Асфальтовый двор текстильного комбината
  m.add(box(0.88, 0.03, 0.88, asphalt, 0, 0.015, 0));

  // 2. Главный прядильно-швейный корпус (слева-сзади)
  m.add(box(0.64, 0.42, 0.5, wallWhite, -0.1, 0.23, -0.12));
  m.add(box(0.66, 0.045, 0.52, accentTeal, -0.1, 0.42, -0.12));
  m.add(pitchedRoof(0.68, 0.14, 0.54, steel, -0.1, 0.445, -0.12));

  // Вентиляционные короба обеспыливания прядильного цеха и окна
  for (const dx of [-0.24, 0.04]) {
    m.add(box(0.16, 0.06, 0.2, concrete, dx, 0.54, -0.12));
    m.add(box(0.18, 0.13, 0.025, 0xbae6fd, dx, 0.29, 0.135, 0x38bdf8));
  }

  // 3. Трансформаторная подстанция и опора ЛЭП (справа-сзади)
  m.add(box(0.18, 0.2, 0.22, steel, 0.33, 0.12, -0.14));
  for (const dz of [-0.19, -0.09]) {
    m.add(cyl(0.014, 0.018, 0.07, 8, copper, 0.33, 0.255, dz));
  }
  m.add(box(0.024, 0.52, 0.024, iron, 0.37, 0.28, -0.32));

  // 4. Прессованные кипы хлопка на поддоне (слева спереди)
  m.add(box(0.3, 0.025, 0.18, concrete, -0.24, 0.04, 0.31));
  for (const [bx, by] of [
    [-0.31, 0.095],
    [-0.17, 0.095],
    [-0.24, 0.175],
  ]) {
    m.add(box(0.12, 0.075, 0.13, 0xffffff, bx, by, 0.31));
    m.add(box(0.126, 0.012, 0.136, steel, bx, by, 0.31));
  }

  // 5. Паллеты с коробками готовой хлопковой одежды (справа спереди)
  m.add(box(0.34, 0.025, 0.18, concrete, 0.15, 0.04, 0.31));
  for (const [bx, by, col] of [
    [0.06, 0.09, 0xf8fafc],
    [0.2, 0.09, 0x5eead4],
    [0.13, 0.16, 0xf8fafc],
  ]) {
    m.add(box(0.12, 0.065, 0.13, col, bx, by, 0.31));
  }

  return m;
}

export function buildCottonMill(g) {
  const medieval = buildMedievalCottonMill();
  const modern = buildModernCottonMill();
  modern.visible = false;

  g.add(medieval, modern);
  g.userData.eraModels = {
    medieval,
    industrial: medieval,
    modern,
  };

  return 0.92;
}

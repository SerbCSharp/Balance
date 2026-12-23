import * as THREE from "three";
import { box, cyl, cone, getGlassDomeMaterial } from "../meshPrimitives.js";

function buildParkedDrone(x, y, z, yaw = 0) {
  const drone = new THREE.Group();
  drone.position.set(x, y, z);
  drone.rotation.y = yaw;

  const white = 0xf8fafc;
  const dark = 0x1e293b;
  const cyan = 0x38bdf8;
  const deepCyan = 0x0284c7;

  // Фюзеляж и светящийся визор
  drone.add(box(0.09, 0.032, 0.11, white, 0, 0.034, 0));
  drone.add(box(0.06, 0.016, 0.02, cyan, 0, 0.036, 0.056, deepCyan));

  // Подвесной грузовой контейнер
  drone.add(box(0.065, 0.026, 0.065, 0xf59e0b, 0, 0.013, 0));

  // 4 луча и роторных кольца квадрокоптера
  for (const [ax, az, rot] of [
    [-0.065, -0.065, 0.78],
    [0.065, -0.065, -0.78],
    [-0.065, 0.065, -0.78],
    [0.065, 0.065, 0.78],
  ]) {
    const arm = box(0.014, 0.012, 0.095, dark, ax * 0.65, 0.038, az * 0.65);
    arm.rotation.y = rot;
    drone.add(arm);

    drone.add(cyl(0.032, 0.032, 0.008, 12, dark, ax, 0.046, az));
    drone.add(cyl(0.026, 0.026, 0.004, 12, cyan, ax, 0.048, az, deepCyan));
  }

  return drone;
}

export function buildDroneHub(g) {
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const darkHull = 0x1e293b;
  const steel = 0x334155;
  const hubCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const ecoTeal = 0x14b8a6;

  // 1. Многоуровневый фундамент и технологическая плита хаба дронов
  g.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  g.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Нижний распределительно-сортировочный терминал со шлюзами выдачи
  g.add(box(0.76, 0.24, 0.46, wallWhite, 0, 0.16, -0.14));
  g.add(box(0.78, 0.032, 0.48, hubCyan, 0, 0.29, -0.14, deepCyan));

  // Панорамные окна сортировочного зала и автоматические шлюзы погрузки
  for (const dx of [-0.24, 0.24]) {
    g.add(box(0.18, 0.11, 0.024, 0xbae6fd, dx, 0.18, 0.095, hubCyan));
  }
  g.add(box(0.18, 0.16, 0.026, darkHull, 0, 0.12, 0.095));

  // 3. Две разновысокие посадочные площадки-консоли (левая и правая)
  // Левая зарядная площадка (ниже)
  g.add(cyl(0.175, 0.185, 0.04, 24, darkHull, -0.24, 0.32, -0.14));
  g.add(
    cyl(0.16, 0.16, 0.044, 24, hubCyan, -0.24, 0.322, -0.14, deepCyan),
  );
  g.add(cyl(0.135, 0.135, 0.046, 24, steel, -0.24, 0.324, -0.14));
  // Маркировка «H» на левой площадке
  g.add(box(0.022, 0.048, 0.11, hubCyan, -0.275, 0.326, -0.14, deepCyan));
  g.add(box(0.022, 0.048, 0.11, hubCyan, -0.205, 0.326, -0.14, deepCyan));
  g.add(box(0.07, 0.048, 0.022, hubCyan, -0.24, 0.326, -0.14, deepCyan));

  // Правая взлётно-посадочная платформа (на подиуме выше)
  g.add(cyl(0.15, 0.17, 0.12, 20, wallWhite, 0.24, 0.36, -0.14));
  g.add(cyl(0.185, 0.195, 0.04, 24, darkHull, 0.24, 0.43, -0.14));
  g.add(
    cyl(0.17, 0.17, 0.044, 24, ecoTeal, 0.24, 0.432, -0.14, 0x0f766e),
  );
  g.add(cyl(0.145, 0.145, 0.046, 24, steel, 0.24, 0.434, -0.14));
  g.add(box(0.022, 0.048, 0.11, ecoTeal, 0.205, 0.436, -0.14, 0x0f766e));
  g.add(box(0.022, 0.048, 0.11, ecoTeal, 0.275, 0.436, -0.14, 0x0f766e));
  g.add(box(0.07, 0.048, 0.022, ecoTeal, 0.24, 0.436, -0.14, 0x0f766e));

  // Два дежурных грузовых дрона на площадках
  g.add(buildParkedDrone(-0.24, 0.348, -0.14, 0.35));
  g.add(buildParkedDrone(0.24, 0.458, -0.14, -0.45));

  // 4. Центральная башня воздушной диспетчеризации со стеклянным куполом и радаром!
  g.add(cyl(0.095, 0.115, 0.36, 18, wallWhite, 0, 0.48, -0.22));
  g.add(cyl(0.12, 0.12, 0.028, 18, hubCyan, 0, 0.66, -0.22, deepCyan));

  const glassMat = getGlassDomeMaterial(0xbae6fd, deepCyan);
  const domeMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.105, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
    glassMat,
  );
  domeMesh.position.set(0, 0.674, -0.22);
  g.add(domeMesh);

  // Вращающийся радар-сканер воздушного трафика над куполом башни (rotor)
  g.add(cyl(0.016, 0.022, 0.08, 10, steel, 0, 0.81, -0.22));
  const rotor = new THREE.Group();
  rotor.position.set(0, 0.86, -0.22);
  rotor.add(cyl(0.024, 0.024, 0.036, 12, hubCyan, 0, 0, 0, deepCyan));
  rotor.add(box(0.22, 0.024, 0.018, wallWhite, 0, 0, 0));
  rotor.add(box(0.23, 0.01, 0.024, hubCyan, 0, 0.014, 0, deepCyan));
  rotor.add(cone(0.028, 0.06, 10, hubCyan, 0, 0.045, 0, deepCyan));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 5. Спереди: автоматизированный конвейер-накопитель и герметичные капсулы грузов
  g.add(box(0.76, 0.045, 0.24, steel, 0, 0.062, 0.28));
  for (const [cx, col] of [
    [-0.25, wallWhite],
    [-0.08, ecoTeal],
    [0.08, wallWhite],
    [0.25, ecoTeal],
  ]) {
    g.add(box(0.12, 0.085, 0.15, col, cx, 0.125, 0.28));
    g.add(box(0.126, 0.018, 0.156, hubCyan, cx, 0.14, 0.28, deepCyan));
  }

  return 0.92;
}

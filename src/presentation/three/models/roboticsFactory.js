import * as THREE from "three";
import { box, cyl, getGlassDomeMaterial } from "../meshPrimitives.js";

function buildFinishedRobot(x, y, z, yaw = 0) {
  const bot = new THREE.Group();
  bot.position.set(x, y, z);
  bot.rotation.y = yaw;

  const white = 0xf8fafc;
  const dark = 0x1e293b;
  const orange = 0xf97316;
  const cyan = 0x38bdf8;
  const deepCyan = 0x0284c7;

  // Колёсно-шагающее шасси и поворотная турель
  bot.add(box(0.085, 0.028, 0.095, dark, 0, 0.014, 0));
  bot.add(cyl(0.032, 0.036, 0.045, 12, orange, 0, 0.048, 0));

  // Торс и голова с оптическим визором
  bot.add(box(0.068, 0.065, 0.055, white, 0, 0.1, 0));
  bot.add(box(0.048, 0.022, 0.02, cyan, 0, 0.11, 0.028, deepCyan));

  // Два боковых манипулятора
  for (const sx of [-0.046, 0.046]) {
    const arm = box(0.018, 0.065, 0.022, dark, sx, 0.095, 0.012);
    arm.rotation.x = -0.35;
    bot.add(arm);
  }

  return bot;
}

export function buildRoboticsFactory(g) {
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const roboOrange = 0xf97316;
  const roboAmber = 0xd97706;
  const techBlue = 0x0284c7;
  const brightCyan = 0x38bdf8;

  // 1. Многоуровневая бетонная плита завода промышленных роботов
  g.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  g.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Слева-сзади: главный цех сборки сервоприводов и нейроконтроллеров
  g.add(box(0.42, 0.38, 0.48, wallWhite, -0.2, 0.23, -0.15));
  g.add(box(0.44, 0.038, 0.5, roboOrange, -0.2, 0.43, -0.15, roboAmber));

  // Верхний модуль программирования и ИИ-тестирования
  m_addTopModule(g, -0.23, 0.51, -0.21, wallWhite, techBlue, brightCyan);

  // Боковые радиаторные рёбра и панорамное окно сборочного зала
  for (const rz of [-0.31, -0.19, -0.07]) {
    g.add(box(0.022, 0.26, 0.026, steel, -0.422, 0.22, rz));
  }
  g.add(box(0.28, 0.15, 0.024, 0xbae6fd, -0.2, 0.24, 0.095, brightCyan));

  // 3. Справа-сзади: прозрачный испытательный купол с работающим роботом-манипулятором!
  g.add(cyl(0.2, 0.22, 0.12, 22, darkIron, 0.22, 0.1, -0.15));
  g.add(cyl(0.205, 0.205, 0.024, 22, roboOrange, 0.22, 0.17, -0.15, roboAmber));

  // Вращающийся двухрукий сварочный робот-манипулятор на испытательном стенде (rotor)
  const rotor = new THREE.Group();
  rotor.position.set(0.22, 0.2, -0.15);

  rotor.add(cyl(0.055, 0.068, 0.08, 16, roboOrange, 0, 0.04, 0, roboAmber));
  rotor.add(box(0.07, 0.07, 0.07, wallWhite, 0, 0.11, 0));

  // Две шарнирные руки-манипулятора, вытянутые в стороны
  for (const dir of [-1, 1]) {
    const lowerArm = box(0.14, 0.026, 0.028, roboOrange, dir * 0.08, 0.14, 0);
    lowerArm.rotation.z = dir * 0.45;
    rotor.add(lowerArm);

    const upperArm = box(0.11, 0.02, 0.022, wallWhite, dir * 0.14, 0.21, 0);
    upperArm.rotation.z = -dir * 0.35;
    rotor.add(upperArm);

    // Лазерная головка захвата
    rotor.add(
      box(0.026, 0.026, 0.026, brightCyan, dir * 0.17, 0.25, 0, techBlue),
    );
  }

  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // Прозрачный защитный купол стенда калибровки
  const glassMat = getGlassDomeMaterial(0xbae6fd, techBlue);
  const domeMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.195, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
    glassMat,
  );
  domeMesh.position.set(0.22, 0.18, -0.15);
  g.add(domeMesh);

  // Портальная кабельная галерея между сборочным цехом и испытательным стендом
  const gantry = cyl(0.018, 0.018, 0.24, 10, techBlue, 0.02, 0.36, -0.15);
  gantry.rotation.z = Math.PI / 2;
  g.add(gantry);

  // 4. Спереди: автоматизированный конвейер отгрузки и 3 готовых робота на платформах
  g.add(box(0.78, 0.045, 0.24, steel, 0, 0.062, 0.28));
  g.add(box(0.74, 0.01, 0.024, roboOrange, 0, 0.088, 0.28));

  g.add(buildFinishedRobot(-0.24, 0.086, 0.28, 0.18));
  g.add(buildFinishedRobot(0.0, 0.086, 0.28, 0.0));
  g.add(buildFinishedRobot(0.24, 0.086, 0.28, -0.22));

  return 0.64;
}

function m_addTopModule(g, x, y, z, wallWhite, techBlue, brightCyan) {
  g.add(box(0.26, 0.12, 0.26, wallWhite, x, y, z));
  g.add(box(0.28, 0.024, 0.28, brightCyan, x, y + 0.068, z, techBlue));
}

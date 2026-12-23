import * as THREE from "three";
import { box, cyl, getGlassDomeMaterial } from "../meshPrimitives.js";

export function buildUraniumMine(g) {
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const hazardYellow = 0xfacc15;
  const uraniumLime = 0x84cc16;
  const uraniumDeep = 0x4d7c0f;

  // 1. Многоуровневая железобетонная плита уранового рудника
  g.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  g.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Слева-сзади: ступенчатый корпус радиометрической сортировки и гидрометаллургии
  g.add(box(0.36, 0.36, 0.44, wallWhite, -0.23, 0.22, -0.17));
  g.add(
    box(0.38, 0.036, 0.46, hazardYellow, -0.23, 0.41, -0.17, 0xca8a04),
  );
  // Верхний модуль выщелачивания
  g.add(box(0.26, 0.16, 0.28, wallWhite, -0.25, 0.51, -0.22));
  g.add(
    box(0.28, 0.028, 0.3, uraniumLime, -0.25, 0.6, -0.22, uraniumDeep),
  );

  // Боковые радиаторные рёбра и окно защищённой операторской
  for (const rz of [-0.31, -0.2, -0.09]) {
    g.add(box(0.022, 0.24, 0.026, steel, -0.422, 0.19, rz));
  }
  g.add(box(0.24, 0.12, 0.024, 0xbae6fd, -0.23, 0.24, 0.056, 0x38bdf8));

  // 3. По центру-сзади: герметичный надшахтный копёр с открытым вращающимся шкивом!
  g.add(box(0.26, 0.05, 0.26, steel, 0.08, 0.065, -0.16));
  // Шлюзовой портал ствола с жёлтой защитной маркировкой
  g.add(box(0.22, 0.26, 0.22, darkIron, 0.08, 0.21, -0.16));
  g.add(box(0.23, 0.024, 0.23, hazardYellow, 0.08, 0.14, -0.16));
  g.add(box(0.24, 0.03, 0.24, deckSlab, 0.08, 0.35, -0.16));

  for (const [lx, lz] of [
    [-0.02, -0.26],
    [0.18, -0.26],
    [-0.02, -0.06],
    [0.18, -0.06],
  ]) {
    g.add(box(0.024, 0.52, 0.024, steel, lx, 0.62, lz));
  }
  // Наклонный стальной укос-подпора копра
  const backstay = box(0.032, 0.54, 0.032, hazardYellow, 0.24, 0.58, -0.16);
  backstay.rotation.z = 0.38;
  g.add(backstay);

  // Верхняя рама копра с открытым проёмом для шкива
  g.add(box(0.26, 0.028, 0.26, steel, 0.08, 0.87, -0.16));

  // Вращающийся подъёмный шкив копра (крутится по X, выступает над рамой)
  const rotor = new THREE.Group();
  rotor.position.set(0.08, 0.86, -0.16);
  const rim = cyl(0.125, 0.125, 0.026, 18, hazardYellow, 0, 0, 0);
  rim.rotation.z = Math.PI / 2;
  rotor.add(rim);
  const hub = cyl(0.032, 0.032, 0.05, 12, darkIron, 0, 0, 0);
  hub.rotation.z = Math.PI / 2;
  rotor.add(hub);
  rotor.add(box(0.036, 0.23, 0.022, uraniumLime, 0, 0, 0, uraniumDeep));
  rotor.add(box(0.036, 0.022, 0.23, uraniumLime, 0, 0, 0, uraniumDeep));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  // Наклонная конвейерная галерея подачи руды из ствола на сортировку
  const liftGallery = box(0.28, 0.055, 0.11, steel, -0.08, 0.36, -0.16);
  liftGallery.rotation.z = -0.32;
  g.add(liftGallery);

  // 4. Справа-сзади: две прозрачные ионообменные колонны сорбции и фильтр-блок
  const glassMat = getGlassDomeMaterial(0xd9f99d, uraniumDeep);
  for (const cz of [-0.3, -0.14]) {
    g.add(cyl(0.056, 0.06, 0.04, 14, steel, 0.35, 0.06, cz));
    g.add(cyl(0.058, 0.058, 0.035, 14, wallWhite, 0.35, 0.44, cz));
    g.add(
      cyl(0.062, 0.062, 0.02, 14, uraniumLime, 0.35, 0.465, cz, uraniumDeep),
    );
    g.add(
      cyl(0.022, 0.022, 0.32, 10, uraniumLime, 0.35, 0.25, cz, uraniumDeep),
    );

    const col = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 0.34, 14),
      glassMat,
    );
    col.position.set(0.35, 0.25, cz);
    g.add(col);
  }

  // Вентиляционно-фильтровальный блок HEPA справа
  g.add(box(0.18, 0.24, 0.22, wallWhite, 0.35, 0.16, 0.08));
  g.add(box(0.2, 0.03, 0.24, hazardYellow, 0.35, 0.29, 0.08));
  g.add(cyl(0.028, 0.034, 0.28, 10, steel, 0.35, 0.44, 0.08));

  // 5. Слева спереди: защищённый закром с урановой рудой
  g.add(box(0.32, 0.06, 0.24, steel, -0.24, 0.07, 0.27));
  g.add(box(0.26, 0.065, 0.18, darkIron, -0.24, 0.125, 0.27));
  g.add(
    box(0.18, 0.045, 0.13, uraniumLime, -0.24, 0.175, 0.27, uraniumDeep),
  );

  // 6. Справа спереди: защитные контейнеры-бочки с рудой на поддоне
  g.add(box(0.38, 0.045, 0.24, steel, 0.2, 0.062, 0.28));
  for (const [bx, bz] of [
    [0.09, 0.23],
    [0.24, 0.23],
    [0.16, 0.33],
    [0.31, 0.33],
  ]) {
    g.add(cyl(0.046, 0.046, 0.13, 12, hazardYellow, bx, 0.145, bz));
    g.add(cyl(0.049, 0.049, 0.022, 12, darkIron, bx, 0.145, bz));
  }

  return 0.98;
}

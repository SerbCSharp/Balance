import * as THREE from "three";
import { box, cyl, cone, getGlassDomeMaterial } from "../meshPrimitives.js";

export function buildArcology(g) {
  const concrete = 0x94a3b8;
  const darkBase = 0x334155;
  const wallWhite = 0xf8fafc;
  const silverFrame = 0xe2e8f0;
  const titanium = 0x475569;
  const neonCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const parkGreen = 0x16a34a;
  const treeGreen = 0x15803d;
  const lawnLight = 0x4ade80;
  const craneYellow = 0xeab308;
  const solarBlue = 0x1e3a8a;

  // Масштабный монумент 3×3 (9 клеток)
  const scaleGroup = new THREE.Group();
  const FOOTPRINT_SCALE = 2.95;
  scaleGroup.scale.set(FOOTPRINT_SCALE, 2.4, FOOTPRINT_SCALE);
  g.add(scaleGroup);

  // 1. Базовая платформа, парковая площадь, водные зеркала и геотермальная шахта
  const baseGroup = new THREE.Group();
  baseGroup.add(box(0.96, 0.022, 0.96, darkBase, 0, 0.011, 0));
  baseGroup.add(box(0.92, 0.014, 0.92, concrete, 0, 0.025, 0));

  // Декоративные водные бассейны и парковые скверы по 4 углам площади
  const cornerSigns = Array.of(
    Array.of(-1, -1),
    Array.of(1, -1),
    Array.of(-1, 1),
    Array.of(1, 1),
  );
  for (const [sx, sz] of cornerSigns) {
    baseGroup.add(
      box(0.18, 0.016, 0.18, parkGreen, sx * 0.34, 0.036, sz * 0.34),
    );
    baseGroup.add(
      box(0.11, 0.018, 0.11, neonCyan, sx * 0.34, 0.039, sz * 0.34, deepCyan),
    );
    // Солнечные коллекторы вдоль периметра
    const panel = box(
      0.14,
      0.012,
      0.05,
      solarBlue,
      sx * 0.16,
      0.045,
      sz * 0.41,
      0x2563eb,
    );
    panel.rotation.x = sz * -0.35;
    baseGroup.add(panel);
  }

  // Ступенчатый круглый стилобат
  baseGroup.add(cyl(0.42, 0.44, 0.05, 36, concrete, 0, 0.052, 0));
  baseGroup.add(cyl(0.37, 0.38, 0.055, 36, wallWhite, 0, 0.06, 0));
  baseGroup.add(cyl(0.382, 0.382, 0.014, 36, neonCyan, 0, 0.082, 0, deepCyan));

  // Главный парадный входной портал-шлюз (спереди, +Z)
  baseGroup.add(box(0.16, 0.12, 0.12, wallWhite, 0, 0.085, 0.39));
  baseGroup.add(box(0.17, 0.018, 0.13, neonCyan, 0, 0.145, 0.39, deepCyan));
  baseGroup.add(box(0.09, 0.08, 0.02, 0xbae6fd, 0, 0.075, 0.452, neonCyan));

  // Центральная геотермальная шахта
  baseGroup.add(cyl(0.1, 0.12, 0.15, 24, titanium, 0, 0.12, 0));
  baseGroup.add(cyl(0.085, 0.085, 0.16, 24, neonCyan, 0, 0.125, 0, deepCyan));
  scaleGroup.add(baseGroup);

  // Строительные башенные краны (видны пока стройка не завершена)
  const cranesGroup = new THREE.Group();
  const craneCoords = Array.of(
    Array.of(-0.39, -0.39, 0.65),
    Array.of(0.39, 0.39, -2.45),
    Array.of(-0.39, 0.39, -0.7),
  );
  for (const [cx, cz, rot] of craneCoords) {
    cranesGroup.add(box(0.02, 0.76, 0.02, craneYellow, cx, 0.39, cz));
    const jib = box(
      0.34,
      0.018,
      0.018,
      craneYellow,
      cx * 0.62,
      0.76,
      cz * 0.62,
    );
    jib.rotation.y = rot;
    cranesGroup.add(jib);
  }
  scaleGroup.add(cranesGroup);

  // 2. Этап 1+: Нижний жилой ярус с панорамным остеклением, ядро и парковая терраса
  const stage1 = new THREE.Group();
  stage1.add(cyl(0.335, 0.355, 0.15, 36, wallWhite, 0, 0.155, 0));
  stage1.add(cyl(0.342, 0.352, 0.055, 36, 0xbae6fd, 0, 0.155, 0, deepCyan));
  stage1.add(cyl(0.352, 0.352, 0.022, 36, neonCyan, 0, 0.232, 0, deepCyan));
  stage1.add(cyl(0.325, 0.325, 0.018, 36, parkGreen, 0, 0.248, 0));
  stage1.add(cyl(0.305, 0.305, 0.02, 36, lawnLight, 0, 0.252, 0));

  // Центральная световая колонна-аттриум
  stage1.add(cyl(0.085, 0.105, 0.42, 24, wallWhite, 0, 0.355, 0));
  stage1.add(cyl(0.092, 0.092, 0.03, 24, neonCyan, 0, 0.47, 0, deepCyan));
  scaleGroup.add(stage1);

  // 3. Этап 2+: Второй ярус, 3-я верхняя терраса и ажурный геодезический каркас
  const stage2 = new THREE.Group();
  stage2.add(cyl(0.245, 0.265, 0.14, 32, wallWhite, 0, 0.33, 0));
  stage2.add(cyl(0.252, 0.26, 0.048, 32, 0xbae6fd, 0, 0.33, 0, deepCyan));
  stage2.add(cyl(0.258, 0.258, 0.018, 32, neonCyan, 0, 0.402, 0, deepCyan));
  stage2.add(cyl(0.23, 0.23, 0.018, 32, parkGreen, 0, 0.415, 0));

  // Третий верхний прогулочный ярус-кольцо
  stage2.add(cyl(0.155, 0.175, 0.11, 28, wallWhite, 0, 0.48, 0));
  stage2.add(cyl(0.145, 0.145, 0.016, 28, lawnLight, 0, 0.54, 0));
  stage2.add(cyl(0.068, 0.085, 0.3, 20, wallWhite, 0, 0.65, 0));

  // 16 изящных серебристо-титановых меридианов купола
  for (let i = 0; i < 16; i++) {
    const angle = (i * Math.PI) / 8;
    const rib = new THREE.Group();
    rib.rotation.y = angle;

    const lowerRib = box(0.012, 0.36, 0.012, silverFrame, 0.315, 0.375, 0);
    lowerRib.rotation.z = 0.34;
    rib.add(lowerRib);

    const upperRib = box(0.011, 0.33, 0.011, silverFrame, 0.18, 0.66, 0);
    upperRib.rotation.z = 0.78;
    rib.add(upperRib);

    stage2.add(rib);
  }

  // Три горизонтальных широтных кольца каркаса с бирюзовой подсветкой
  stage2.add(cyl(0.366, 0.366, 0.016, 36, titanium, 0, 0.44, 0));
  stage2.add(cyl(0.272, 0.272, 0.015, 36, silverFrame, 0, 0.545, 0));
  stage2.add(cyl(0.168, 0.168, 0.014, 32, neonCyan, 0, 0.685, 0, deepCyan));
  scaleGroup.add(stage2);

  // 4. Этап 3+: Светопрозрачный бирюзовый геодезический купол
  const stage3 = new THREE.Group();
  const domeMat = getGlassDomeMaterial(0xbae6fd, 0x0284c7);
  const domeGeo = new THREE.SphereGeometry(
    0.368,
    36,
    20,
    0,
    Math.PI * 2,
    0,
    Math.PI * 0.48,
  );
  const domeMesh = new THREE.Mesh(domeGeo, domeMat);
  domeMesh.position.set(0, 0.435, 0);
  stage3.add(domeMesh);

  const skirtGeo = new THREE.CylinderGeometry(0.363, 0.373, 0.36, 36, 1, true);
  const skirtMesh = new THREE.Mesh(skirtGeo, domeMat);
  skirtMesh.position.set(0, 0.255, 0);
  stage3.add(skirtMesh);
  scaleGroup.add(stage3);

  // 5. Этап 4 (финал): Пышная трехуровневая биосфера, корона и парящее кольцо шпиля
  const stage4 = new THREE.Group();
  // Нижний парковый пояс (12 деревьев)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const isPine = i % 2 === 0;
    stage4.add(
      cone(
        isPine ? 0.032 : 0.04,
        isPine ? 0.088 : 0.072,
        8,
        isPine ? treeGreen : parkGreen,
        Math.cos(a) * 0.28,
        0.3,
        Math.sin(a) * 0.28,
      ),
    );
  }
  // Средний парковый пояс (8 деревьев)
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + 0.2;
    stage4.add(
      cone(
        0.032,
        0.072,
        8,
        i % 2 === 0 ? parkGreen : lawnLight,
        Math.cos(a) * 0.185,
        0.46,
        Math.sin(a) * 0.185,
      ),
    );
  }
  // Верхний сад на 3-м ярусе (6 кустарников/деревьев)
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    stage4.add(
      cone(
        0.024,
        0.055,
        8,
        treeGreen,
        Math.cos(a) * 0.115,
        0.575,
        Math.sin(a) * 0.115,
      ),
    );
  }

  // Ажурная корона-ретранслятор и энергетический шпиль с парящим кольцом
  stage4.add(cyl(0.06, 0.085, 0.055, 24, wallWhite, 0, 0.805, 0));
  stage4.add(cyl(0.068, 0.068, 0.015, 24, neonCyan, 0, 0.835, 0, deepCyan));
  stage4.add(cyl(0.01, 0.022, 0.26, 12, neonCyan, 0, 0.96, 0, deepCyan));

  // Парящее энергетическое кольцо вокруг шпиля
  const halo = cyl(0.065, 0.065, 0.01, 24, neonCyan, 0, 0.95, 0, deepCyan);
  scaleGroup.add(halo);
  stage4.add(halo);

  scaleGroup.add(stage4);

  stage1.visible = false;
  stage2.visible = false;
  stage3.visible = false;
  stage4.visible = false;

  g.userData.monumentStages = Array.of(stage1, stage2, stage3, stage4);
  g.userData.monumentCranes = cranesGroup;

  return 2.68;
}

import * as THREE from "three";
import { box, cyl, getGlassDomeMaterial } from "../meshPrimitives.js";

export function buildOrbitalElevator(g) {
  const concrete = 0x64748b;
  const darkBase = 0x1e293b;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const cyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const violet = 0xa855f7;
  const craneYellow = 0xeab308;

  // Масштабный монумент 3×3 (9 клеток)
  const scaleGroup = new THREE.Group();
  scaleGroup.scale.set(2.95, 2.55, 2.95);
  g.add(scaleGroup);

  // Базовая якорная платформа
  const baseGroup = new THREE.Group();
  baseGroup.add(box(0.96, 0.024, 0.96, darkBase, 0, 0.012, 0));
  baseGroup.add(box(0.9, 0.016, 0.9, concrete, 0, 0.028, 0));
  baseGroup.add(cyl(0.42, 0.45, 0.06, 36, steel, 0, 0.06, 0));
  baseGroup.add(cyl(0.35, 0.37, 0.04, 36, wallWhite, 0, 0.1, 0));
  baseGroup.add(cyl(0.36, 0.36, 0.014, 36, cyan, 0, 0.12, 0, deepCyan));
  scaleGroup.add(baseGroup);

  // Строительные краны (скрываются после завершения)
  const cranesGroup = new THREE.Group();
  for (const [cx, cz] of [
    [-0.38, -0.38],
    [0.38, 0.38],
  ]) {
    cranesGroup.add(box(0.02, 0.85, 0.02, craneYellow, cx, 0.44, cz));
    cranesGroup.add(
      box(0.32, 0.018, 0.018, craneYellow, cx * 0.62, 0.85, cz * 0.62),
    );
  }
  scaleGroup.add(cranesGroup);

  // Этап 1: Якорная платформа и 4 опоры
  const stage1 = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const leg = box(0.055, 0.48, 0.055, wallWhite, 0, 0.28, 0);
    leg.position.set(Math.cos(a) * 0.22, 0.28, Math.sin(a) * 0.22);
    leg.rotation.z = Math.cos(a) * 0.36;
    leg.rotation.x = -Math.sin(a) * 0.36;
    stage1.add(leg);
  }
  stage1.add(cyl(0.14, 0.17, 0.3, 24, steel, 0, 0.26, 0));
  scaleGroup.add(stage1);

  // Этап 2: Центральная шахта и углеродный трос
  const stage2 = new THREE.Group();
  stage2.add(cyl(0.036, 0.045, 1.35, 16, darkBase, 0, 0.78, 0));
  stage2.add(cyl(0.014, 0.014, 1.75, 12, cyan, 0, 0.98, 0, deepCyan));
  for (const ry of [0.46, 0.72, 0.98]) {
    stage2.add(cyl(0.13, 0.13, 0.024, 24, wallWhite, 0, ry, 0));
  }
  scaleGroup.add(stage2);

  // Этап 3: Квантовый узел наведения и защитная сфера
  const stage3 = new THREE.Group();
  stage3.add(cyl(0.21, 0.21, 0.035, 28, violet, 0, 0.62, 0, 0x7e22ce));
  const domeMat = getGlassDomeMaterial(0xbae6fd, deepCyan);
  const haloDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 28, 16),
    domeMat,
  );
  haloDome.position.set(0, 0.62, 0);
  stage3.add(haloDome);
  scaleGroup.add(stage3);

  // Этап 4: Орбитальное кольцо-противовес на вершине
  const stage4 = new THREE.Group();
  stage4.add(cyl(0.26, 0.26, 0.022, 32, cyan, 0, 1.24, 0, deepCyan));
  stage4.add(cyl(0.18, 0.18, 0.045, 28, wallWhite, 0, 1.24, 0));
  scaleGroup.add(stage4);

  stage1.visible = false;
  stage2.visible = false;
  stage3.visible = false;
  stage4.visible = false;

  g.userData.monumentStages = [stage1, stage2, stage3, stage4];
  g.userData.monumentCranes = cranesGroup;

  return 3.4;
}

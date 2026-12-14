import * as THREE from "three";
import { box, cyl, cone } from "../meshPrimitives.js";

export function buildArcology(g) {
  const concrete = 0x94a3b8;
  const darkBase = 0x334155;
  const wallWhite = 0xf8fafc;
  const carbonBlack = 0x18181b;
  const neonCyan = 0x38bdf8;
  const parkGreen = 0x16a34a;
  const treeGreen = 0x15803d;
  const craneYellow = 0xeab308;

  // 1. Базовая платформа (видна всегда, с 0-го этапа)
  const baseGroup = new THREE.Group();
  baseGroup.add(box(0.92, 0.03, 0.92, darkBase, 0, 0.015, 0));
  baseGroup.add(cyl(0.42, 0.44, 0.06, 24, concrete, 0, 0.05, 0));
  baseGroup.add(cyl(0.36, 0.36, 0.065, 24, wallWhite, 0, 0.055, 0));
  // Центральная геотермальная шахта
  baseGroup.add(cyl(0.11, 0.13, 0.16, 16, darkBase, 0, 0.12, 0));
  baseGroup.add(cyl(0.09, 0.09, 0.17, 16, neonCyan, 0, 0.125, 0));
  g.add(baseGroup);

  // Строительные башенные краны (видны только пока стройка не завершена: stageIndex < 4)
  const cranesGroup = new THREE.Group();
  for (const [cx, cz, rot] of [
    [-0.36, -0.36, 0.6],
    [0.36, 0.36, -2.5],
  ]) {
    cranesGroup.add(box(0.032, 0.72, 0.032, craneYellow, cx, 0.38, cz));
    const jib = box(0.34, 0.026, 0.026, craneYellow, cx * 0.65, 0.72, cz * 0.65);
    jib.rotation.y = rot;
    cranesGroup.add(jib);
  }
  g.add(cranesGroup);

  // 2. Этап 1+: Нижний жилой ярус, центральное ядро и первая парковая терраса
  const stage1 = new THREE.Group();
  stage1.add(cyl(0.33, 0.35, 0.16, 24, wallWhite, 0, 0.16, 0));
  stage1.add(cyl(0.34, 0.34, 0.025, 24, neonCyan, 0, 0.24, 0));
  stage1.add(cyl(0.31, 0.31, 0.02, 24, parkGreen, 0, 0.255, 0));
  stage1.add(cyl(0.09, 0.11, 0.42, 16, wallWhite, 0, 0.36, 0));
  stage1.add(cyl(0.095, 0.095, 0.03, 16, neonCyan, 0, 0.48, 0));
  g.add(stage1);

  // 3. Этап 2+: Второй ярус и композитный каркас купола
  const stage2 = new THREE.Group();
  stage2.add(cyl(0.24, 0.26, 0.15, 24, wallWhite, 0, 0.34, 0));
  stage2.add(cyl(0.22, 0.22, 0.02, 24, parkGreen, 0, 0.42, 0));
  stage2.add(cyl(0.07, 0.09, 0.32, 16, wallWhite, 0, 0.64, 0));

  // 8 композитных рёбер-меридианов купола
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const rib = new THREE.Group();
    rib.rotation.y = angle;
    const lowerRib = box(0.022, 0.36, 0.022, carbonBlack, 0.3, 0.38, 0);
    lowerRib.rotation.z = 0.34;
    rib.add(lowerRib);

    const upperRib = box(0.02, 0.32, 0.02, carbonBlack, 0.17, 0.66, 0);
    upperRib.rotation.z = 0.78;
    rib.add(upperRib);
    stage2.add(rib);
  }
  stage2.add(cyl(0.26, 0.26, 0.02, 24, carbonBlack, 0, 0.54, 0));
  g.add(stage2);

  // 4. Этап 3+: Светопрозрачный бирюзовый геодезический купол
  const stage3 = new THREE.Group();
  const domeGeo = new THREE.SphereGeometry(
    0.36,
    24,
    14,
    0,
    Math.PI * 2,
    0,
    Math.PI * 0.48,
  );
  const domeMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    emissive: 0x0284c7,
    emissiveIntensity: 0.28,
    roughness: 0.15,
    metalness: 0.2,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const domeMesh = new THREE.Mesh(domeGeo, domeMat);
  domeMesh.position.set(0, 0.44, 0);
  stage3.add(domeMesh);

  // Прозрачный пояс нижнего яруса
  const skirtGeo = new THREE.CylinderGeometry(0.355, 0.365, 0.36, 24, 1, true);
  const skirtMesh = new THREE.Mesh(skirtGeo, domeMat);
  skirtMesh.position.set(0, 0.26, 0);
  stage3.add(skirtMesh);
  g.add(stage3);

  // 5. Этап 4 (финал): Пышная биосфера внутри купола и светящийся шпиль
  const stage4 = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    stage4.add(
      cone(
        0.045,
        0.09,
        8,
        treeGreen,
        Math.cos(a) * 0.26,
        0.31,
        Math.sin(a) * 0.26,
      ),
    );
  }
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + 0.4;
    stage4.add(
      cone(
        0.04,
        0.08,
        8,
        parkGreen,
        Math.cos(a) * 0.17,
        0.47,
        Math.sin(a) * 0.17,
      ),
    );
  }
  // Энергетический шпиль и корона на вершине купола
  stage4.add(cyl(0.055, 0.08, 0.06, 16, wallWhite, 0, 0.81, 0));
  stage4.add(cyl(0.014, 0.024, 0.24, 10, neonCyan, 0, 0.95, 0));
  g.add(stage4);

  // Начальное состояние (этап 0 — виден только котлован и краны)
  stage1.visible = false;
  stage2.visible = false;
  stage3.visible = false;
  stage4.visible = false;

  g.userData.monumentStages = [stage1, stage2, stage3, stage4];
  g.userData.monumentCranes = cranesGroup;

  return 1.12;
}

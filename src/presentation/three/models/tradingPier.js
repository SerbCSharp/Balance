import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function createShipHullMesh(length, width, height, color) {
  const halfW = width / 2;
  const halfL = length / 2;

  const shape = new THREE.Shape();
  shape.moveTo(0, halfL);
  shape.quadraticCurveTo(halfW * 1.05, halfL * 0.25, halfW, -halfL * 0.35);
  shape.lineTo(halfW * 0.72, -halfL);
  shape.lineTo(-halfW * 0.72, -halfL);
  shape.lineTo(-halfW, -halfL * 0.35);
  shape.quadraticCurveTo(-halfW * 1.05, halfL * 0.25, 0, halfL);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geo.rotateX(-Math.PI / 2);

  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.82,
  });
  return new THREE.Mesh(geo, mat);
}

function createCurvedSailMesh(width, height, color) {
  const halfH = height / 2;
  const bulge = 0.055;

  const shape = new THREE.Shape();
  shape.moveTo(0, halfH);
  shape.quadraticCurveTo(bulge, 0, 0, -halfH);
  shape.lineTo(-0.014, -halfH);
  shape.quadraticCurveTo(bulge - 0.014, 0, -0.014, halfH);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: false,
  });
  geo.translate(0, 0, -width / 2);
  geo.rotateY(-Math.PI / 2);

  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.85,
  });
  return new THREE.Mesh(geo, mat);
}

function createLateenSailMesh(length, height, color) {
  const shape = new THREE.Shape();
  shape.moveTo(-length * 0.45, -height * 0.35);
  shape.lineTo(length * 0.5, height * 0.48);
  shape.lineTo(-length * 0.35, height * 0.12);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.014,
    bevelEnabled: false,
  });
  geo.translate(0, 0, -0.007);
  geo.rotateY(Math.PI / 2);

  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.85,
  });
  return new THREE.Mesh(geo, mat);
}

function buildCogModel(darkWood, oakWood, deckWood, sailCream) {
  const cog = new THREE.Group();

  const lowerHull = createShipHullMesh(0.84, 0.28, 0.11, darkWood);
  lowerHull.position.set(0, -0.02, 0);
  cog.add(lowerHull);

  const upperHull = createShipHullMesh(0.9, 0.32, 0.08, oakWood);
  upperHull.position.set(0, 0.08, 0);
  cog.add(upperHull);

  const deck = createShipHullMesh(0.8, 0.24, 0.02, deckWood);
  deck.position.set(0, 0.155, 0);
  cog.add(deck);

  cog.add(box(0.22, 0.09, 0.2, 0x92400e, 0, 0.21, -0.28));
  cog.add(box(0.16, 0.06, 0.14, 0x92400e, 0, 0.195, 0.28));

  const bowsprit = cyl(0.012, 0.018, 0.28, 8, darkWood, 0, 0.24, 0.46);
  bowsprit.rotation.x = Math.PI / 2 - 0.35;
  cog.add(bowsprit);

  cog.add(box(0.13, 0.07, 0.14, 0xf59e0b, 0, 0.2, 0.02));

  cog.add(cyl(0.018, 0.024, 0.76, 8, darkWood, 0, 0.52, 0.03));
  cog.add(box(0.44, 0.02, 0.02, darkWood, 0, 0.74, 0.05));

  const sail = createCurvedSailMesh(0.4, 0.34, sailCream);
  sail.position.set(0, 0.56, 0.055);
  cog.add(sail);

  cog.add(box(0.012, 0.035, 0.14, 0xdc2626, 0, 0.9, -0.04));

  return cog;
}

function buildCarrackModel(darkWood, oakWood, deckWood, sailCream) {
  const carrack = new THREE.Group();
  const trimGold = 0xf59e0b;
  const bannerBlue = 0x1d4ed8;

  // Более длинный и широкий океанский корпус
  const lowerHull = createShipHullMesh(1.16, 0.34, 0.12, darkWood);
  lowerHull.position.set(0, -0.02, 0);
  carrack.add(lowerHull);

  const upperHull = createShipHullMesh(1.24, 0.39, 0.1, oakWood);
  upperHull.position.set(0, 0.09, 0);
  carrack.add(upperHull);

  const deck = createShipHullMesh(1.1, 0.3, 0.02, deckWood);
  deck.position.set(0, 0.185, 0);
  carrack.add(deck);

  // Высокий двухъярусный ахтеркастель (корма) и выступающий форкастель (нос)
  carrack.add(box(0.28, 0.13, 0.28, 0x92400e, 0, 0.25, -0.39));
  carrack.add(box(0.24, 0.09, 0.18, oakWood, 0, 0.36, -0.44));
  carrack.add(box(0.29, 0.02, 0.29, trimGold, 0, 0.315, -0.39));

  carrack.add(box(0.22, 0.11, 0.24, 0x92400e, 0, 0.24, 0.42));
  carrack.add(box(0.23, 0.02, 0.25, trimGold, 0, 0.295, 0.42));

  const bowsprit = cyl(0.012, 0.02, 0.38, 8, darkWood, 0, 0.3, 0.62);
  bowsprit.rotation.x = Math.PI / 2 - 0.38;
  carrack.add(bowsprit);

  // Груз на шкафуте
  carrack.add(box(0.16, 0.08, 0.18, trimGold, 0, 0.23, 0.02));

  // 1. Грот-мачта (центр): марс, грот и марсель
  carrack.add(cyl(0.018, 0.026, 0.96, 8, darkWood, 0, 0.65, 0.02));
  carrack.add(cyl(0.065, 0.05, 0.045, 8, oakWood, 0, 0.84, 0.02));

  carrack.add(box(0.52, 0.022, 0.022, darkWood, 0, 0.74, 0.045));
  const mainSail = createCurvedSailMesh(0.48, 0.36, sailCream);
  mainSail.position.set(0, 0.55, 0.05);
  carrack.add(mainSail);
  carrack.add(box(0.05, 0.24, 0.018, 0xdc2626, 0, 0.55, 0.082));
  carrack.add(box(0.22, 0.045, 0.018, 0xdc2626, 0, 0.55, 0.082));

  carrack.add(box(0.34, 0.018, 0.018, darkWood, 0, 1.0, 0.04));
  const topSail = createCurvedSailMesh(0.3, 0.18, sailCream);
  topSail.position.set(0, 0.9, 0.045);
  carrack.add(topSail);
  carrack.add(box(0.012, 0.04, 0.18, bannerBlue, 0, 1.13, -0.06));

  // 2. Фок-мачта (нос)
  carrack.add(cyl(0.014, 0.02, 0.7, 8, darkWood, 0, 0.56, 0.36));
  carrack.add(box(0.38, 0.018, 0.018, darkWood, 0, 0.72, 0.38));
  const foreSail = createCurvedSailMesh(0.34, 0.26, sailCream);
  foreSail.position.set(0, 0.58, 0.385);
  carrack.add(foreSail);

  // 3. Бизань-мачта (корма) с косым латинским парусом
  carrack.add(cyl(0.012, 0.017, 0.62, 8, darkWood, 0, 0.66, -0.4));
  const lateenYard = cyl(0.01, 0.012, 0.44, 6, darkWood, 0, 0.76, -0.4);
  lateenYard.rotation.x = 0.72;
  carrack.add(lateenYard);

  const mizzenSail = createLateenSailMesh(0.36, 0.28, sailCream);
  mizzenSail.position.set(0, 0.71, -0.4);
  carrack.add(mizzenSail);

  return carrack;
}

export function buildTradingPier(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const deckWood = 0xb45309;
  const stoneGray = 0x64748b;
  const lightWall = 0xf8fafc;
  const roofBlue = 0x1d4ed8;
  const sailCream = 0xfef3c7;

  // 1. Береговая таможенная площадка (на песчаном пляже)
  g.add(box(0.86, 0.04, 0.46, stoneGray, 0, 0.02, -0.22));

  // 2. Таможенный фахверковый склад на берегу
  g.add(box(0.46, 0.3, 0.36, lightWall, -0.16, 0.19, -0.24));
  g.add(box(0.48, 0.03, 0.38, darkWood, -0.16, 0.2, -0.24));
  g.add(box(0.48, 0.03, 0.38, darkWood, -0.16, 0.33, -0.24));
  for (const dx of [-0.38, -0.16, 0.06]) {
    for (const dz of [-0.41, -0.07]) {
      g.add(box(0.03, 0.3, 0.03, darkWood, dx, 0.19, dz));
    }
  }

  g.add(pitchedRoof(0.54, 0.22, 0.42, roofBlue, -0.16, 0.34, -0.24));
  g.add(box(0.03, 0.03, 0.44, darkWood, -0.16, 0.56, -0.24));

  g.add(box(0.11, 0.2, 0.025, oakWood, -0.16, 0.14, -0.425));
  g.add(box(0.09, 0.09, 0.025, 0xfef08a, 0.08, 0.22, -0.24, 0xf59e0b));

  // 3. Удлинённый свайный деревянный пирс, уходящий в открытую воду (+Z)
  for (const dx of [-0.15, 0.15]) {
    for (const dz of [0.08, 0.47, 0.86, 1.25, 1.64]) {
      g.add(cyl(0.03, 0.036, 0.38, 8, darkWood, dx, -0.11, dz));
    }
  }

  g.add(box(0.4, 0.04, 1.72, deckWood, 0, 0.065, 0.81));
  g.add(box(0.028, 0.03, 1.72, darkWood, -0.19, 0.095, 0.81));
  g.add(box(0.028, 0.03, 1.72, darkWood, 0.19, 0.095, 0.81));

  for (const dz of [0.85, 1.22, 1.56]) {
    g.add(cyl(0.026, 0.03, 0.09, 8, darkWood, -0.16, 0.13, dz));
    g.add(cyl(0.026, 0.03, 0.09, 8, darkWood, 0.16, 0.13, dz));
  }

  // 4. Портовый поворотный кран на причале
  g.add(box(0.22, 0.08, 0.22, oakWood, 0.24, 0.08, -0.16));
  g.add(box(0.05, 0.52, 0.05, darkWood, 0.24, 0.34, -0.16));

  const boom = box(0.04, 0.04, 0.44, oakWood, 0.24, 0.54, 0.02);
  boom.rotation.x = -0.32;
  g.add(boom);

  g.add(box(0.012, 0.24, 0.012, 0x334155, 0.24, 0.46, 0.21));
  g.add(box(0.11, 0.1, 0.11, 0xf59e0b, 0.24, 0.3, 0.21));

  g.add(cyl(0.042, 0.042, 0.11, 8, oakWood, -0.09, 0.14, 0.22));
  g.add(cyl(0.042, 0.042, 0.11, 8, 0x92400e, -0.09, 0.14, 0.34));

  // 5. Корабль у края пирса: когг (Эпоха I) -> каракка (после ocean_navigation_carracks)
  const shipGroup = new THREE.Group();
  shipGroup.position.set(0.38, -0.18, 1.72);

  const cogGroup = buildCogModel(darkWood, oakWood, deckWood, sailCream);
  const carrackGroup = buildCarrackModel(
    darkWood,
    oakWood,
    deckWood,
    sailCream,
  );
  carrackGroup.visible = false;

  shipGroup.add(cogGroup, carrackGroup);
  g.add(shipGroup);

  g.userData.shipGroup = shipGroup;
  g.userData.cogGroup = cogGroup;
  g.userData.carrackGroup = carrackGroup;

  return 0.72;
}

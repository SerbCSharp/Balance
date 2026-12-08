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

  // 3. Свайный деревянный пирс, уходящий далеко в открытую воду (+Z)
  for (const dx of [-0.15, 0.15]) {
    for (const dz of [0.08, 0.48, 0.88, 1.28]) {
      g.add(cyl(0.03, 0.036, 0.38, 8, darkWood, dx, -0.11, dz));
    }
  }

  g.add(box(0.4, 0.04, 1.38, deckWood, 0, 0.065, 0.64));
  g.add(box(0.028, 0.03, 1.38, darkWood, -0.19, 0.095, 0.64));
  g.add(box(0.028, 0.03, 1.38, darkWood, 0.19, 0.095, 0.64));

  // Швартовые кнехты на краю пирса
  for (const dz of [0.85, 1.22]) {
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

  // Бочки на настиле пирса
  g.add(cyl(0.042, 0.042, 0.11, 8, oakWood, -0.09, 0.14, 0.22));
  g.add(cyl(0.042, 0.042, 0.11, 8, 0x92400e, -0.09, 0.14, 0.34));

  // 5. Купеческий парусный когг в открытой воде у края пирса (z = 1.25 — далеко от скалы берега)
  const shipGroup = new THREE.Group();
  shipGroup.position.set(0.45, -0.18, 1.25);

  const lowerHull = createShipHullMesh(0.84, 0.28, 0.11, darkWood);
  lowerHull.position.set(0, -0.02, 0);
  shipGroup.add(lowerHull);

  const upperHull = createShipHullMesh(0.9, 0.32, 0.08, oakWood);
  upperHull.position.set(0, 0.08, 0);
  shipGroup.add(upperHull);

  const deck = createShipHullMesh(0.8, 0.24, 0.02, deckWood);
  deck.position.set(0, 0.155, 0);
  shipGroup.add(deck);

  shipGroup.add(box(0.22, 0.09, 0.2, 0x92400e, 0, 0.21, -0.28));
  shipGroup.add(box(0.16, 0.06, 0.14, 0x92400e, 0, 0.195, 0.28));

  const bowsprit = cyl(0.012, 0.018, 0.28, 8, darkWood, 0, 0.24, 0.46);
  bowsprit.rotation.x = Math.PI / 2 - 0.35;
  shipGroup.add(bowsprit);

  shipGroup.add(box(0.13, 0.07, 0.14, 0xf59e0b, 0, 0.2, 0.02));

  shipGroup.add(cyl(0.018, 0.024, 0.76, 8, darkWood, 0, 0.52, 0.03));
  shipGroup.add(box(0.44, 0.02, 0.02, darkWood, 0, 0.74, 0.05));

  const sail = createCurvedSailMesh(0.4, 0.34, sailCream);
  sail.position.set(0, 0.56, 0.055);
  shipGroup.add(sail);

  shipGroup.add(box(0.012, 0.035, 0.14, 0xdc2626, 0, 0.9, -0.04));

  g.add(shipGroup);
  g.userData.shipGroup = shipGroup;

  return 0.72;
}

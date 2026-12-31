import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildIndustrialSteamSawmill() {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const logBark = 0x92400e;
  const freshPlank = 0xfef3c7;
  const brick = 0x991b1b;
  const iron = 0x1e293b;
  const steel = 0x475569;

  // 1. Площадка лесопилки с опилками и настилом
  m.add(box(0.88, 0.03, 0.88, 0xd97706, 0, 0.015, 0));

  // 2. Двухэтажный лесопильный цех
  m.add(box(0.56, 0.16, 0.52, brick, -0.14, 0.1, -0.1));
  m.add(box(0.54, 0.24, 0.5, oak, -0.14, 0.3, -0.1));
  for (const dx of Array.of(-0.4, -0.14, 0.12)) {
    for (const dz of Array.of(-0.34, 0.14)) {
      m.add(box(0.035, 0.4, 0.035, beam, dx, 0.22, dz));
    }
  }
  m.add(pitchedRoof(0.62, 0.26, 0.58, steel, -0.14, 0.42, -0.1));
  m.add(box(0.035, 0.035, 0.6, beam, -0.14, 0.68, -0.1));

  // 3. Паровой котёл с топкой и дымовой трубой
  m.add(box(0.24, 0.14, 0.28, brick, 0.28, 0.09, -0.16));
  const boiler = cyl(0.095, 0.095, 0.28, 12, iron, 0.28, 0.24, -0.16);
  boiler.rotation.x = Math.PI / 2;
  m.add(boiler);
  m.add(cyl(0.036, 0.044, 0.68, 10, iron, 0.32, 0.58, -0.24));
  m.add(cyl(0.055, 0.055, 0.03, 10, steel, 0.32, 0.92, -0.24));

  // 4. Пильный стол с вращающейся дисковой пилой
  m.add(box(0.28, 0.12, 0.34, beam, 0.26, 0.08, 0.2));
  const feedLog = cyl(0.055, 0.055, 0.36, 10, logBark, 0.23, 0.18, 0.2);
  feedLog.rotation.x = Math.PI / 2;
  m.add(feedLog);

  const rotor = new THREE.Group();
  rotor.position.set(0.29, 0.19, 0.2);
  const sawDisc = cyl(0.11, 0.11, 0.012, 16, 0xcbd5e1, 0, 0, 0);
  sawDisc.rotation.z = Math.PI / 2;
  rotor.add(sawDisc);
  rotor.add(box(0.018, 0.18, 0.018, iron, 0, 0, 0));
  m.add(rotor);

  // 5. Штабель готовых досок и куча угля
  m.add(box(0.4, 0.025, 0.18, beam, -0.16, 0.04, 0.31));
  for (let row = 0; row < 4; row++) {
    m.add(box(0.38, 0.024, 0.16, freshPlank, -0.16, 0.065 + row * 0.034, 0.31));
  }
  m.add(box(0.16, 0.07, 0.14, 0x18181b, 0.32, 0.055, 0.02));

  return { group: m, rotor };
}

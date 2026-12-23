import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

export function buildTruckDepot(g) {
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const hubBlue = 0x0284c7;
  const brightCyan = 0x38bdf8;
  const ecoTeal = 0x14b8a6;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const cargoAmber = 0xf59e0b;

  // 1. Многоуровневая бетонная плита логистического терминала с разметкой полос
  g.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  g.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));
  g.add(box(0.76, 0.008, 0.018, cargoAmber, 0, 0.044, 0.14));

  // 2. Слева-сзади: двухъярусный автоматизированный стеллажный блок с панорамным остеклением
  g.add(box(0.54, 0.4, 0.46, wallWhite, -0.15, 0.24, -0.16));
  g.add(box(0.56, 0.038, 0.48, hubBlue, -0.15, 0.45, -0.16, brightCyan));
  g.add(pitchedRoof(0.58, 0.11, 0.5, steel, -0.15, 0.47, -0.16));

  // Вертикальные стальные пилястры и световые индикаторы стеллажей
  for (const dx of [-0.4, -0.15, 0.1]) {
    g.add(box(0.024, 0.42, 0.49, steel, dx, 0.24, -0.16));
  }
  for (const dx of [-0.28, -0.02]) {
    g.add(box(0.14, 0.13, 0.024, 0xbae6fd, dx, 0.31, 0.075, brightCyan));
  }

  // Два герметичных погрузочных дока с янтарными отбойниками
  for (const dx of [-0.28, -0.02]) {
    g.add(box(0.16, 0.18, 0.026, darkIron, dx, 0.13, 0.075));
    g.add(box(0.18, 0.02, 0.034, cargoAmber, dx, 0.225, 0.075));
  }

  // 3. Справа-сзади: высокая диспетчерская вышка управления трафиком с вращающимся радаром!
  g.add(box(0.24, 0.54, 0.42, wallWhite, 0.3, 0.31, -0.17));
  g.add(box(0.26, 0.036, 0.44, ecoTeal, 0.3, 0.59, -0.17, 0x0f766e));

  // Панорамная обзорная кабина диспетчеров на верхнем ярусе башни
  g.add(box(0.2, 0.13, 0.22, 0xbae6fd, 0.3, 0.48, -0.06, brightCyan));
  g.add(box(0.16, 0.11, 0.024, 0xbae6fd, 0.3, 0.25, 0.045, brightCyan));

  // Вращающийся двухъярусный радар-сканер логистической сети на вышке (rotor)
  g.add(cyl(0.02, 0.028, 0.08, 12, steel, 0.3, 0.65, -0.17));
  const rotor = new THREE.Group();
  rotor.position.set(0.3, 0.71, -0.17);
  rotor.add(cyl(0.024, 0.024, 0.04, 12, brightCyan, 0, 0, 0, hubBlue));
  rotor.add(box(0.2, 0.024, 0.018, wallWhite, 0, 0, 0));
  rotor.add(box(0.21, 0.01, 0.024, brightCyan, 0, 0.014, 0, hubBlue));
  rotor.add(cone(0.026, 0.055, 10, ecoTeal, 0, 0.045, 0, 0x0f766e));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 4. Спереди: портальный кран-штабелер и контейнерная рампа отгрузки
  g.add(box(0.78, 0.045, 0.24, steel, 0, 0.062, 0.28));

  // Ажурная портальная рама перегрузчика над правой зоной контейнеров
  for (const dx of [0.02, 0.38]) {
    for (const dz of [0.17, 0.39]) {
      g.add(box(0.024, 0.26, 0.024, cargoAmber, dx, 0.19, dz));
    }
    g.add(box(0.024, 0.024, 0.26, cargoAmber, dx, 0.32, 0.28));
  }
  g.add(box(0.4, 0.026, 0.036, steel, 0.2, 0.335, 0.28));
  g.add(box(0.07, 0.04, 0.07, darkIron, 0.2, 0.295, 0.28));

  // Штабели разноцветных грузовых контейнеров на рампе
  for (const [cx, cy, col] of [
    [-0.25, 0.118, hubBlue],
    [-0.08, 0.118, ecoTeal],
    [-0.165, 0.188, cargoAmber],
    [0.12, 0.118, wallWhite],
    [0.28, 0.118, hubBlue],
  ]) {
    g.add(box(0.13, 0.065, 0.16, col, cx, cy, 0.28));
    g.add(box(0.135, 0.012, 0.165, darkIron, cx, cy, 0.28));
  }

  return 0.78;
}

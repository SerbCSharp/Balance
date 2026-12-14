import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildOilWell(g) {
  const concrete = 0x64748b;
  const iron = 0x1e293b;
  const steel = 0x475569;
  const yellow = 0xeab308;
  const tankWhite = 0xe2e8f0;
  const oilBlack = 0x09090b;

  // 1. Бетонная площадка скважины с нефтяным пятном у устья
  g.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));
  g.add(cyl(0.14, 0.14, 0.012, 12, oilBlack, -0.18, 0.034, 0.18));

  // 2. Ажурная буровая вышка на заднем плане (слева-сзади)
  for (const [lx, lz, rz, rx] of [
    [-0.32, -0.32, -0.12, 0.12],
    [-0.04, -0.32, 0.12, 0.12],
    [-0.32, -0.04, -0.12, -0.12],
    [-0.04, -0.04, 0.12, -0.12],
  ]) {
    const leg = box(0.024, 0.92, 0.024, steel, lx, 0.47, lz);
    leg.rotation.z = rz;
    leg.rotation.x = rx;
    g.add(leg);
  }
  for (const hy of [0.32, 0.62, 0.88]) {
    const span = 0.28 - hy * 0.14;
    g.add(box(span, 0.02, span, iron, -0.18, hy, -0.18));
  }
  // Кронблок на вершине вышки
  g.add(box(0.14, 0.06, 0.14, yellow, -0.18, 0.94, -0.18));

  // 3. Станок-качалка с анимированным балансиром (спереди слева)
  g.add(box(0.18, 0.06, 0.44, iron, -0.18, 0.06, 0.06));
  // Треугольная стойка-пирамида
  const frontPost = box(0.03, 0.34, 0.03, yellow, -0.18, 0.23, 0.08);
  frontPost.rotation.x = -0.22;
  g.add(frontPost);
  const rearPost = box(0.03, 0.34, 0.03, yellow, -0.18, 0.23, -0.04);
  rearPost.rotation.x = 0.22;
  g.add(rearPost);

  // Качающийся балансир с «головой лошади» (используем rotor для живой анимации при работе)
  const rotor = new THREE.Group();
  rotor.position.set(-0.18, 0.39, 0.02);
  rotor.add(box(0.045, 0.055, 0.42, yellow, 0, 0, 0.02));
  rotor.add(box(0.06, 0.14, 0.08, iron, 0, -0.02, 0.22));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  // Шток насоса в устье скважины
  g.add(cyl(0.012, 0.012, 0.34, 8, 0xcbd5e1, -0.18, 0.2, 0.24));
  g.add(cyl(0.038, 0.045, 0.08, 10, iron, -0.18, 0.07, 0.24));

  // 4. Два вертикальных нефтехранилища (резервуара) и трубопровод (справа)
  for (const [rz, h] of [
    [-0.18, 0.44],
    [0.18, 0.38],
  ]) {
    g.add(cyl(0.14, 0.14, h, 16, tankWhite, 0.26, h / 2 + 0.03, rz));
    g.add(cyl(0.145, 0.145, 0.025, 16, iron, 0.26, h + 0.03, rz));
    g.add(cyl(0.143, 0.143, 0.022, 16, yellow, 0.26, h * 0.55, rz));
  }

  // Нефтепровод от устья скважины к резервуарам
  const pipe = cyl(0.018, 0.018, 0.44, 8, iron, 0.04, 0.08, 0.22);
  pipe.rotation.z = Math.PI / 2;
  g.add(pipe);

  // Будка оператора скважины (справа спереди)
  g.add(box(0.2, 0.18, 0.16, steel, 0.26, 0.12, 0.36));
  g.add(pitchedRoof(0.24, 0.07, 0.2, iron, 0.26, 0.21, 0.36));

  return 1.02;
}

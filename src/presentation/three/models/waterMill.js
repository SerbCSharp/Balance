import * as THREE from "three";
import { box, cyl, cone } from "../meshPrimitives.js";

export function buildWaterMill(g) {
  // Каменный цоколь + оштукатуренная башня с фахверковым поясом
  g.add(cyl(0.36, 0.4, 0.16, 12, 0x64748b, 0, 0.08, 0));
  g.add(cyl(0.28, 0.35, 0.72, 12, 0xf1f5f9, 0, 0.52, 0));
  g.add(cyl(0.31, 0.31, 0.05, 12, 0x451a03, 0, 0.55, 0));

  // Конусная черепичная крыша
  g.add(cone(0.36, 0.36, 12, 0x0284c7, 0, 1.06, 0));

  // Мешки с мукой у входа
  g.add(box(0.14, 0.12, 0.1, 0xfef3c7, -0.26, 0.08, 0.32));
  g.add(box(0.14, 0.12, 0.1, 0xfde68a, -0.14, 0.08, 0.35));

  // Вращающийся ротор с 4 решетчатыми лопастями
  const rotor = new THREE.Group();
  rotor.position.set(0, 0.74, 0.35);
  rotor.add(box(0.08, 0.92, 0.03, 0x78350f, 0, 0, 0));
  rotor.add(box(0.92, 0.08, 0.03, 0x78350f, 0, 0, 0));
  rotor.add(box(0.14, 0.34, 0.02, 0xfef3c7, 0.06, 0.26, 0.01));
  rotor.add(box(0.14, 0.34, 0.02, 0xfef3c7, -0.06, -0.26, 0.01));
  rotor.add(box(0.34, 0.14, 0.02, 0xfef3c7, 0.26, -0.06, 0.01));
  rotor.add(box(0.34, 0.14, 0.02, 0xfef3c7, -0.26, 0.06, 0.01));
  g.add(rotor);
  g.userData.rotor = rotor;

  return 1.32;
}

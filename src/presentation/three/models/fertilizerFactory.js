import * as THREE from "three";
import { box, cyl } from "../meshPrimitives.js";
import { buildIndustrialFertilizerFactory } from "./stages/industrialFertilizerFactory.js";
import { buildModernFertilizerFactory } from "./stages/modernFertilizerFactory.js";

export function buildFertilizerFactory(g) {
  const industrial = buildIndustrialFertilizerFactory();
  const modern = buildModernFertilizerFactory();
  modern.visible = false;

  // Общий вращающийся барабанный гранулятор во дворе (работает в обеих стадиях)
  for (const dz of Array.of(0.16, 0.36)) {
    g.add(box(0.22, 0.08, 0.04, 0x334155, 0.24, 0.06, dz));
  }
  const rotor = new THREE.Group();
  rotor.position.set(0.24, 0.17, 0.26);
  const drum = cyl(0.095, 0.095, 0.24, 14, 0x475569, 0, 0, 0);
  drum.rotation.x = Math.PI / 2;
  rotor.add(drum);
  const band = cyl(0.102, 0.102, 0.025, 14, 0xf59e0b, 0, 0, 0);
  band.rotation.x = Math.PI / 2;
  rotor.add(band);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "z";

  g.add(industrial, modern);
  g.userData.eraModels = {
    medieval: industrial,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({
      x: 0.36,
      y: 0.92,
      z: -0.34,
      color: "light",
      scale: 0.72,
    }),
    industrial: Array.of({
      x: 0.36,
      y: 0.92,
      z: -0.34,
      color: "light",
      scale: 0.72,
    }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.industrial;

  return 0.96;
}

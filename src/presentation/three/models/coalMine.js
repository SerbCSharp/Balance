import * as THREE from "three";
import { buildIndustrialCoalMine } from "./stages/industrialCoalMine.js";
import { buildModernCoalMine } from "./stages/modernCoalMine.js";

export function buildCoalMine(g) {
  const ind = buildIndustrialCoalMine();
  const mod = buildModernCoalMine();
  mod.group.visible = false;

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(ind.rotor, mod.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(ind.group, mod.group);
  g.userData.eraModels = {
    medieval: ind.group,
    industrial: ind.group,
    modern: mod.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: -0.36, y: 0.96, z: -0.34, color: "dark" }),
    industrial: Array.of({ x: -0.36, y: 0.96, z: -0.34, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.industrial;

  return 0.98;
}

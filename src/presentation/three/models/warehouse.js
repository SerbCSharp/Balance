import * as THREE from "three";
import { buildMedievalWarehouse } from "./stages/medievalWarehouse.js";
import { buildRenaissanceWarehouse } from "./stages/renaissanceWarehouse.js";
import { buildIndustrialWarehouse } from "./stages/industrialWarehouse.js";
import { buildModernWarehouse } from "./stages/modernWarehouse.js";
import { buildFuturisticWarehouse } from "./stages/futuristicWarehouse.js";

export function buildWarehouse(g) {
  const med = buildMedievalWarehouse();
  const ren = buildRenaissanceWarehouse();
  const ind = buildIndustrialWarehouse();
  const mod = buildModernWarehouse();
  const fut = buildFuturisticWarehouse();

  ren.group.visible = false;
  ind.group.visible = false;
  mod.group.visible = false;
  fut.group.visible = false;

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(ind.rotor, mod.rotor, fut.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  g.add(med.group, ren.group, ind.group, mod.group, fut.group);
  g.userData.eraModels = {
    medieval: med.group,
    renaissance: ren.group,
    industrial: ind.group,
    modern: mod.group,
    futuristic: fut.group,
  };
  return 1.32;
}

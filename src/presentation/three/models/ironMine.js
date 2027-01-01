import * as THREE from "three";
import { buildMedievalIronMine } from "./stages/medievalIronMine.js";
import { buildSteamIronMine } from "./stages/steamIronMine.js";
import { buildAutomatedIronMine } from "./stages/automatedIronMine.js";

export function buildIronMine(g) {
  const med = buildMedievalIronMine();
  const ind = buildSteamIronMine();
  const mod = buildAutomatedIronMine();
  ind.group.visible = false;
  mod.group.visible = false;

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, ind.rotor, mod.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(med.group, ind.group, mod.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial: ind.group,
    modern: mod.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: Array.of(
      { x: -0.31, y: 0.78, z: 0.175, color: "dark", scale: 0.72 },
      { x: 0.31, y: 0.78, z: -0.02, color: "light", scale: 0.65 },
    ),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.98;
}

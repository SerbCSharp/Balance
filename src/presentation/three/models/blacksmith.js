import * as THREE from "three";
import { buildMedievalBlacksmith } from "./stages/medievalBlacksmith.js";
import { buildGuildSmithy } from "./stages/guildSmithy.js";
import { buildForgeShop } from "./stages/forgeShop.js";
import { buildToolFactory } from "./stages/toolFactory.js";

export function buildBlacksmith(g) {
  const med = buildMedievalBlacksmith();
  const ren = buildGuildSmithy();
  const ind = buildForgeShop();
  const mod = buildToolFactory();
  ren.group.visible = false;
  ind.group.visible = false;
  mod.visible = false;

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, ren.rotor, ind.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(med.group, ren.group, ind.group, mod);
  g.userData.eraModels = {
    medieval: med.group,
    renaissance: ren.group,
    industrial: ind.group,
    modern: mod,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: -0.245, y: 0.85, z: -0.15, color: "dark" }),
    renaissance: Array.of({ x: -0.21, y: 0.83, z: -0.21, color: "dark" }),
    industrial: Array.of({ x: -0.36, y: 1.04, z: -0.34, color: "dark" }),
    modern: Array.of({ x: 0.32, y: 0.62, z: -0.22, color: "light" }),
  };
  g.userData.eraSparks = {
    medieval: Array.of({
      x: 0.03,
      y: 0.28,
      z: 0.22,
      spread: 0.03,
      height: 0.18,
    }),
    renaissance: Array.of({
      x: -0.21,
      y: 0.27,
      z: 0.16,
      spread: 0.03,
      height: 0.18,
    }),
    industrial: Array.of(
      { x: -0.19, y: 0.24, z: -0.15, spread: 0.04, height: 0.22 },
      { x: 0.27, y: 0.18, z: -0.12, spread: 0.04, height: 0.22 },
    ),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.18;
}

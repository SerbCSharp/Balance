import * as THREE from "three";
import { buildIndustrialCokeBlastFurnace } from "./stages/industrialCokeBlastFurnace.js";
import { buildHydrogenShaftFurnace } from "./stages/hydrogenShaftFurnace.js";

export function buildCokeBlastFurnace(g) {
  const ind = buildIndustrialCokeBlastFurnace();
  const futuristic = buildHydrogenShaftFurnace();
  futuristic.visible = false;

  g.add(ind.group, futuristic);
  g.userData.rotor = ind.rotor;
  g.userData.rotorAxis = "x";
  g.userData.eraModels = {
    medieval: ind.group,
    industrial: ind.group,
    modern: ind.group,
    futuristic,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: -0.2, y: 1.24, z: -0.15, color: "dark" }),
    industrial: Array.of({ x: -0.2, y: 1.24, z: -0.15, color: "dark" }),
    modern: Array.of({ x: -0.2, y: 1.24, z: -0.15, color: "dark" }),
    futuristic: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: Array.of({
      x: -0.2,
      y: 0.16,
      z: 0.07,
      spread: 0.05,
      height: 0.22,
    }),
    industrial: Array.of({
      x: -0.2,
      y: 0.16,
      z: 0.07,
      spread: 0.05,
      height: 0.22,
    }),
    modern: Array.of({
      x: -0.2,
      y: 0.16,
      z: 0.07,
      spread: 0.05,
      height: 0.22,
    }),
    futuristic: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.industrial;
  g.userData.sparks = g.userData.eraSparks.industrial;

  return 1.32;
}

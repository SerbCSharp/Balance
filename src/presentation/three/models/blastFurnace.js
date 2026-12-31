import { buildRenaissanceBlastFurnace } from "./stages/renaissanceBlastFurnace.js";
import { buildIndustrialBlastFurnace } from "./stages/industrialBlastFurnace.js";
import { buildModernBlastFurnace } from "./stages/modernBlastFurnace.js";

export function buildBlastFurnace(g) {
  const med = buildRenaissanceBlastFurnace();
  const industrial = buildIndustrialBlastFurnace();
  const modern = buildModernBlastFurnace();
  industrial.visible = false;
  modern.visible = false;

  g.add(med.group, industrial, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "x";
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: 0.08, y: 0.82, z: -0.15, color: "dark" }),
    industrial: Array.of({ x: -0.12, y: 1.05, z: -0.12, color: "dark" }),
    modern: Array.of({ x: -0.12, y: 0.96, z: -0.12, color: "light" }),
  };
  g.userData.eraSparks = {
    medieval: Array.of(
      { x: 0.08, y: 0.8, z: -0.15, spread: 0.05, height: 0.28 },
      { x: 0.08, y: 0.14, z: 0.08, spread: 0.035, height: 0.2 },
    ),
    industrial: Array.of({
      x: -0.12,
      y: 0.12,
      z: 0.1,
      spread: 0.04,
      height: 0.24,
    }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.1;
}

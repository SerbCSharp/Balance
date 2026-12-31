import { buildMedievalWeaverManufactory } from "./stages/medievalWeaverManufactory.js";
import { buildIndustrialWeaverManufactory } from "./stages/industrialWeaverManufactory.js";
import { buildModernWeaverManufactory } from "./stages/modernWeaverManufactory.js";

export function buildWeaverManufactory(g) {
  const med = buildMedievalWeaverManufactory();
  const industrial = buildIndustrialWeaverManufactory();
  const modern = buildModernWeaverManufactory();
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
    medieval: Array.of(),
    industrial: Array.of({ x: 0.34, y: 1.0, z: -0.24, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 1.1;
}

import * as THREE from "three";
import { buildMedievalOptician } from "./stages/medievalOptician.js";
import { buildModernOptician } from "./stages/modernOptician.js";

export function buildOptician(g) {
  const med = buildMedievalOptician();
  const mod = buildModernOptician();
  mod.group.visible = false;

  // Ориентируем локальную ось X поворотного стола современной стадии вертикально вверх
  const modPivot = new THREE.Group();
  modPivot.position.copy(mod.rotor.position);
  modPivot.rotation.z = Math.PI / 2;
  mod.rotor.position.set(0, 0, 0);
  mod.rotor.rotation.z = -Math.PI / 2;
  modPivot.add(mod.rotor);
  mod.group.add(modPivot);

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, modPivot);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(med.group, mod.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial: med.group,
    modern: mod.group,
  };
  return 0.98;
}

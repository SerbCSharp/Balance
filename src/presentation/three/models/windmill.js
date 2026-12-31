import * as THREE from "three";
import { buildRenaissanceWindmill } from "./stages/renaissanceWindmill.js";
import { buildModernFlourMill } from "./stages/modernFlourMill.js";

export function buildWindmill(g) {
  const ren = buildRenaissanceWindmill();
  const mod = buildModernFlourMill();
  mod.group.visible = false;

  // Ориентируем локальную ось Z крышной турбины современной стадии вертикально вверх (по оси Y)
  const modPivot = new THREE.Group();
  modPivot.position.copy(mod.rotor.position);
  modPivot.rotation.x = Math.PI / 2;
  mod.rotor.position.set(0, 0, 0);
  mod.rotor.rotation.x = -Math.PI / 2;
  modPivot.add(mod.rotor);
  mod.group.add(modPivot);

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(ren.rotor, modPivot);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "z";

  g.add(ren.group, mod.group);
  g.userData.eraModels = {
    medieval: ren.group,
    modern: mod.group,
  };

  return 1.06;
}

import * as THREE from "three";
import { buildBessemerSteelworks } from "./stages/bessemerSteelworks.js";
import { buildElectricArcSteelworks } from "./stages/electricArcSteelworks.js";

export function buildSteelworks(g) {
  const ind = buildBessemerSteelworks();
  const fut = buildElectricArcSteelworks();
  fut.group.visible = false;

  // Ориентируем локальную ось X ротора VI эпохи вертикально вверх (ось Y)
  const futPivot = new THREE.Group();
  futPivot.position.copy(fut.rotor.position);
  futPivot.rotation.z = Math.PI / 2;
  fut.rotor.position.set(0, 0, 0);
  fut.rotor.rotation.z = -Math.PI / 2;
  futPivot.add(fut.rotor);
  fut.group.add(futPivot);

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(ind.rotor, futPivot);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  const bessemerSparks = Array.of(
    { x: 0.25, y: 0.64, z: -0.15, scale: 0.32 },
    { x: 0.25, y: 1.19, z: -0.15, scale: 0.24 },
  );

  g.add(ind.group, fut.group);
  g.userData.eraModels = {
    medieval: ind.group,
    industrial: ind.group,
    modern: ind.group,
    futuristic: fut.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: 0.25, y: 1.2, z: -0.15, color: "dark" }),
    industrial: Array.of({ x: 0.25, y: 1.2, z: -0.15, color: "dark" }),
    modern: Array.of({ x: 0.25, y: 1.2, z: -0.15, color: "dark" }),
    futuristic: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: bessemerSparks,
    industrial: bessemerSparks,
    modern: bessemerSparks,
    futuristic: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.industrial;
  g.userData.sparks = g.userData.eraSparks.industrial;
  return 1.24;
}

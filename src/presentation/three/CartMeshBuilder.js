import * as THREE from "three";
import {
  CART_MATERIALS,
  CART_GEOMETRIES,
  CART_BLUEPRINTS,
} from "./cartBlueprints.js";

function createGeometryFromSpec([kind, a, b, c, d]) {
  if (kind === "box") return new THREE.BoxGeometry(a, b, c);
  if (kind === "canopy") {
    const g = new THREE.CylinderGeometry(a, a, b, c, 1, false, 0, Math.PI);
    g.rotateZ(Math.PI / 2);
    g.rotateY(Math.PI / 2);
    return g;
  }
  const g = new THREE.CylinderGeometry(a, b, c, d);
  if (kind === "cylX") g.rotateX(Math.PI / 2);
  if (kind === "cylZ") g.rotateZ(Math.PI / 2);
  return g;
}

export class CartMeshBuilder {
  constructor() {
    this.geos = {};
    this.mats = {};

    for (const [key, spec] of Object.entries(CART_GEOMETRIES)) {
      this.geos[key] = createGeometryFromSpec(spec);
    }
    for (const [key, props] of Object.entries(CART_MATERIALS)) {
      this.mats[key] = new THREE.MeshStandardMaterial(props);
    }
  }

  dispose() {
    for (const g of Object.values(this.geos)) g.dispose();
    for (const m of Object.values(this.mats)) m.dispose();
    this.geos = {};
    this.mats = {};
  }

  createCart(transportTier, direction, isDrone = false) {
    if (isDrone) return this.#buildDrone(direction);
    const bp = CART_BLUEPRINTS[transportTier] || CART_BLUEPRINTS.handcart;
    return this.#buildFromBlueprint(bp, direction === "TO_STORAGE");
  }

  #buildFromBlueprint(bp, isLoaded) {
    const group = new THREE.Group();

    for (const p of bp.parts) {
      const mesh = new THREE.Mesh(this.geos[p.geo], this.mats[p.mat]);
      mesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
      if (p.shadow) mesh.castShadow = true;
      group.add(mesh);
    }

    if (bp.cargo) {
      const c = bp.cargo;
      const scaleY = isLoaded ? c.scales[0] : c.scales[1];
      const mesh = new THREE.Mesh(this.geos[c.geo], this.mats[c.mat]);
      mesh.scale.y = scaleY;
      mesh.position.set(0, c.baseY + c.halfH * scaleY, c.z);
      mesh.castShadow = true;
      group.add(mesh);
    }

    if (bp.boxPod) {
      const pod = bp.boxPod;
      const matKey = isLoaded ? pod.mats[0] : pod.mats[1];
      const mesh = new THREE.Mesh(this.geos[pod.geo], this.mats[matKey]);
      mesh.position.set(pod.pos[0], pod.pos[1], pod.pos[2]);
      mesh.castShadow = true;
      group.add(mesh);
    }

    if (bp.chimneys) {
      group.userData.chimneys = bp.chimneys.map((ch) => ({ ...ch }));
    }

    return group;
  }

  #buildDrone(direction) {
    const group = new THREE.Group();

    const body = new THREE.Mesh(
      this.geos.droneBody,
      this.mats.dieselBoxLoaded,
    );
    body.position.y = 0.04;
    body.castShadow = true;
    group.add(body);

    for (const rot of [Math.PI / 4, -Math.PI / 4]) {
      const arm = new THREE.Mesh(this.geos.droneArm, this.mats.iron);
      arm.position.y = 0.045;
      arm.rotation.y = rot;
      group.add(arm);
    }

    const rotors = [];
    const mounts = [
      [-0.085, -0.085, 1],
      [0.085, -0.085, -1],
      [-0.085, 0.085, -1],
      [0.085, 0.085, 1],
    ];

    for (let i = 0; i < mounts.length; i++) {
      const [rx, rz, dir] = mounts[i];
      const hub = new THREE.Mesh(this.geos.droneHub, this.mats.iron);
      hub.position.set(rx, 0.052, rz);
      group.add(hub);

      const blade = new THREE.Mesh(this.geos.droneBlade, this.mats.droneRotor);
      blade.position.set(rx, 0.058, rz);
      blade.rotation.y = i * 0.7;
      blade.userData.spinDir = dir;
      group.add(blade);
      rotors.push(blade);
    }
    group.userData.rotors = rotors;

    const pod = new THREE.Mesh(
      this.geos.dronePod,
      direction === "TO_STORAGE"
        ? this.mats.dronePod
        : this.mats.dieselBoxEmpty,
    );
    pod.castShadow = true;
    group.add(pod);

    return group;
  }
}

import * as THREE from "three";
import { ModelPrimitives } from "./models/ModelPrimitives.js";

const CARGO_MATS = {
  grain: new THREE.MeshStandardMaterial({ color: 0xf1c40f, roughness: 0.6 }),
  flour: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 }),
  bread: new THREE.MeshStandardMaterial({ color: 0xd35400, roughness: 0.6 }),
  clay: new THREE.MeshStandardMaterial({ color: 0xb5651d, roughness: 0.6 }),
  brick: new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.6 }),
  ore: new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.6 }),
  iron: new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.6 }),
};

const MATS = {
  wood: new THREE.MeshStandardMaterial({ color: 0x9c6f44, roughness: 0.75 }),
  darkWood: new THREE.MeshStandardMaterial({
    color: 0x4e342e,
    roughness: 0.85,
  }),
  wheel: new THREE.MeshStandardMaterial({ color: 0x3e2723, roughness: 0.9 }),
  horse: new THREE.MeshStandardMaterial({ color: 0x8d4925, roughness: 0.6 }),
  horseDark: new THREE.MeshStandardMaterial({
    color: 0x2c1608,
    roughness: 0.85,
  }),
  shirt: new THREE.MeshStandardMaterial({ color: 0x3498db, roughness: 0.7 }),
  skin: new THREE.MeshStandardMaterial({ color: 0xffccaa, roughness: 0.6 }),
  hat: new THREE.MeshStandardMaterial({ color: 0xf39c12, roughness: 0.8 }),
};

export class CarriersMesh {
  constructor() {
    this.group = new THREE.Group();
    this.meshes = new Map();
    this.wheelGeo = ModelPrimitives.getCachedGeometry("carrier_wheel", () => {
      const geo = new THREE.CylinderGeometry(0.15, 0.15, 0.05, 14);
      geo.rotateZ(Math.PI / 2);
      return geo;
    });
  }

  _disposeEntry(entry) {
    this.group.remove(entry.root);
    entry.root.traverse((obj) => {
      if (obj.isMesh && obj.geometry && !obj.geometry.userData?.sharedGeometry) {
        obj.geometry.dispose();
      }
    });
  }

  sync(carriers, dt = 1 / 60) {
    const activeIds = new Set(carriers.map((c) => c.id));
    for (const [id, entry] of this.meshes.entries()) {
      if (!activeIds.has(id)) {
        this._disposeEntry(entry);
        this.meshes.delete(id);
      }
    }

    const time = performance.now() * 0.009;
    const turnAlpha = 1 - Math.exp(-14 * dt);

    for (const c of carriers) {
      let entry = this.meshes.get(c.id);
      if (!entry) {
        entry = this._createCartWithHorse();
        entry.root.rotation.y = c.rotationY;
        this.group.add(entry.root);
        this.meshes.set(c.id, entry);
      }

      entry.root.position.set(c.worldPos.x, 0, c.worldPos.z);

      let diff = c.rotationY - entry.root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      entry.root.rotation.y += diff * turnAlpha;

      const swing = Math.sin(time) * 0.45;
      entry.legs.fl.rotation.x = swing;
      entry.legs.br.rotation.x = swing;
      entry.legs.fr.rotation.x = -swing;
      entry.legs.bl.rotation.x = -swing;
      entry.horse.position.y = Math.abs(Math.cos(time)) * 0.025;

      const cargoMat = c.resource ? CARGO_MATS[c.resource] : null;
      if (cargoMat) {
        entry.cargoGroup.visible = true;
        if (entry.cargoA.material !== cargoMat) {
          entry.cargoA.material = cargoMat;
          entry.cargoB.material = cargoMat;
        }
      } else {
        entry.cargoGroup.visible = false;
      }
    }
  }

  _box(w, h, d, mat, x, y, z) {
    const mesh = new THREE.Mesh(ModelPrimitives.boxGeo(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    return mesh;
  }

  _createCartWithHorse() {
    const root = new THREE.Group();

    const cartZ = -0.24;
    root.add(this._box(0.46, 0.05, 0.64, MATS.wood, 0, 0.19, cartZ));
    root.add(this._box(0.04, 0.16, 0.64, MATS.darkWood, -0.21, 0.29, cartZ));
    root.add(this._box(0.04, 0.16, 0.64, MATS.darkWood, 0.21, 0.29, cartZ));
    root.add(this._box(0.46, 0.16, 0.04, MATS.darkWood, 0, 0.29, cartZ - 0.3));
    root.add(this._box(0.46, 0.14, 0.04, MATS.darkWood, 0, 0.28, cartZ + 0.3));

    const wheelOffsets = [
      [-0.25, 0.15, cartZ - 0.18],
      [0.25, 0.15, cartZ - 0.18],
      [-0.25, 0.15, cartZ + 0.18],
      [0.25, 0.15, cartZ + 0.18],
    ];
    for (const [wx, wy, wz] of wheelOffsets) {
      const wheel = new THREE.Mesh(this.wheelGeo, MATS.wheel);
      wheel.position.set(wx, wy, wz);
      wheel.castShadow = true;
      root.add(wheel);
    }

    root.add(this._box(0.025, 0.025, 0.44, MATS.darkWood, -0.12, 0.26, 0.22));
    root.add(this._box(0.025, 0.025, 0.44, MATS.darkWood, 0.12, 0.26, 0.22));

    const driver = new THREE.Group();
    driver.position.set(0, 0.26, cartZ + 0.22);
    const torso = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.06, 0.08, 0.16, 8),
      MATS.shirt,
    );
    torso.position.y = 0.08;
    const head = new THREE.Mesh(
      ModelPrimitives.getCachedGeometry(
        "driver_head",
        () => new THREE.SphereGeometry(0.055, 8, 8),
      ),
      MATS.skin,
    );
    head.position.y = 0.2;
    const hatBrim = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.1, 0.1, 0.015, 10),
      MATS.hat,
    );
    hatBrim.position.y = 0.24;
    driver.add(torso, head, hatBrim);
    root.add(driver);

    const cargoGroup = new THREE.Group();
    const cargoA = this._box(
      0.32,
      0.18,
      0.22,
      CARGO_MATS.grain,
      0,
      0.3,
      cartZ - 0.14,
    );
    const cargoB = this._box(
      0.3,
      0.16,
      0.2,
      CARGO_MATS.grain,
      0,
      0.29,
      cartZ + 0.08,
    );
    cargoGroup.add(cargoA, cargoB);
    root.add(cargoGroup);

    const horse = new THREE.Group();
    const horseZ = 0.36;

    const body = new THREE.Mesh(
      ModelPrimitives.getCachedGeometry(
        "horse_body",
        () => new THREE.CapsuleGeometry(0.095, 0.24, 6, 10),
      ),
      MATS.horse,
    );
    body.rotation.x = Math.PI / 2;
    body.position.set(0, 0.3, horseZ);
    body.castShadow = true;
    horse.add(body);

    const neck = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.045, 0.075, 0.22, 8),
      MATS.horse,
    );
    neck.position.set(0, 0.43, horseZ + 0.16);
    neck.rotation.x = 0.42;
    neck.castShadow = true;
    horse.add(neck);

    const snout = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.03, 0.05, 0.17, 8),
      MATS.horse,
    );
    snout.rotation.x = Math.PI / 2 + 0.25;
    snout.position.set(0, 0.49, horseZ + 0.25);
    snout.castShadow = true;
    horse.add(snout);

    const earGeo = ModelPrimitives.getCachedGeometry(
      "horse_ear",
      () => new THREE.ConeGeometry(0.018, 0.05, 5),
    );
    const leftEar = new THREE.Mesh(earGeo, MATS.horseDark);
    leftEar.position.set(-0.025, 0.56, horseZ + 0.19);
    const rightEar = new THREE.Mesh(earGeo, MATS.horseDark);
    rightEar.position.set(0.025, 0.56, horseZ + 0.19);
    horse.add(leftEar, rightEar);

    const mane = this._box(
      0.025,
      0.18,
      0.04,
      MATS.horseDark,
      0,
      0.45,
      horseZ + 0.11,
    );
    mane.rotation.x = 0.42;
    const tail = new THREE.Mesh(
      ModelPrimitives.getCachedGeometry(
        "horse_tail",
        () => new THREE.ConeGeometry(0.03, 0.22, 6),
      ),
      MATS.horseDark,
    );
    tail.rotation.x = -0.35;
    tail.position.set(0, 0.24, horseZ - 0.22);
    horse.add(mane, tail);

    const legGeo = ModelPrimitives.cylGeo(0.022, 0.016, 0.24, 6);
    const makeLeg = (lx, lz) => {
      const pivot = new THREE.Group();
      pivot.position.set(lx, 0.24, lz);
      const legMesh = new THREE.Mesh(legGeo, MATS.horse);
      legMesh.position.y = -0.12;
      legMesh.castShadow = true;
      pivot.add(legMesh);
      horse.add(pivot);
      return pivot;
    };

    const legs = {
      fl: makeLeg(-0.055, horseZ + 0.12),
      fr: makeLeg(0.055, horseZ + 0.12),
      bl: makeLeg(-0.055, horseZ - 0.12),
      br: makeLeg(0.055, horseZ - 0.12),
    };

    root.add(horse);

    return { root, horse, legs, cargoGroup, cargoA, cargoB };
  }
}

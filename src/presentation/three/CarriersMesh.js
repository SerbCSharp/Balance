import * as THREE from "three";
import { MATS as SHARED_MATS } from "./models/ModelPrimitives.js";
import { HorseCartModel } from "./carriers/HorseCartModel.js";
import { SteamTractorModel } from "./carriers/SteamTractorModel.js";
import { MotorTruckModel } from "./carriers/MotorTruckModel.js";

const CARGO_MATS = {
  grain: SHARED_MATS.wheat,
  flour: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 }),
  bread: new THREE.MeshStandardMaterial({ color: 0xd35400, roughness: 0.6 }),
  clay: SHARED_MATS.clay,
  brick: new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.6 }),
  ore: SHARED_MATS.ore,
  coal: SHARED_MATS.coal,
  iron: new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.6 }),
  wool: SHARED_MATS.wool,
  clothes: SHARED_MATS.clothes,
};

const VEHICLE_SCALES = {
  CART: 0.68,
  TRACTOR: 0.62,
  TRUCK: 0.64,
};

export class CarriersMesh {
  constructor() {
    this.group = new THREE.Group();
    this.meshes = new Map();
  }

  _getVehicleKind(tier) {
    if (tier >= 4) return "TRUCK";
    if (tier >= 3) return "TRACTOR";
    return "CART";
  }

  sync(carriers, dt = 1 / 60) {
    const activeIds = new Set(carriers.map((c) => c.id));
    for (const [id, entry] of this.meshes.entries()) {
      if (!activeIds.has(id)) {
        this.group.remove(entry.root);
        this.meshes.delete(id);
      }
    }

    const time = performance.now() * 0.009;
    const turnAlpha = 1 - Math.exp(-14 * dt);

    for (const c of carriers) {
      const kind = this._getVehicleKind(c.tier || 1);
      let entry = this.meshes.get(c.id);

      if (entry && entry.kind !== kind) {
        this.group.remove(entry.root);
        entry = null;
      }

      if (!entry) {
        entry =
          kind === "TRUCK"
            ? MotorTruckModel.create(CARGO_MATS.grain)
            : kind === "TRACTOR"
              ? SteamTractorModel.create(CARGO_MATS.grain)
              : HorseCartModel.create(CARGO_MATS.grain);
        entry.kind = kind;
        entry.root.scale.setScalar(VEHICLE_SCALES[kind]);
        entry.root.rotation.y = c.rotationY;
        this.group.add(entry.root);
        this.meshes.set(c.id, entry);
      }

      entry.root.position.set(c.worldPos.x, 0, c.worldPos.z);

      let diff = c.rotationY - entry.root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      entry.root.rotation.y += diff * turnAlpha;

      entry.animate?.(dt, time);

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
}

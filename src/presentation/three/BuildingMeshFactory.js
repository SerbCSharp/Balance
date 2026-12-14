import * as THREE from "three";
import { buildPeasantHouse } from "./models/peasantHouse.js";
import { BASE_MODEL_BUILDERS } from "./registries/base.js";
import { ERA1_MODEL_BUILDERS } from "./registries/era1.js";
import { ERA2_MODEL_BUILDERS } from "./registries/era2.js";
import { ERA3_MODEL_BUILDERS } from "./registries/era3.js";
import { ERA4_MODEL_BUILDERS } from "./registries/era4.js";
import { ERA5_MODEL_BUILDERS } from "./registries/era5.js";

const MODEL_BUILDERS = {
  ...BASE_MODEL_BUILDERS,
  ...ERA1_MODEL_BUILDERS,
  ...ERA2_MODEL_BUILDERS,
  ...ERA3_MODEL_BUILDERS,
  ...ERA4_MODEL_BUILDERS,
  ...ERA5_MODEL_BUILDERS,
};

export class BuildingMeshFactory {
  static create(type, seed = 0) {
    const group = new THREE.Group();
    const builder = MODEL_BUILDERS[type] || buildPeasantHouse;
    const topHeight = builder(group, seed);

    group.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    return { group, topHeight };
  }
}


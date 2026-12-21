import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { buildPeasantHouse } from "./models/peasantHouse.js";
import { BASE_MODEL_BUILDERS } from "./registries/base.js";
import { ERA1_MODEL_BUILDERS } from "./registries/era1.js";
import { ERA2_MODEL_BUILDERS } from "./registries/era2.js";
import { ERA3_MODEL_BUILDERS } from "./registries/era3.js";
import { ERA4_MODEL_BUILDERS } from "./registries/era4.js";
import { ERA5_MODEL_BUILDERS } from "./registries/era5.js";
import { ERA6_MODEL_BUILDERS } from "./registries/era6.js";

const MODEL_BUILDERS = {
  ...BASE_MODEL_BUILDERS,
  ...ERA1_MODEL_BUILDERS,
  ...ERA2_MODEL_BUILDERS,
  ...ERA3_MODEL_BUILDERS,
  ...ERA4_MODEL_BUILDERS,
  ...ERA5_MODEL_BUILDERS,
  ...ERA6_MODEL_BUILDERS,
};

function mergeStaticSubtree(root, protectedSet) {
  root.updateMatrixWorld(true);
  const invRootMatrix = root.matrixWorld.clone().invert();

  const buckets = new Map();
  const toRemove = [];

  const collect = (node) => {
    if (protectedSet.has(node)) return;

    if (node.isMesh && node.geometry && node.material) {
      const isSmallDetail = Boolean(node.geometry.userData?.isSmallDetail);
      const key = `${node.material.uuid}:${isSmallDetail ? 1 : 0}`;

      let geo = node.geometry.index
        ? node.geometry.toNonIndexed()
        : node.geometry.clone();

      if (geo.attributes.uv) geo.deleteAttribute("uv");

      const relMatrix = invRootMatrix.clone().multiply(node.matrixWorld);
      geo.applyMatrix4(relMatrix);

      if (!buckets.has(key)) {
        buckets.set(key, {
          material: node.material,
          isSmallDetail,
          geometries: [],
        });
      }
      buckets.get(key).geometries.push(geo);
      toRemove.push(node);
      return;
    }

    for (const child of [...node.children]) {
      collect(child);
    }
  };

  for (const child of [...root.children]) {
    collect(child);
  }

  if (toRemove.length <= 1) {
    for (const bucket of buckets.values()) {
      for (const g of bucket.geometries) g.dispose();
    }
    return;
  }

  for (const mesh of toRemove) {
    mesh.parent?.remove(mesh);
    if (!mesh.geometry.userData?.shared) {
      mesh.geometry.dispose();
    }
  }

  for (const { material, isSmallDetail, geometries } of buckets.values()) {
    const mergedGeo =
      geometries.length === 1
        ? geometries[0]
        : mergeGeometries(geometries, false);

    if (geometries.length > 1) {
      for (const g of geometries) g.dispose();
    }

    if (!mergedGeo) continue;

    mergedGeo.userData.isSmallDetail = isSmallDetail;

    const mergedMesh = new THREE.Mesh(mergedGeo, material);
    mergedMesh.castShadow = !isSmallDetail;
    mergedMesh.receiveShadow = true;
    mergedMesh.matrixAutoUpdate = false;
    mergedMesh.updateMatrix();
    root.add(mergedMesh);
  }
}

export class BuildingMeshFactory {
  static create(type, seed = 0) {
    const group = new THREE.Group();
    const builder = MODEL_BUILDERS[type] || buildPeasantHouse;
    const topHeight = builder(group, seed);

    const protectedSet = new Set();
    if (group.userData.rotor) protectedSet.add(group.userData.rotor);
    if (group.userData.shipGroup) protectedSet.add(group.userData.shipGroup);

    const dynamicRoots = new Set();
    if (group.userData.eraModels) {
      for (const m of Object.values(group.userData.eraModels)) {
        protectedSet.add(m);
        dynamicRoots.add(m);
      }
    }
    if (group.userData.monumentStages) {
      for (const m of group.userData.monumentStages) {
        protectedSet.add(m);
        dynamicRoots.add(m);
      }
    }
    if (group.userData.monumentCranes) {
      protectedSet.add(group.userData.monumentCranes);
      dynamicRoots.add(group.userData.monumentCranes);
    }
    if (group.userData.shipModels) {
      for (const m of Object.values(group.userData.shipModels)) {
        protectedSet.add(m);
        dynamicRoots.add(m);
      }
    }

    mergeStaticSubtree(group, protectedSet);
    for (const subRoot of dynamicRoots) {
      mergeStaticSubtree(subRoot, protectedSet);
    }

    group.traverse((child) => {
      if (child.isMesh) {
        const isSmall = Boolean(child.geometry?.userData?.isSmallDetail);
        child.castShadow = !isSmall;
        child.receiveShadow = true;
      }

      let isDynamic = false;
      let curr = child;
      while (curr) {
        if (
          curr === group.userData.rotor ||
          curr === group.userData.shipGroup
        ) {
          isDynamic = true;
          break;
        }
        curr = curr.parent;
      }

      if (!isDynamic && child !== group) {
        child.matrixAutoUpdate = false;
        child.updateMatrix();
      }
    });

    return { group, topHeight };
  }
}

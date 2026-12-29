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

const TEMPLATE_CACHE = new Map();

const RESIDENTIAL_VARIANTS = new Set([
  "peasant_house",
  "burgher_house",
  "tenement_house",
  "bio_residence",
]);

function mergeStaticSubtree(root, protectedSet) {
  root.updateMatrixWorld(true);
  const invRootMatrix = root.matrixWorld.clone().invert();

  const buckets = new Map();
  const toRemove = Array.of();

  const collect = (node) => {
    if (protectedSet.has(node)) return;

    if (node.isMesh && node.geometry && node.material) {
      const isSmallDetail = Boolean(node.geometry.userData?.isSmallDetail);
      const key = `${node.material.uuid}:${isSmallDetail ? 1 : 0}`;

      let geo = node.geometry.index
        ? node.geometry.toNonIndexed()
        : node.geometry.clone();

      if (!node.material.userData?.hasTexture && geo.attributes.uv) {
        geo.deleteAttribute("uv");
      }

      const relMatrix = invRootMatrix.clone().multiply(node.matrixWorld);
      geo.applyMatrix4(relMatrix);

      if (!buckets.has(key)) {
        buckets.set(key, {
          material: node.material,
          isSmallDetail,
          geometries: Array.of(),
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
    mergedGeo.userData.shared = true;

    const mergedMesh = new THREE.Mesh(mergedGeo, material);
    mergedMesh.castShadow = !isSmallDetail;
    mergedMesh.receiveShadow = true;
    mergedMesh.matrixAutoUpdate = false;
    mergedMesh.updateMatrix();
    root.add(mergedMesh);
  }
}

function buildTemplate(type, seed) {
  const group = new THREE.Group();
  const builder = MODEL_BUILDERS[type] || buildPeasantHouse;
  const topHeight = builder(group, seed);

  const protectedSet = new Set();
  const dynamicNodes = new Set();
  const subRotors = Array.isArray(group.userData.rotor?.userData?.subRotors)
    ? group.userData.rotor.userData.subRotors
    : [];

  const protectChain = (node) => {
    if (!node) return;
    dynamicNodes.add(node);
    let curr = node;
    while (curr && curr !== group) {
      protectedSet.add(curr);
      curr = curr.parent;
    }
  };

  protectChain(group.userData.rotor);
  for (const sub of subRotors) {
    protectChain(sub);
  }
  protectChain(group.userData.shipGroup);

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
      if (child.geometry) child.geometry.userData.shared = true;
      const isSmall = Boolean(child.geometry?.userData?.isSmallDetail);
      child.castShadow = !isSmall;
      child.receiveShadow = true;
    }

    let isDynamic = false;
    let curr = child;
    while (curr && curr !== group) {
      if (dynamicNodes.has(curr)) {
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

  return { templateGroup: group, topHeight };
}

function cloneTemplateGroup(templateGroup) {
  const srcNodes = Array.of();
  templateGroup.traverse((n) => srcNodes.push(n));

  const clonedGroup = templateGroup.clone(true);
  const dstNodes = Array.of();
  clonedGroup.traverse((n) => dstNodes.push(n));

  const nodeMap = new Map();
  for (let i = 0; i < srcNodes.length; i++) {
    nodeMap.set(srcNodes[i], dstNodes[i]);
  }

  const srcData = templateGroup.userData;
  const dstData = {};

  if (srcData.rotor) {
    dstData.rotor = nodeMap.get(srcData.rotor) || null;
    if (dstData.rotor) {
      dstData.rotor.userData = { ...srcData.rotor.userData };
      if (Array.isArray(srcData.rotor.userData?.subRotors)) {
        dstData.rotor.userData.subRotors = srcData.rotor.userData.subRotors
          .map((srcSub) => {
            const dstSub = nodeMap.get(srcSub);
            if (dstSub) {
              dstSub.userData = { ...srcSub.userData };
            }
            return dstSub;
          })
          .filter(Boolean);
      }
    }
  }
  if (srcData.rotorAxis) dstData.rotorAxis = srcData.rotorAxis;
  if (srcData.rotorMode) dstData.rotorMode = srcData.rotorMode;
  if (srcData.rotorAmp) dstData.rotorAmp = srcData.rotorAmp;

  if (srcData.shipGroup) {
    dstData.shipGroup = nodeMap.get(srcData.shipGroup) || null;
  }
  if (srcData.shipModels) {
    dstData.shipModels = {};
    for (const [k, m] of Object.entries(srcData.shipModels)) {
      dstData.shipModels[k] = nodeMap.get(m);
    }
  }
  if (srcData.eraModels) {
    dstData.eraModels = {};
    for (const [k, m] of Object.entries(srcData.eraModels)) {
      dstData.eraModels[k] = nodeMap.get(m);
    }
  }
  if (srcData.monumentStages) {
    dstData.monumentStages = srcData.monumentStages.map((m) => nodeMap.get(m));
  }
  if (srcData.monumentCranes) {
    dstData.monumentCranes = nodeMap.get(srcData.monumentCranes) || null;
  }
  if (srcData.chimneys) {
    dstData.chimneys = srcData.chimneys.map((c) => ({ ...c }));
  }
  if (srcData.eraChimneys) {
    dstData.eraChimneys = {};
    for (const [k, list] of Object.entries(srcData.eraChimneys)) {
      dstData.eraChimneys[k] = list.map((c) => ({ ...c }));
    }
  }
  if (srcData.sparks) {
    dstData.sparks = srcData.sparks.map((s) => ({ ...s }));
  }
  if (srcData.eraSparks) {
    dstData.eraSparks = {};
    for (const [k, list] of Object.entries(srcData.eraSparks)) {
      dstData.eraSparks[k] = list.map((s) => ({ ...s }));
    }
  }

  clonedGroup.userData = dstData;
  return clonedGroup;
}

export class BuildingMeshFactory {
  static create(type, seed = 0) {
    const variant = RESIDENTIAL_VARIANTS.has(type) ? seed % 3 : 0;
    const cacheKey = `${type}:${variant}`;

    let entry = TEMPLATE_CACHE.get(cacheKey);
    if (!entry) {
      entry = buildTemplate(type, seed);
      TEMPLATE_CACHE.set(cacheKey, entry);
    }

    return {
      group: cloneTemplateGroup(entry.templateGroup),
      topHeight: entry.topHeight,
    };
  }
}

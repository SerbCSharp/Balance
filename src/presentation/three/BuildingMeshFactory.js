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
const SHARED_MERGED_MATS = new Map();
const _invRootMatrix = new THREE.Matrix4();
const _relMatrix = new THREE.Matrix4();

const RESIDENTIAL_VARIANTS = new Set([
  "peasant_house",
  "burgher_house",
  "tenement_house",
  "bio_residence",
]);

function isNodeVisibleFrom(node, stopRoot) {
  let curr = node;
  while (curr && curr !== stopRoot) {
    if (!curr.visible) return false;
    curr = curr.parent;
  }
  return true;
}

function getSharedVertexColoredMaterial(srcMat) {
  const hasEmissive =
    srcMat.emissive &&
    (srcMat.emissive.r > 0 || srcMat.emissive.g > 0 || srcMat.emissive.b > 0);
  if (hasEmissive || srcMat.transparent) {
    return srcMat;
  }

  const mapUuid = srcMat.map ? srcMat.map.uuid : "nomap";
  const key = `${mapUuid}:${srcMat.roughness}:${srcMat.metalness}:${srcMat.bumpScale}`;
  let shared = SHARED_MERGED_MATS.get(key);
  if (!shared) {
    shared = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: srcMat.map || null,
      bumpMap: srcMat.bumpMap || null,
      bumpScale: srcMat.bumpScale || 0,
      roughness: srcMat.roughness ?? 0.9,
      metalness: srcMat.metalness ?? 0,
      vertexColors: true,
    });
    shared.userData.shared = true;
    shared.userData.hasTexture = Boolean(srcMat.map);
    SHARED_MERGED_MATS.set(key, shared);
  }
  return shared;
}

function bakeColorAttribute(geo, color) {
  const count = geo.attributes.position.count;
  const colors = new Float32Array(count * 3);
  const r = color.r;
  const g = color.g;
  const b = color.b;
  for (let i = 0; i < count; i++) {
    const idx = i * 3;
    colors[idx] = r;
    colors[idx + 1] = g;
    colors[idx + 2] = b;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
}

function mergeStaticSubtree(root, protectedSet) {
  if (root.userData?._merged) return;
  if (root.userData) root.userData._merged = true;

  root.updateMatrixWorld(true);
  _invRootMatrix.copy(root.matrixWorld).invert();

  const buckets = new Map();
  const toRemove = Array.of();

  const collect = (node) => {
    if (protectedSet.has(node)) return;

    if (node.isMesh && node.geometry && node.material) {
      const targetMat = getSharedVertexColoredMaterial(node.material);
      const isSmallDetail = Boolean(node.geometry.userData?.isSmallDetail);
      const key = `${targetMat.uuid}:${isSmallDetail ? 1 : 0}`;

      const geo = node.geometry.index
        ? node.geometry.toNonIndexed()
        : node.geometry.clone();

      if (!targetMat.userData?.hasTexture && geo.attributes.uv) {
        geo.deleteAttribute("uv");
      }

      if (targetMat.vertexColors) {
        bakeColorAttribute(geo, node.material.color);
      }

      _relMatrix.multiplyMatrices(_invRootMatrix, node.matrixWorld);
      geo.applyMatrix4(_relMatrix);

      let bucket = buckets.get(key);
      if (!bucket) {
        bucket = {
          material: targetMat,
          isSmallDetail,
          geometries: Array.of(),
        };
        buckets.set(key, bucket);
      }
      bucket.geometries.push(geo);
      toRemove.push(node);
      return;
    }

    const children = node.children;
    for (let i = 0; i < children.length; i++) {
      collect(children[i]);
    }
  };

  const rootChildren = root.children;
  for (let i = 0; i < rootChildren.length; i++) {
    collect(rootChildren[i]);
  }

  if (toRemove.length <= 1) {
    for (const bucket of buckets.values()) {
      for (const g of bucket.geometries) g.dispose();
    }
    return;
  }

  for (let i = 0; i < toRemove.length; i++) {
    const mesh = toRemove[i];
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
      for (let i = 0; i < geometries.length; i++) geometries[i].dispose();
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

function finalizeStaticFlags(root, dynamicNodes) {
  root.traverse((child) => {
    if (child.isMesh) {
      if (child.geometry) child.geometry.userData.shared = true;
      const isSmall = Boolean(child.geometry?.userData?.isSmallDetail);
      child.castShadow = !isSmall;
      child.receiveShadow = true;
    }

    let isDynamic = false;
    let curr = child;
    while (curr && curr !== root) {
      if (dynamicNodes.has(curr)) {
        isDynamic = true;
        break;
      }
      curr = curr.parent;
    }

    if (!isDynamic && child !== root) {
      child.matrixAutoUpdate = false;
      child.updateMatrix();
    }
  });
}

function collectProtectedAndDynamic(group) {
  const protectedSet = new Set();
  const dynamicNodes = new Set();
  const subRotors = Array.isArray(group.userData.rotor?.userData?.subRotors)
    ? group.userData.rotor.userData.subRotors
    : Array.of();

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

  if (group.userData.eraModels) {
    for (const m of Object.values(group.userData.eraModels)) {
      protectedSet.add(m);
    }
  }
  if (group.userData.monumentStages) {
    for (const m of group.userData.monumentStages) {
      protectedSet.add(m);
    }
  }
  if (group.userData.monumentCranes) {
    protectedSet.add(group.userData.monumentCranes);
  }
  if (group.userData.shipModels) {
    for (const m of Object.values(group.userData.shipModels)) {
      protectedSet.add(m);
    }
  }

  return { protectedSet, dynamicNodes };
}

function buildTemplate(type, seed, initialStage = "medieval") {
  const group = new THREE.Group();
  const builder = MODEL_BUILDERS[type] || buildPeasantHouse;
  const topHeight = builder(group, seed);

  const { protectedSet, dynamicNodes } = collectProtectedAndDynamic(group);
  group.userData._protectedSet = protectedSet;
  group.userData._dynamicNodes = dynamicNodes;

  mergeStaticSubtree(group, protectedSet);

  if (group.userData.eraModels) {
    const models = group.userData.eraModels;
    const targetModel = models[initialStage] || models.medieval;
    if (targetModel) {
      mergeStaticSubtree(targetModel, protectedSet);
    }
    for (const model of Object.values(models)) {
      if (model && model !== targetModel && isNodeVisibleFrom(model, group)) {
        mergeStaticSubtree(model, protectedSet);
      }
    }
  }

  if (group.userData.monumentStages) {
    for (const m of group.userData.monumentStages) {
      if (m && m.visible) mergeStaticSubtree(m, protectedSet);
    }
  }
  if (group.userData.monumentCranes) {
    mergeStaticSubtree(group.userData.monumentCranes, protectedSet);
  }
  if (group.userData.shipModels) {
    for (const m of Object.values(group.userData.shipModels)) {
      if (m && m.visible) mergeStaticSubtree(m, protectedSet);
    }
  }

  finalizeStaticFlags(group, dynamicNodes);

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
  static ensureSubtreeMerged(rootGroup, targetNode) {
    if (!rootGroup || !targetNode || targetNode.userData?._merged) return;

    const protectedSet = new Set();
    const dynamicNodes = new Set();
    const subRotors = Array.isArray(
      rootGroup.userData.rotor?.userData?.subRotors,
    )
      ? rootGroup.userData.rotor.userData.subRotors
      : Array.of();

    const protectChain = (node) => {
      if (!node) return;
      dynamicNodes.add(node);
      let curr = node;
      while (curr && curr !== rootGroup) {
        protectedSet.add(curr);
        curr = curr.parent;
      }
    };

    protectChain(rootGroup.userData.rotor);
    for (const sub of subRotors) protectChain(sub);
    protectChain(rootGroup.userData.shipGroup);

    mergeStaticSubtree(targetNode, protectedSet);
    finalizeStaticFlags(targetNode, dynamicNodes);
  }

  static create(type, seed = 0, initialStage = "medieval") {
    const variant = RESIDENTIAL_VARIANTS.has(type) ? seed % 3 : 0;
    const cacheKey = `${type}:${variant}`;

    let entry = TEMPLATE_CACHE.get(cacheKey);
    if (!entry) {
      entry = buildTemplate(type, seed, initialStage);
      TEMPLATE_CACHE.set(cacheKey, entry);
    } else if (entry.templateGroup.userData.eraModels) {
      const models = entry.templateGroup.userData.eraModels;
      const targetModel = models[initialStage] || models.medieval;
      if (targetModel && !targetModel.userData?._merged) {
        mergeStaticSubtree(
          targetModel,
          entry.templateGroup.userData._protectedSet,
        );
        finalizeStaticFlags(
          targetModel,
          entry.templateGroup.userData._dynamicNodes,
        );
      }
    }

    return {
      group: cloneTemplateGroup(entry.templateGroup),
      topHeight: entry.topHeight,
    };
  }
}

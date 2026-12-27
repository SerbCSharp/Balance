import * as THREE from "three";
import { ERA1_TEXTURE_GENERATORS } from "./textures/era1Textures.js";
import { ERA2_TEXTURE_GENERATORS } from "./textures/era2Textures.js";

const TEXTURE_CACHE = new Map();
const MATERIAL_CACHE = new Map();

const GENERATORS = {
  ...ERA1_TEXTURE_GENERATORS,
  ...ERA2_TEXTURE_GENERATORS,
};

export function getTexturedMaterial(
  surfaceType,
  tintColor = 0xffffff,
  { roughness = 0.92, bumpScale = 0.018 } = {},
) {
  const key = `${surfaceType}_${tintColor}_${roughness}_${bumpScale}`;
  let mat = MATERIAL_CACHE.get(key);
  if (mat) return mat;

  let texPair = TEXTURE_CACHE.get(surfaceType);
  if (!texPair) {
    const generator = GENERATORS[surfaceType];
    if (generator) {
      texPair = generator();
      TEXTURE_CACHE.set(surfaceType, texPair);
    }
  }

  mat = new THREE.MeshStandardMaterial({
    color: tintColor,
    map: texPair?.map || null,
    bumpMap: texPair?.bumpMap || null,
    bumpScale: texPair?.bumpMap ? bumpScale : 0,
    roughness,
  });
  mat.userData.shared = true;
  mat.userData.hasTexture = Boolean(texPair?.map);
  MATERIAL_CACHE.set(key, mat);
  return mat;
}

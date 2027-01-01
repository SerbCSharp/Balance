import * as THREE from "three";
import { ERA1_TEXTURE_GENERATORS } from "./textures/era1Textures.js";
import { ERA2_TEXTURE_GENERATORS } from "./textures/era2Textures.js";
import { ERA3_TEXTURE_GENERATORS } from "./textures/era3Textures.js";

const TEXTURE_CACHE = new Map();
const MATERIAL_CACHE = new Map();

const GENERATORS = {
  ...ERA1_TEXTURE_GENERATORS,
  ...ERA2_TEXTURE_GENERATORS,
  ...ERA3_TEXTURE_GENERATORS,
};

/** Единые цвета материалов по эпохам (меняются в одном месте для всех зданий эпохи) */
const SURFACE_COLORS = {
  // Эпоха I: Средневековье (натуральные неокрашенные материалы)
  wood: 0x9c8770,
  stone: 0xa8a296,
  cobblestone: 0x9c968b,
  thatch: 0xa69470,
  plaster: 0xd4c7b0,

  // Эпоха II: Ренессанс (известковая штукатурка, светлый камень)
  wood_era2: 0xb08458,
  stone_era2: 0xc8c2b8,
  plaster_era2: 0xf4ebd9,

  // Эпоха III: Индустриальная революция (жжёный кирпич, клёпаное железо, фальцевая кровля)
  red_brick: 0xa62626,
  riveted_iron: 0x5c6b7e,
  slate_roof: 0x7b8899,
};

const TEXTURE_BASE_KEY = {
  stone: "cobblestone",
  wood_era2: "wood",
  stone_era2: "cobblestone",
  plaster_era2: "plaster",
};

export function getTexturedMaterial(
  surfaceType,
  tintColor = 0xffffff,
  { roughness = 0.92, bumpScale = 0.018 } = {},
) {
  const effectiveColor = SURFACE_COLORS[surfaceType] ?? tintColor;
  const baseTexKey = TEXTURE_BASE_KEY[surfaceType] || surfaceType;
  const key = `${baseTexKey}_${effectiveColor}_${roughness}_${bumpScale}`;
  let mat = MATERIAL_CACHE.get(key);
  if (mat) return mat;

  let texPair = TEXTURE_CACHE.get(baseTexKey);
  if (!texPair) {
    const generator = GENERATORS[baseTexKey];
    if (generator) {
      texPair = generator();
      TEXTURE_CACHE.set(baseTexKey, texPair);
    }
  }

  const isMetal =
    surfaceType === "riveted_iron" || surfaceType === "slate_roof";
  mat = new THREE.MeshStandardMaterial({
    color: effectiveColor,
    map: texPair?.map || null,
    bumpMap: texPair?.bumpMap || null,
    bumpScale: texPair?.bumpMap ? bumpScale : 0,
    roughness: isMetal ? 0.72 : roughness,
    metalness: isMetal ? 0.18 : 0,
  });
  mat.userData.shared = true;
  mat.userData.hasTexture = Boolean(texPair?.map);
  MATERIAL_CACHE.set(key, mat);
  return mat;
}

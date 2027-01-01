import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  stonePlinth,
  pedimentWindow,
  balustrade,
} from "../meshPrimitives.js";
import {
  buildTimberRoof,
  buildThatchedRoof,
  buildStoneFoundation,
  buildTimberFrameBox,
  buildPeasantDoor,
  buildPeasantWindow,
  buildWorkBench,
  buildLeanToShed,
  buildEra1Chimney,
  buildLogWalls,
  buildStoneWell,
  buildHaystack,
  buildWattleFence,
  buildGrainSack,
  buildBarrel,
  buildLogPile,
  buildStreetLantern,
  buildTimberCanopy,
  buildClayFirebox,
} from "../prefabs/era1Prefabs.js";
import {
  buildCornerQuoins,
  buildCoppiRoof,
  buildArcadeLoggia,
  buildArchedPortal,
  buildRenaissanceDoor,
  buildShutteredWindow,
  buildSteppedGable,
  buildGuildSign,
  buildTimberLouvreWindow,
  buildDormerWindow,
  buildEra2Chimney,
  buildArchedFirebox,
} from "../prefabs/era2Prefabs.js";
import {
  buildIndustrialWindow,
  buildIndustrialHall,
  buildClerestoryRoof,
  buildIndustrialChimney,
  buildSteamBoiler,
  buildNarrowGaugeTrack,
  buildCoalBunker,
} from "../prefabs/era3Prefabs.js";

const PREFAB_REGISTRY = {
  // Эпоха I
  timberRoof: buildTimberRoof,
  thatchedRoof: buildThatchedRoof,
  stoneFoundation: buildStoneFoundation,
  timberFrameBox: buildTimberFrameBox,
  peasantDoor: buildPeasantDoor,
  peasantWindow: buildPeasantWindow,
  workBench: buildWorkBench,
  leanToShed: buildLeanToShed,
  era1Chimney: buildEra1Chimney,
  logWalls: buildLogWalls,
  stoneWell: buildStoneWell,
  haystack: buildHaystack,
  wattleFence: buildWattleFence,
  grainSack: buildGrainSack,
  barrel: buildBarrel,
  logPile: buildLogPile,
  streetLantern: buildStreetLantern,
  timberCanopy: buildTimberCanopy,
  clayFirebox: buildClayFirebox,

  // Эпоха II
  cornerQuoins: buildCornerQuoins,
  coppiRoof: buildCoppiRoof,
  arcadeLoggia: buildArcadeLoggia,
  archedPortal: buildArchedPortal,
  renaissanceDoor: buildRenaissanceDoor,
  shutteredWindow: buildShutteredWindow,
  steppedGable: buildSteppedGable,
  guildSign: buildGuildSign,
  timberLouvreWindow: buildTimberLouvreWindow,
  dormerWindow: buildDormerWindow,
  era2Chimney: buildEra2Chimney,
  archedFirebox: buildArchedFirebox,
  pedimentWindow: ({ w, h, x = 0, y = 0, z = 0, ...opts } = {}) =>
    pedimentWindow(w, h, x, y, z, opts),
  balustrade: ({
    length,
    x = 0,
    y = 0,
    z = 0,
    rotY = 0,
    color = 0xcbd5e1,
    topColor = 0xf8fafc,
  } = {}) => balustrade(length, x, y, z, rotY, color, topColor),

  // Эпоха III
  industrialWindow: buildIndustrialWindow,
  industrialHall: buildIndustrialHall,
  clerestoryRoof: buildClerestoryRoof,
  industrialChimney: buildIndustrialChimney,
  steamBoiler: buildSteamBoiler,
  narrowGaugeTrack: buildNarrowGaugeTrack,
  coalBunker: buildCoalBunker,
};

function applyTransform(obj, { pos, rot } = {}) {
  if (pos) obj.position.set(pos[0], pos[1], pos[2]);
  if (rot) obj.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
  return obj;
}

export function buildBlueprintNode(spec) {
  if (!spec) return null;

  if (spec.prefab) {
    const fn = PREFAB_REGISTRY[spec.prefab];
    if (!fn) return null;
    return applyTransform(fn(spec.props || {}), spec);
  }

  if (spec.box) {
    const [w, h, d] = spec.box;
    const [x = 0, y = 0, z = 0] = spec.pos || Array.of();
    const mesh = box(
      w,
      h,
      d,
      spec.color ?? 0xffffff,
      x,
      y,
      z,
      spec.emissive || 0,
      spec.surface || null,
    );
    if (spec.rot) {
      mesh.rotation.set(spec.rot[0] || 0, spec.rot[1] || 0, spec.rot[2] || 0);
    }
    return mesh;
  }

  if (spec.cyl) {
    const [rTop, rBot, h, seg = 10] = spec.cyl;
    const [x = 0, y = 0, z = 0] = spec.pos || Array.of();
    const mesh = cyl(rTop, rBot, h, seg, spec.color ?? 0xffffff, x, y, z);
    if (spec.rot) {
      mesh.rotation.set(spec.rot[0] || 0, spec.rot[1] || 0, spec.rot[2] || 0);
    }
    return mesh;
  }

  if (spec.cone) {
    const [r, h, seg = 10] = spec.cone;
    const [x = 0, y = 0, z = 0] = spec.pos || Array.of();
    const mesh = cone(r, h, seg, spec.color ?? 0xffffff, x, y, z);
    if (spec.rot) {
      mesh.rotation.set(spec.rot[0] || 0, spec.rot[1] || 0, spec.rot[2] || 0);
    }
    return mesh;
  }

  if (spec.roof) {
    const [w, h, d] = spec.roof;
    const [x = 0, y = 0, z = 0] = spec.pos || Array.of();
    const mesh = pitchedRoof(
      w,
      h,
      d,
      spec.color ?? 0xffffff,
      x,
      y,
      z,
      spec.surface || null,
    );
    if (spec.rot) {
      mesh.rotation.set(spec.rot[0] || 0, spec.rot[1] || 0, spec.rot[2] || 0);
    }
    return mesh;
  }

  if (spec.plinth) {
    const [w, h, d] = spec.plinth;
    const [x = 0, y = 0, z = 0] = spec.pos || Array.of();
    return stonePlinth(
      w,
      h,
      d,
      spec.color ?? 0xb8b2a6,
      spec.capColor ?? 0x78736a,
      x,
      y,
      z,
      spec.capH ?? 0.014,
      spec.overhang ?? 0.01,
    );
  }

  return null;
}

export function buildBlueprintGroup(items, targetGroup = new THREE.Group()) {
  for (const item of items) {
    const node = buildBlueprintNode(item);
    if (node) targetGroup.add(node);
  }
  return targetGroup;
}

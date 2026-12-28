import * as THREE from "three";
import { getTexturedMaterial } from "./proceduralTextures.js";

function applyRoadPartUV(geo, w, d, ox, oz, tileScale = 2.0) {
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const norm = geo.attributes.normal;
  if (!pos || !uv || !norm) return;

  for (let i = 0; i < uv.count; i++) {
    const nx = norm.getX(i);
    const ny = norm.getY(i);
    const px = pos.getX(i) + ox;
    const py = pos.getY(i);
    const pz = pos.getZ(i) + oz;

    if (Math.abs(ny) > 0.5) {
      uv.setXY(i, (px + 0.5) * tileScale, (pz + 0.5) * tileScale);
    } else if (Math.abs(nx) > 0.5) {
      uv.setXY(i, (pz + 0.5) * tileScale, py * tileScale);
    } else {
      uv.setXY(i, (px + 0.5) * tileScale, py * tileScale);
    }
  }
  uv.needsUpdate = true;
}

function applyCurbPartUV(geo, w, d, ox, oz, tileScale = 2.0) {
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  if (!pos || !uv) return;

  const alongZ = d > w;
  for (let i = 0; i < uv.count; i++) {
    const px = pos.getX(i) + ox;
    const py = pos.getY(i);
    const pz = pos.getZ(i) + oz;

    const along = alongZ ? pz + 0.5 : px + 0.5;
    uv.setXY(i, along * tileScale, py * tileScale);
  }
  uv.needsUpdate = true;
}

export class RoadMeshBuilder {
  constructor() {
    this.geoCache = new Map();

    this.dirtMat = getTexturedMaterial("soil", 0xb8a992, {
      roughness: 0.94,
      bumpScale: 0.014,
    });
    this.stoneMat = getTexturedMaterial("cobblestone", 0xd8dee6, {
      roughness: 0.88,
      bumpScale: 0.036,
    });
    this.stoneCurbMat = getTexturedMaterial("curb", 0xa8aeb8, {
      roughness: 0.94,
      bumpScale: 0.008,
    });
    this.asphaltMat = getTexturedMaterial("asphalt", 0x3b495e, {
      roughness: 0.82,
      bumpScale: 0.012,
    });
    this.asphaltCurbMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.85,
    });
    this.stripeMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.6,
    });
  }

  dispose() {
    for (const geo of this.geoCache.values()) {
      geo.dispose();
    }
    this.geoCache.clear();
    this.asphaltCurbMat.dispose();
    this.stripeMat.dispose();
  }

  #getPartGeo(w, h, d, ox, oz, isCurb = false) {
    const key =
      (isCurb ? "c_" : "r_") + w + "_" + h + "_" + d + "_" + ox + "_" + oz;
    let geo = this.geoCache.get(key);
    if (!geo) {
      geo = new THREE.BoxGeometry(w, h, d);
      if (isCurb) {
        applyCurbPartUV(geo, w, d, ox, oz, 2.0);
      } else {
        applyRoadPartUV(geo, w, d, ox, oz, 2.0);
      }
      geo.userData.shared = true;
      this.geoCache.set(key, geo);
    }
    return geo;
  }

  createSegment(roadType, { hasN, hasS, hasW, hasE }) {
    const group = new THREE.Group();
    const isAsphalt = roadType === "asphalt_road";
    const isCurbed = roadType === "cobblestone_road" || isAsphalt;
    const mainMat = isAsphalt
      ? this.asphaltMat
      : isCurbed
        ? this.stoneMat
        : this.dirtMat;
    const curbMat = isAsphalt ? this.asphaltCurbMat : this.stoneCurbMat;
    const width = 0.56;
    const height = 0.035;

    const addPart = (
      w,
      d,
      ox,
      oz,
      mat = mainMat,
      h = height,
      oy = 0,
      isCurb = false,
    ) => {
      const mesh = new THREE.Mesh(
        this.#getPartGeo(w, h, d, ox, oz, isCurb),
        mat,
      );
      mesh.position.set(ox, oy, oz);
      mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      group.add(mesh);
    };

    addPart(width, width, 0, 0);

    const armLen = (1 - width) / 2;
    const armOffset = width / 2 + armLen / 2;

    if (hasN) addPart(width, armLen, 0, -armOffset);
    if (hasS) addPart(width, armLen, 0, armOffset);
    if (hasW) addPart(armLen, width, -armOffset, 0);
    if (hasE) addPart(armLen, width, armOffset, 0);

    if (isCurbed) {
      const curbW = 0.055;
      const curbH = height + 0.014;
      const edge = width / 2 + curbW / 2;
      const innerSpan = width;
      const sideLen = armLen - curbW;
      const sideOffset = width / 2 + curbW + sideLen / 2;

      for (const sx of [-edge, edge]) {
        for (const sz of [-edge, edge]) {
          addPart(
            curbW + 0.002,
            curbW + 0.002,
            sx,
            sz,
            curbMat,
            curbH + 0.002,
            0.001,
            true,
          );
        }
      }

      if (!hasN) addPart(innerSpan, curbW, 0, -edge, curbMat, curbH, 0, true);
      if (!hasS) addPart(innerSpan, curbW, 0, edge, curbMat, curbH, 0, true);
      if (!hasW) addPart(curbW, innerSpan, -edge, 0, curbMat, curbH, 0, true);
      if (!hasE) addPart(curbW, innerSpan, edge, 0, curbMat, curbH, 0, true);

      if (hasN) {
        addPart(curbW, sideLen, -edge, -sideOffset, curbMat, curbH, 0, true);
        addPart(curbW, sideLen, edge, -sideOffset, curbMat, curbH, 0, true);
      }
      if (hasS) {
        addPart(curbW, sideLen, -edge, sideOffset, curbMat, curbH, 0, true);
        addPart(curbW, sideLen, edge, sideOffset, curbMat, curbH, 0, true);
      }
      if (hasW) {
        addPart(sideLen, curbW, -sideOffset, -edge, curbMat, curbH, 0, true);
        addPart(sideLen, curbW, -sideOffset, edge, curbMat, curbH, 0, true);
      }
      if (hasE) {
        addPart(sideLen, curbW, sideOffset, -edge, curbMat, curbH, 0, true);
        addPart(sideLen, curbW, sideOffset, edge, curbMat, curbH, 0, true);
      }
    }

    if (isAsphalt) {
      const stripeY = height / 2 + 0.005;
      if ((hasN || hasS) && !hasW && !hasE) {
        addPart(0.032, 0.34, 0, 0, this.stripeMat, 0.005, stripeY);
      } else if ((hasW || hasE) && !hasN && !hasS) {
        addPart(0.34, 0.032, 0, 0, this.stripeMat, 0.005, stripeY);
      }
    }

    return group;
  }
}

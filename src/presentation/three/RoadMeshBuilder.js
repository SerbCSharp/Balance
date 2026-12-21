import * as THREE from "three";

export class RoadMeshBuilder {
  constructor() {
    this.geoCache = new Map();

    this.dirtMat = new THREE.MeshStandardMaterial({
      color: 0xb8a992,
      roughness: 0.9,
    });
    this.stoneMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.7,
    });
    this.stoneCurbMat = new THREE.MeshStandardMaterial({
      color: 0x788292,
      roughness: 0.85,
    });
    this.asphaltMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.75,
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
    this.dirtMat.dispose();
    this.stoneMat.dispose();
    this.stoneCurbMat.dispose();
    this.asphaltMat.dispose();
    this.asphaltCurbMat.dispose();
    this.stripeMat.dispose();
  }

  #getBoxGeo(w, h, d) {
    const key = `${w}_${h}_${d}`;
    let geo = this.geoCache.get(key);
    if (!geo) {
      geo = new THREE.BoxGeometry(w, h, d);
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

    const addPart = (w, d, ox, oz, mat = mainMat, h = height, oy = 0) => {
      const mesh = new THREE.Mesh(this.#getBoxGeo(w, h, d), mat);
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
          );
        }
      }

      if (!hasN) addPart(innerSpan, curbW, 0, -edge, curbMat, curbH);
      if (!hasS) addPart(innerSpan, curbW, 0, edge, curbMat, curbH);
      if (!hasW) addPart(curbW, innerSpan, -edge, 0, curbMat, curbH);
      if (!hasE) addPart(curbW, innerSpan, edge, 0, curbMat, curbH);

      if (hasN) {
        addPart(curbW, sideLen, -edge, -sideOffset, curbMat, curbH);
        addPart(curbW, sideLen, edge, -sideOffset, curbMat, curbH);
      }
      if (hasS) {
        addPart(curbW, sideLen, -edge, sideOffset, curbMat, curbH);
        addPart(curbW, sideLen, edge, sideOffset, curbMat, curbH);
      }
      if (hasW) {
        addPart(sideLen, curbW, -sideOffset, -edge, curbMat, curbH);
        addPart(sideLen, curbW, -sideOffset, edge, curbMat, curbH);
      }
      if (hasE) {
        addPart(sideLen, curbW, sideOffset, -edge, curbMat, curbH);
        addPart(sideLen, curbW, sideOffset, edge, curbMat, curbH);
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

import * as THREE from "three";

export class RoadMeshBuilder {
  constructor() {
    this.dirtMat = new THREE.MeshStandardMaterial({
      color: 0xb8a992, // Теплая песчано-гравийная тропинка
      roughness: 0.9,
    });
    this.stoneMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1, // Светлый тесаный камень (мощеный тракт)
      roughness: 0.7,
    });
    this.stoneCurbMat = new THREE.MeshStandardMaterial({
      color: 0x788292, // Каменный бордюр
      roughness: 0.85,
    });
    this.asphaltMat = new THREE.MeshStandardMaterial({
      color: 0x334155, // Темный асфальт
      roughness: 0.75,
    });
    this.asphaltCurbMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8, // Бетонный поребрик
      roughness: 0.85,
    });
    this.stripeMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc, // Дорожная разметка
      roughness: 0.6,
    });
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
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(ox, oy, oz);
      mesh.receiveShadow = true;
      group.add(mesh);
    };

    // 1. Полотно дороги
    addPart(width, width, 0, 0);

    const armLen = (1 - width) / 2; // 0.22
    const armOffset = width / 2 + armLen / 2; // 0.39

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
          addPart(curbW, curbW, sx, sz, curbMat, curbH);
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

    // 5. Белая осевая разметка на асфальтовом шоссе
    if (isAsphalt) {
      const stripeY = height / 2 + 0.003;
      if ((hasN || hasS) && !hasW && !hasE) {
        addPart(0.032, 0.34, 0, 0, this.stripeMat, 0.005, stripeY);
      } else if ((hasW || hasE) && !hasN && !hasS) {
        addPart(0.34, 0.032, 0, 0, this.stripeMat, 0.005, stripeY);
      }
    }

    return group;
  }
}

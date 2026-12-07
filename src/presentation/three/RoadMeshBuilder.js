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
  }

  createSegment(roadType, { hasN, hasS, hasW, hasE }) {
    const group = new THREE.Group();
    const isStone = roadType === "cobblestone_road";
    const mainMat = isStone ? this.stoneMat : this.dirtMat;
    const width = 0.56;
    const height = 0.035;

    const addPart = (w, d, ox, oz, mat = mainMat, h = height) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(ox, 0, oz);
      mesh.receiveShadow = true;
      group.add(mesh);
    };

    addPart(width, width, 0, 0);

    const armLen = (1 - width) / 2 + 0.01;
    const armOffset = width / 2 + armLen / 2 - 0.005;

    if (hasN) addPart(width, armLen, 0, -armOffset);
    if (hasS) addPart(width, armLen, 0, armOffset);
    if (hasW) addPart(armLen, width, -armOffset, 0);
    if (hasE) addPart(armLen, width, armOffset, 0);

    if (isStone) {
      const curbW = 0.06;
      const curbH = height + 0.015;
      const edge = width / 2;
      if (!hasN) addPart(width, curbW, 0, -edge, this.stoneCurbMat, curbH);
      if (!hasS) addPart(width, curbW, 0, edge, this.stoneCurbMat, curbH);
      if (!hasW) addPart(curbW, width, -edge, 0, this.stoneCurbMat, curbH);
      if (!hasE) addPart(curbW, width, edge, 0, this.stoneCurbMat, curbH);
    }

    return group;
  }
}

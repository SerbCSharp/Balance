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

    // 1. Полотно дороги (от -0.28 до +0.28 по ширине)
    addPart(width, width, 0, 0);

    const armLen = (1 - width) / 2; // 0.22
    const armOffset = width / 2 + armLen / 2; // 0.39

    if (hasN) addPart(width, armLen, 0, -armOffset);
    if (hasS) addPart(width, armLen, 0, armOffset);
    if (hasW) addPart(armLen, width, -armOffset, 0);
    if (hasE) addPart(armLen, width, armOffset, 0);

    if (isStone) {
      const curbW = 0.055;
      const curbH = height + 0.014;
      // Бордюр примыкает к краю полотна (0.28) снаружи: от 0.28 до 0.335 — боковые грани не совпадают
      const edge = width / 2 + curbW / 2;
      const innerSpan = width; // 0.56 (ровно между угловыми тумбами)
      const sideLen = armLen - curbW; // 0.165 (от внешней грани угловой тумбы 0.335 до края тайла 0.50)
      const sideOffset = width / 2 + curbW + sideLen / 2;

      // 2. Четыре внешние угловые бордюрные тумбы
      for (const sx of [-edge, edge]) {
        for (const sz of [-edge, edge]) {
          addPart(curbW, curbW, sx, sz, this.stoneCurbMat, curbH);
        }
      }

      // 3. Прямые пролёты между угловыми тумбами (где нет примыкающей дороги)
      if (!hasN) addPart(innerSpan, curbW, 0, -edge, this.stoneCurbMat, curbH);
      if (!hasS) addPart(innerSpan, curbW, 0, edge, this.stoneCurbMat, curbH);
      if (!hasW) addPart(curbW, innerSpan, -edge, 0, this.stoneCurbMat, curbH);
      if (!hasE) addPart(curbW, innerSpan, edge, 0, this.stoneCurbMat, curbH);

      // 4. Продольные бордюры вдоль каждого выходящего рукава
      if (hasN) {
        addPart(curbW, sideLen, -edge, -sideOffset, this.stoneCurbMat, curbH);
        addPart(curbW, sideLen, edge, -sideOffset, this.stoneCurbMat, curbH);
      }
      if (hasS) {
        addPart(curbW, sideLen, -edge, sideOffset, this.stoneCurbMat, curbH);
        addPart(curbW, sideLen, edge, sideOffset, this.stoneCurbMat, curbH);
      }
      if (hasW) {
        addPart(sideLen, curbW, -sideOffset, -edge, this.stoneCurbMat, curbH);
        addPart(sideLen, curbW, -sideOffset, edge, this.stoneCurbMat, curbH);
      }
      if (hasE) {
        addPart(sideLen, curbW, sideOffset, -edge, this.stoneCurbMat, curbH);
        addPart(sideLen, curbW, sideOffset, edge, this.stoneCurbMat, curbH);
      }
    }

    return group;
  }
}

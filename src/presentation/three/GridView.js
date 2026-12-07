import * as THREE from "three";

export class GridView {
  constructor(scene, worldGrid) {
    this.scene = scene;
    this.grid = worldGrid;
    this.roadMeshes = new Map();

    const rayGeo = new THREE.PlaneGeometry(worldGrid.width, worldGrid.height);
    rayGeo.rotateX(-Math.PI / 2);
    const rayMat = new THREE.MeshBasicMaterial({ visible: false });
    this.groundPlane = new THREE.Mesh(rayGeo, rayMat);
    this.groundPlane.position.set(
      worldGrid.width / 2,
      0.25,
      worldGrid.height / 2,
    );
    this.scene.add(this.groundPlane);

    this.#buildIslandTerrain();
    this.#buildOcean();
    this.#buildHoverCursor();
    this.#buildRadiusOverlay();

    this.dirtMat = new THREE.MeshStandardMaterial({
      color: 0x9c9283,
      roughness: 0.92,
    });
    this.stoneMat = new THREE.MeshStandardMaterial({
      color: 0xb8c0cc,
      roughness: 0.72,
    });
    this.stoneCurbMat = new THREE.MeshStandardMaterial({
      color: 0x788292,
      roughness: 0.85,
    });
  }

  #buildIslandTerrain() {
    const innerWidth = this.grid.width - 2;
    const innerHeight = this.grid.height - 2;

    const grassGeo = new THREE.BoxGeometry(innerWidth, 0.4, innerHeight);
    const grassMat = new THREE.MeshStandardMaterial({
      color: 0x7cb342,
      roughness: 0.85,
    });
    const grassMesh = new THREE.Mesh(grassGeo, grassMat);
    grassMesh.position.set(this.grid.width / 2, 0.05, this.grid.height / 2);
    grassMesh.receiveShadow = true;
    grassMesh.castShadow = true;

    const beachGeo = new THREE.BoxGeometry(
      this.grid.width,
      0.36,
      this.grid.height,
    );
    const beachMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      roughness: 0.9,
    });
    const beachMesh = new THREE.Mesh(beachGeo, beachMat);
    beachMesh.position.set(this.grid.width / 2, 0.04, this.grid.height / 2);
    beachMesh.receiveShadow = true;
    beachMesh.castShadow = true;

    const rockGeo = new THREE.BoxGeometry(
      this.grid.width + 0.4,
      1.6,
      this.grid.height + 0.4,
    );
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.95,
    });
    const rockMesh = new THREE.Mesh(rockGeo, rockMat);
    rockMesh.position.set(this.grid.width / 2, -0.75, this.grid.height / 2);

    const gridHelper = new THREE.GridHelper(
      innerWidth,
      innerWidth,
      0x689f38,
      0x689f38,
    );
    gridHelper.position.set(this.grid.width / 2, 0.252, this.grid.height / 2);

    this.scene.add(rockMesh, beachMesh, grassMesh, gridHelper);
  }

  #buildOcean() {
    const waterGeo = new THREE.PlaneGeometry(400, 400);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      roughness: 0.25,
      metalness: 0.1,
      transparent: true,
      opacity: 0.88,
    });
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.position.set(this.grid.width / 2, 0.0, this.grid.height / 2);
    waterMesh.receiveShadow = true;
    this.scene.add(waterMesh);
  }

  #buildHoverCursor() {
    const hoverGeo = new THREE.PlaneGeometry(0.96, 0.96);
    hoverGeo.rotateX(-Math.PI / 2);
    this.hoverMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.55,
    });
    this.hoverMesh = new THREE.Mesh(hoverGeo, this.hoverMat);
    this.hoverMesh.position.y = 0.26;
    this.hoverMesh.visible = false;
    this.scene.add(this.hoverMesh);
  }

  #buildRadiusOverlay() {
    const maxTiles = this.grid.width * this.grid.height;
    const tileGeo = new THREE.PlaneGeometry(0.92, 0.92);
    tileGeo.rotateX(-Math.PI / 2);
    this.radiusOverlayMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });

    this.radiusOverlay = new THREE.InstancedMesh(
      tileGeo,
      this.radiusOverlayMat,
      maxTiles,
    );
    this.radiusOverlay.count = 0;
    this.radiusOverlay.visible = false;
    this.scene.add(this.radiusOverlay);
    this._lastOverlayKey = "";
  }

  updateHover(x, y) {
    if (x === null || y === null || !this.grid.isInside(x, y)) {
      this.hoverMesh.visible = false;
      return;
    }

    const tile = this.grid.getTile(x, y);
    const topY = tile.isBeach ? 0.23 : 0.26;
    this.hoverMesh.visible = true;
    this.hoverMesh.position.set(x + 0.5, topY, y + 0.5);

    if (tile.isLand && !tile.buildingId && !tile.roadType) {
      this.hoverMat.color.setHex(0xfef08a);
    } else {
      this.hoverMat.color.setHex(0xef4444);
    }
  }

  /** Подсвечивает круговой радиус влияния вокруг (centerX, centerY) */
  updateServiceRadius(centerX, centerY, radius, colorHex = 0x38bdf8) {
    if (
      centerX === null ||
      centerY === null ||
      !radius ||
      !this.grid.isInside(centerX, centerY)
    ) {
      this.radiusOverlay.visible = false;
      this._lastOverlayKey = "";
      return;
    }

    this.radiusOverlayMat.color.setHex(colorHex);

    const key = `${centerX},${centerY},${radius}`;
    if (this._lastOverlayKey === key) {
      this.radiusOverlay.visible = true;
      return;
    }
    this._lastOverlayKey = key;

    const dummy = new THREE.Object3D();
    const radiusSq = radius * radius;
    let idx = 0;

    for (let y = 0; y < this.grid.height; y++) {
      for (let x = 0; x < this.grid.width; x++) {
        const dx = x - centerX;
        const dy = y - centerY;
        if (dx * dx + dy * dy <= radiusSq) {
          const tile = this.grid.getTile(x, y);
          const topY = tile.isBeach ? 0.228 : 0.258;
          dummy.position.set(x + 0.5, topY, y + 0.5);
          dummy.updateMatrix();
          this.radiusOverlay.setMatrixAt(idx++, dummy.matrix);
        }
      }
    }

    this.radiusOverlay.count = idx;
    this.radiusOverlay.instanceMatrix.needsUpdate = true;
    this.radiusOverlay.visible = true;
  }

  syncRoads() {
    const activeKeys = new Set();

    for (let y = 0; y < this.grid.height; y++) {
      for (let x = 0; x < this.grid.width; x++) {
        const tile = this.grid.tiles[y][x];
        if (!tile.roadType) continue;

        const key = `${x},${y}`;
        activeKeys.add(key);

        const n = Boolean(this.grid.getTile(x, y - 1)?.roadType);
        const s = Boolean(this.grid.getTile(x, y + 1)?.roadType);
        const w = Boolean(this.grid.getTile(x - 1, y)?.roadType);
        const e = Boolean(this.grid.getTile(x + 1, y)?.roadType);
        const mask = `${tile.roadType}:${n ? 1 : 0}${s ? 1 : 0}${w ? 1 : 0}${e ? 1 : 0}`;

        const existing = this.roadMeshes.get(key);
        if (!existing || existing.userData.mask !== mask) {
          if (existing) {
            this.scene.remove(existing);
            existing.traverse((c) => {
              if (c.geometry) c.geometry.dispose();
            });
          }

          const roadGroup = this.#createConnectedRoadMesh(tile, n, s, w, e);
          roadGroup.userData.mask = mask;
          this.scene.add(roadGroup);
          this.roadMeshes.set(key, roadGroup);
        }
      }
    }

    for (const [key, group] of this.roadMeshes.entries()) {
      if (!activeKeys.has(key)) {
        this.scene.remove(group);
        group.traverse((c) => {
          if (c.geometry) c.geometry.dispose();
        });
        this.roadMeshes.delete(key);
      }
    }
  }

  #createConnectedRoadMesh(tile, hasN, hasS, hasW, hasE) {
    const group = new THREE.Group();
    const roadY = tile.isBeach ? 0.235 : 0.265;
    group.position.set(tile.x + 0.5, roadY, tile.y + 0.5);

    const isStone = tile.roadType === "cobblestone_road";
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

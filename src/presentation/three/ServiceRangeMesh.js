import * as THREE from "three";

export class ServiceRangeMesh {
  constructor(coordMapper) {
    this.coordMapper = coordMapper;
    const { cellSize } = coordMapper;

    this.group = new THREE.Group();
    this.group.visible = false;
    this.lastKey = "";

    this.tileGeo = new THREE.PlaneGeometry(cellSize * 0.94, cellSize * 0.94);
    this.tileGeo.rotateX(-Math.PI / 2);

    this.tileMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });

    this.ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    this.ringMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.992, 1.008, 64).rotateX(-Math.PI / 2),
      this.ringMat,
    );
    this.ringMesh.position.y = 0.025;
    this.group.add(this.ringMesh);

    this.tilePool = [];
  }

  _getTile(index) {
    if (index >= this.tilePool.length) {
      const tile = new THREE.Mesh(this.tileGeo, this.tileMat);
      tile.position.y = 0.015;
      this.group.add(tile);
      this.tilePool.push(tile);
    }
    return this.tilePool[index];
  }

  sync(serviceRange) {
    if (!serviceRange) {
      this.group.visible = false;
      this.lastKey = "";
      return;
    }

    this.group.visible = true;
    const color = serviceRange.color || 0x38bdf8;
    const key = `${serviceRange.cellX},${serviceRange.cellY},${serviceRange.radiusCells},${color}`;
    if (key === this.lastKey) return;
    this.lastKey = key;

    this.tileMat.color.setHex(color);
    this.ringMat.color.setHex(color);

    const r = serviceRange.radiusWorld;
    this.ringMesh.scale.set(r, 1, r);
    this.ringMesh.position.set(
      serviceRange.worldPos.x,
      0.025,
      serviceRange.worldPos.z,
    );

    const { width, height } = this.coordMapper;
    const rad = serviceRange.radiusCells;
    const cx = serviceRange.cellX;
    const cy = serviceRange.cellY;
    let usedCount = 0;

    for (let dx = -rad; dx <= rad; dx++) {
      for (let dy = -rad; dy <= rad; dy++) {
        if (Math.hypot(dx, dy) > rad) continue;
        const gx = cx + dx;
        const gy = cy + dy;
        if (gx < 0 || gx >= width || gy < 0 || gy >= height) {
          continue;
        }

        const worldPos = this.coordMapper.toWorld(gx, gy);
        const tile = this._getTile(usedCount++);
        tile.position.x = worldPos.x;
        tile.position.z = worldPos.z;
        tile.visible = true;
      }
    }

    for (let i = usedCount; i < this.tilePool.length; i++) {
      this.tilePool[i].visible = false;
    }
  }
}

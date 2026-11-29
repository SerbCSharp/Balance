import * as THREE from "three";

export class ServiceRangeMesh {
  constructor(gridWidth = 30, gridHeight = 30, cellSize = 2) {
    this.gridWidth = gridWidth;
    this.gridHeight = gridHeight;
    this.cellSize = cellSize;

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
      new THREE.RingGeometry(1, 1.04, 48).rotateX(-Math.PI / 2),
      this.ringMat,
    );
    this.ringMesh.position.y = 0.025;
    this.group.add(this.ringMesh);

    this.tilesGroup = new THREE.Group();
    this.group.add(this.tilesGroup);
  }

  sync(serviceRange) {
    if (!serviceRange) {
      this.group.visible = false;
      this.lastKey = "";
      return;
    }

    this.group.visible = true;
    const key = `${serviceRange.cellX},${serviceRange.cellY},${serviceRange.radiusCells}`;
    if (key === this.lastKey) return;
    this.lastKey = key;

    // Обновляем внешнее кольцо радиуса
    this.ringMesh.geometry.dispose();
    const r = serviceRange.radiusWorld;
    this.ringMesh.geometry = new THREE.RingGeometry(
      r - 0.08,
      r + 0.08,
      64,
    ).rotateX(-Math.PI / 2);
    this.ringMesh.position.set(
      serviceRange.worldPos.x,
      0.025,
      serviceRange.worldPos.z,
    );

    // Перестраиваем подсветку всех клеток, попадающих в радиус
    this.tilesGroup.clear();
    const rad = serviceRange.radiusCells;
    const cx = serviceRange.cellX;
    const cy = serviceRange.cellY;

    for (let dx = -rad; dx <= rad; dx++) {
      for (let dy = -rad; dy <= rad; dy++) {
        if (Math.hypot(dx, dy) > rad) continue;
        const gx = cx + dx;
        const gy = cy + dy;
        if (gx < 0 || gx >= this.gridWidth || gy < 0 || gy >= this.gridHeight) {
          continue;
        }

        const wx = (gx - (this.gridWidth - 1) / 2) * this.cellSize;
        const wz = (gy - (this.gridHeight - 1) / 2) * this.cellSize;

        const tile = new THREE.Mesh(this.tileGeo, this.tileMat);
        tile.position.set(wx, 0.015, wz);
        this.tilesGroup.add(tile);
      }
    }
  }
}

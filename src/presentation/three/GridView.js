import * as THREE from "three";

export class GridView {
  constructor(scene, worldGrid) {
    this.scene = scene;
    this.grid = worldGrid;
    this.roadMeshes = new Map();

    // Плоскость земли (32x32)
    const groundGeo = new THREE.PlaneGeometry(
      worldGrid.width,
      worldGrid.height,
    );
    groundGeo.rotateX(-Math.PI / 2);
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x3f6212 });
    this.groundPlane = new THREE.Mesh(groundGeo, groundMat);
    this.groundPlane.position.set(worldGrid.width / 2, 0, worldGrid.height / 2);
    this.groundPlane.receiveShadow = true;
    this.scene.add(this.groundPlane);

    // Сетка тайлов
    const gridHelper = new THREE.GridHelper(
      worldGrid.width,
      worldGrid.width,
      0x1a2e05,
      0x2f4f0a,
    );
    gridHelper.position.set(worldGrid.width / 2, 0.01, worldGrid.height / 2);
    this.scene.add(gridHelper);

    // Рамка-курсор под мышкой
    const hoverGeo = new THREE.PlaneGeometry(0.95, 0.95);
    hoverGeo.rotateX(-Math.PI / 2);
    const hoverMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.45,
    });
    this.hoverMesh = new THREE.Mesh(hoverGeo, hoverMat);
    this.hoverMesh.position.y = 0.03;
    this.hoverMesh.visible = false;
    this.scene.add(this.hoverMesh);

    this.roadGeo = new THREE.BoxGeometry(0.9, 0.06, 0.9);
    this.dirtMat = new THREE.MeshStandardMaterial({ color: 0x92400e });
    this.stoneMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8 });
  }

  updateHover(x, y) {
    if (x === null || y === null || !this.grid.isInside(x, y)) {
      this.hoverMesh.visible = false;
      return;
    }
    this.hoverMesh.visible = true;
    this.hoverMesh.position.set(x + 0.5, 0.03, y + 0.5);
  }

  syncRoads() {
    const activeKeys = new Set();

    for (let y = 0; y < this.grid.height; y++) {
      for (let x = 0; x < this.grid.width; x++) {
        const tile = this.grid.tiles[y][x];
        if (!tile.roadType) continue;

        const key = `${x},${y}`;
        activeKeys.add(key);

        if (!this.roadMeshes.has(key)) {
          const mat =
            tile.roadType === "cobblestone_road" ? this.stoneMat : this.dirtMat;
          const mesh = new THREE.Mesh(this.roadGeo, mat);
          mesh.position.set(x + 0.5, 0.03, y + 0.5);
          mesh.receiveShadow = true;
          this.scene.add(mesh);
          this.roadMeshes.set(key, mesh);
        }
      }
    }

    for (const [key, mesh] of this.roadMeshes.entries()) {
      if (!activeKeys.has(key)) {
        this.scene.remove(mesh);
        this.roadMeshes.delete(key);
      }
    }
  }
}

import * as THREE from "three";
import {
  buildIslandTerrain,
  buildNaturalZones,
} from "./islandTerrainBuilder.js";

export class GridView {
  constructor(scene, worldGrid, roadBuilder) {
    this.scene = scene;
    this.grid = worldGrid;
    this.roadBuilder = roadBuilder;
    this.roadMeshes = new Map();
    this._lastRoadVersion = -1;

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

    buildIslandTerrain(this.scene, this.grid);
    this.depositGroups = buildNaturalZones(this.scene, this.grid);
    this.#buildOcean();
  }

  #buildOcean() {
    const waterGeo = new THREE.PlaneGeometry(400, 400);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x5ea9cf,
      roughness: 0.35,
      metalness: 0.04,
    });
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.position.set(this.grid.width / 2, 0.0, this.grid.height / 2);
    waterMesh.receiveShadow = true;
    this.scene.add(waterMesh);
  }

  syncDeposits() {
    for (const [key, depositObj] of this.depositGroups.entries()) {
      const [tx, ty] = key.split(",").map(Number);
      const tile = this.grid.getTile(tx, ty);
      depositObj.visible = Boolean(
        tile && tile.roadType === null && tile.buildingId === null,
      );
    }
  }

  syncRoads() {
    if (this._lastRoadVersion === this.grid.roadVersion) return;
    this._lastRoadVersion = this.grid.roadVersion;

    const activeKeys = new Set();

    for (let y = 0; y < this.grid.height; y++) {
      for (let x = 0; x < this.grid.width; x++) {
        const tile = this.grid.tiles[y][x];
        if (!tile.roadType) continue;

        const key = `${x},${y}`;
        activeKeys.add(key);

        const neighbors = {
          hasN: Boolean(this.grid.getTile(x, y - 1)?.roadType),
          hasS: Boolean(this.grid.getTile(x, y + 1)?.roadType),
          hasW: Boolean(this.grid.getTile(x - 1, y)?.roadType),
          hasE: Boolean(this.grid.getTile(x + 1, y)?.roadType),
        };
        const mask = `${tile.roadType}:${neighbors.hasN ? 1 : 0}${neighbors.hasS ? 1 : 0}${neighbors.hasW ? 1 : 0}${neighbors.hasE ? 1 : 0}`;

        const existing = this.roadMeshes.get(key);
        if (!existing || existing.userData.mask !== mask) {
          if (existing) {
            this.scene.remove(existing);
            existing.traverse((c) => {
              if (c.geometry && !c.geometry.userData?.shared) {
                c.geometry.dispose();
              }
            });
          }

          const roadGroup = this.roadBuilder.createSegment(
            tile.roadType,
            neighbors,
          );
          const roadY = tile.isBeach ? 0.235 : 0.265;
          roadGroup.position.set(tile.x + 0.5, roadY, tile.y + 0.5);
          roadGroup.matrixAutoUpdate = false;
          roadGroup.updateMatrix();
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
          if (c.geometry && !c.geometry.userData?.shared) {
            c.geometry.dispose();
          }
        });
        this.roadMeshes.delete(key);
      }
    }
  }
}

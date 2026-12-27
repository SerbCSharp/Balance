import * as THREE from "three";
import {
  buildIslandTerrain,
  buildNaturalZones,
} from "./islandTerrainBuilder.js";
import { buildStyledOcean } from "./oceanBuilder.js";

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

    const terrain = buildIslandTerrain(this.scene, this.grid);
    this.cloudTimeUniform = terrain?.cloudTimeUniform || null;
    this.terrainMeshes = terrain?.meshes || [];
    this.depositGroups = buildNaturalZones(this.scene, this.grid);

    const ocean = buildStyledOcean(this.scene, this.grid);
    this.waterTimeUniform = ocean?.waterTimeUniform || null;
    this.waterMesh = ocean?.waterMesh || null;
  }

  dispose() {
    this.scene.remove(this.groundPlane);
    this.groundPlane.geometry.dispose();
    this.groundPlane.material.dispose();

    for (const mesh of this.terrainMeshes) {
      this.scene.remove(mesh);
      mesh.geometry?.dispose();
      mesh.material?.dispose();
    }
    this.terrainMeshes = [];

    if (this.waterMesh) {
      this.scene.remove(this.waterMesh);
      this.waterMesh.geometry?.dispose();
      this.waterMesh.material?.dispose();
      this.waterMesh = null;
    }

    for (const group of this.roadMeshes.values()) {
      this.scene.remove(group);
    }
    this.roadMeshes.clear();

    const disposedGeos = new Set();
    const disposedMats = new Set();
    for (const dep of this.depositGroups.values()) {
      this.scene.remove(dep);
      dep.traverse((c) => {
        if (c.geometry && !disposedGeos.has(c.geometry)) {
          disposedGeos.add(c.geometry);
          c.geometry.dispose();
        }
        if (c.material && !disposedMats.has(c.material)) {
          disposedMats.add(c.material);
          c.material.dispose();
        }
      });
    }
    this.depositGroups.clear();

    this.roadBuilder?.dispose();
  }

  update(dt = 0.016) {
    if (dt <= 0) return;
    if (this.cloudTimeUniform) {
      this.cloudTimeUniform.value += dt;
    }
    if (this.waterTimeUniform) {
      this.waterTimeUniform.value += dt;
    }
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

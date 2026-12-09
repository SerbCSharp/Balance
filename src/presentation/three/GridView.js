import * as THREE from "three";

export class GridView {
  constructor(scene, worldGrid, roadBuilder) {
    this.scene = scene;
    this.grid = worldGrid;
    this.roadBuilder = roadBuilder;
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
    this.#buildNaturalZones();
    this.#buildOcean();
  }

  #buildIslandTerrain() {
    const innerWidth = this.grid.width - 2;
    const innerHeight = this.grid.height - 2;

    const grassGeo = new THREE.BoxGeometry(innerWidth, 0.4, innerHeight);
    const grassMat = new THREE.MeshStandardMaterial({
      color: 0x7ea862,
      roughness: 0.94,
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
      color: 0xede0a6,
      roughness: 0.95,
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
      color: 0x768394,
      roughness: 0.95,
    });
    const rockMesh = new THREE.Mesh(rockGeo, rockMat);
    rockMesh.position.set(this.grid.width / 2, -0.75, this.grid.height / 2);

    const gridHelper = new THREE.GridHelper(
      innerWidth,
      innerWidth,
      0x6b9252,
      0x6b9252,
    );
    gridHelper.position.set(this.grid.width / 2, 0.252, this.grid.height / 2);
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.22;
    gridHelper.material.depthWrite = false;

    this.scene.add(rockMesh, beachMesh, grassMesh, gridHelper);
  }

  #buildNaturalZones() {
    const patchGeo = new THREE.PlaneGeometry(0.96, 0.96);
    patchGeo.rotateX(-Math.PI / 2);
    const fertileMat = new THREE.MeshStandardMaterial({
      color: 0x6d9354,
      roughness: 0.95,
    });

    const rockGeo = new THREE.BoxGeometry(0.24, 0.1, 0.2);
    const ironMat = new THREE.MeshStandardMaterial({
      color: 0x8c5338,
      roughness: 0.9,
    });
    const sulfurMat = new THREE.MeshStandardMaterial({
      color: 0xc4a84f,
      roughness: 0.9,
    });

    for (let y = 1; y < this.grid.height - 1; y++) {
      for (let x = 1; x < this.grid.width - 1; x++) {
        const tile = this.grid.tiles[y][x];
        if (!tile.deposit) continue;

        if (tile.deposit === "fertile") {
          const patch = new THREE.Mesh(patchGeo, fertileMat);
          patch.position.set(x + 0.5, 0.251, y + 0.5);
          patch.receiveShadow = true;
          this.scene.add(patch);
          continue;
        }

        const mat = tile.deposit === "iron" ? ironMat : sulfurMat;
        for (const [ox, oz, s] of [
          [0.34, 0.36, 1.0],
          [0.64, 0.44, 0.82],
          [0.48, 0.66, 0.9],
        ]) {
          const rock = new THREE.Mesh(rockGeo, mat);
          rock.position.set(x + ox, 0.25 + 0.05 * s, y + oz);
          rock.scale.setScalar(s);
          rock.rotation.y = (x * 7 + y * 13 + ox * 10) % Math.PI;
          rock.castShadow = true;
          rock.receiveShadow = true;
          this.scene.add(rock);
        }
      }
    }
  }

  #buildOcean() {
    const waterGeo = new THREE.PlaneGeometry(400, 400);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x5ea9cf,
      roughness: 0.35,
      metalness: 0.04,
      transparent: true,
      opacity: 0.92,
    });
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.position.set(this.grid.width / 2, 0.0, this.grid.height / 2);
    waterMesh.receiveShadow = true;
    this.scene.add(waterMesh);
  }

  syncRoads() {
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
              if (c.geometry) c.geometry.dispose();
            });
          }

          const roadGroup = this.roadBuilder.createSegment(
            tile.roadType,
            neighbors,
          );
          const roadY = tile.isBeach ? 0.235 : 0.265;
          roadGroup.position.set(tile.x + 0.5, roadY, tile.y + 0.5);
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
}

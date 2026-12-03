import * as THREE from "three";
import { MATS, ModelPrimitives } from "./models/ModelPrimitives.js";

export class TerrainMesh {
  constructor() {
    this.group = new THREE.Group();
    this.ground = null;
  }

  build({ width, height, cellSize }) {
    const worldW = width * cellSize;
    const worldH = height * cellSize;

    const waterGeo = new THREE.PlaneGeometry(360, 360).rotateX(-Math.PI / 2);
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x2980b9,
      roughness: 0.3,
    });
    const water = new THREE.Mesh(waterGeo, waterMat);
    water.position.y = -0.35;

    const sandMat = new THREE.MeshStandardMaterial({
      color: 0xe6d29c,
      roughness: 0.9,
    });
    const sand = ModelPrimitives.box(
      worldW + 2,
      0.3,
      worldH + 2,
      sandMat,
      0,
      -0.2,
      0,
      false,
    );

    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x5da149,
      roughness: 0.85,
    });
    this.ground = ModelPrimitives.box(
      worldW,
      0.2,
      worldH,
      groundMat,
      0,
      -0.1,
      0,
      false,
    );

    const gridHelper = new THREE.GridHelper(worldW, width, 0x3b6e2c, 0x498237);
    gridHelper.position.y = 0.005;

    this.group.add(water, sand, this.ground, gridHelper);
    return this.group;
  }

  buildDeposits(deposits) {
    const baseGeo = ModelPrimitives.boxGeo(1.75, 0.06, 1.75);
    const clayChunkGeo = ModelPrimitives.cylGeo(0.28, 0.36, 0.14, 7);
    const oreChunkGeo = ModelPrimitives.getCachedGeometry(
      "deposit_iron_chunk",
      () => new THREE.DodecahedronGeometry(0.26, 0),
    );

    const offsets = [
      [-0.38, -0.32],
      [0.35, -0.25],
      [0.05, 0.38],
    ];

    for (const d of deposits) {
      const isClay = d.type === "CLAY";
      const mat =
        d.type === "CLAY"
          ? MATS.clay
          : d.type === "COAL"
            ? MATS.coal
            : MATS.ore;
      const chunkGeo = isClay ? clayChunkGeo : oreChunkGeo;

      const group = new THREE.Group();
      group.position.set(d.worldPos.x, 0, d.worldPos.z);

      const base = new THREE.Mesh(baseGeo, mat);
      base.position.y = 0.03;
      base.receiveShadow = true;
      group.add(base);

      for (const [ox, oz] of offsets) {
        const chunk = new THREE.Mesh(chunkGeo, mat);
        chunk.position.set(ox, 0.11, oz);
        chunk.castShadow = true;
        group.add(chunk);
      }

      this.group.add(group);
    }
  }
}

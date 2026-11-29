import * as THREE from "three";

export class TerrainMesh {
  constructor() {
    this.group = new THREE.Group();
    this.ground = null;
  }

  build({ width, height, cellSize }) {
    const worldW = width * cellSize;
    const worldH = height * cellSize;

    const water = new THREE.Mesh(
      new THREE.PlaneGeometry(360, 360).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0x2980b9, roughness: 0.3 }),
    );
    water.position.y = -0.35;

    const sand = new THREE.Mesh(
      new THREE.BoxGeometry(worldW + 2, 0.3, worldH + 2),
      new THREE.MeshStandardMaterial({ color: 0xe6d29c, roughness: 0.9 }),
    );
    sand.position.y = -0.2;
    sand.receiveShadow = true;

    this.ground = new THREE.Mesh(
      new THREE.BoxGeometry(worldW, 0.2, worldH),
      new THREE.MeshStandardMaterial({ color: 0x5da149, roughness: 0.85 }),
    );
    this.ground.position.y = -0.1;
    this.ground.receiveShadow = true;

    const gridHelper = new THREE.GridHelper(worldW, width, 0x3b6e2c, 0x498237);
    gridHelper.position.y = 0.005;

    this.group.add(water, sand, this.ground, gridHelper);
    return this.group;
  }

  buildDeposits(deposits) {
    const clayMat = new THREE.MeshStandardMaterial({
      color: 0xc27d38,
      roughness: 0.9,
    });
    const ironMat = new THREE.MeshStandardMaterial({
      color: 0x4b5563,
      roughness: 0.75,
      metalness: 0.3,
    });

    for (const d of deposits) {
      const group = new THREE.Group();
      group.position.set(d.worldPos.x, 0, d.worldPos.z);

      const base = new THREE.Mesh(
        new THREE.BoxGeometry(1.75, 0.06, 1.75),
        d.type === "CLAY" ? clayMat : ironMat,
      );
      base.position.y = 0.03;
      base.receiveShadow = true;
      group.add(base);

      // Небольшие объёмные камни/комья на залежи
      const chunkGeo =
        d.type === "CLAY"
          ? new THREE.CylinderGeometry(0.28, 0.36, 0.14, 7)
          : new THREE.DodecahedronGeometry(0.26, 0);

      const offsets = [
        [-0.38, -0.32],
        [0.35, -0.25],
        [0.05, 0.38],
      ];
      for (const [ox, oz] of offsets) {
        const chunk = new THREE.Mesh(
          chunkGeo,
          d.type === "CLAY" ? clayMat : ironMat,
        );
        chunk.position.set(ox, 0.11, oz);
        chunk.castShadow = true;
        group.add(chunk);
      }

      this.group.add(group);
    }
  }
}

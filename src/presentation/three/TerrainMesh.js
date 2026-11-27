import * as THREE from "three";

export class TerrainMesh {
  constructor() {
    this.group = new THREE.Group();
    this.ground = null;
  }

  build({ width, height, cellSize }) {
    const worldW = width * cellSize;
    const worldH = height * cellSize;

    // Вода вокруг острова
    const water = new THREE.Mesh(
      new THREE.PlaneGeometry(300, 300).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0x2980b9, roughness: 0.3 }),
    );
    water.position.y = -0.35;

    // Песчаная подложка берега
    const sand = new THREE.Mesh(
      new THREE.BoxGeometry(worldW + 2, 0.3, worldH + 2),
      new THREE.MeshStandardMaterial({ color: 0xe6d29c, roughness: 0.9 }),
    );
    sand.position.y = -0.2;
    sand.receiveShadow = true;

    // Основная земля для застройки
    this.ground = new THREE.Mesh(
      new THREE.BoxGeometry(worldW, 0.2, worldH),
      new THREE.MeshStandardMaterial({ color: 0x5da149, roughness: 0.85 }),
    );
    this.ground.position.y = -0.1;
    this.ground.receiveShadow = true;

    // Сетка клеток
    const gridHelper = new THREE.GridHelper(
      worldW,
      width,
      0x3b6e2c,
      0x498237,
    );
    gridHelper.position.y = 0.005;

    this.group.add(water, sand, this.ground, gridHelper);
    return this.group;
  }
}

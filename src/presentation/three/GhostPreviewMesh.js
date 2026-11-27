import * as THREE from "three";

export class GhostPreviewMesh {
  constructor() {
    this.group = new THREE.Group();

    this.validMaterial = new THREE.MeshBasicMaterial({
      color: 0x2ecc71,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });

    this.invalidMaterial = new THREE.MeshBasicMaterial({
      color: 0xe74c3c,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });

    this.geometries = {
      ROAD: new THREE.BoxGeometry(1.95, 0.08, 1.95),
      MARKET: new THREE.BoxGeometry(1.75, 1.25, 1.75),
      DEFAULT: new THREE.BoxGeometry(1.4, 0.9, 1.4),
    };

    this.mesh = new THREE.Mesh(this.geometries.DEFAULT, this.validMaterial);
    this.mesh.visible = false;
    this.group.add(this.mesh);
  }

  sync(ghost) {
    if (!ghost) {
      this.mesh.visible = false;
      return;
    }

    const isRoad = ghost.type === "ROAD";
    const isMarket = ghost.type === "MARKET";
    const height = isRoad ? 0.08 : isMarket ? 1.25 : 0.9;

    this.mesh.geometry = isRoad
      ? this.geometries.ROAD
      : isMarket
        ? this.geometries.MARKET
        : this.geometries.DEFAULT;

    this.mesh.material = ghost.canBuild
      ? this.validMaterial
      : this.invalidMaterial;

    this.mesh.position.set(
      ghost.worldPos.x,
      height / 2 + 0.01,
      ghost.worldPos.z,
    );
    this.mesh.visible = true;
  }

  dispose() {
    Object.values(this.geometries).forEach((g) => g.dispose());
    this.validMaterial.dispose();
    this.invalidMaterial.dispose();
    this.group.clear();
  }
}

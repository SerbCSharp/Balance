import * as THREE from "three";

const CARGO_COLORS = {
  grain: 0xf1c40f,
  flour: 0xf8fafc,
  bread: 0xd35400,
};

export class CarriersMesh {
  constructor() {
    this.group = new THREE.Group();
    this.meshes = new Map();
    this.cartGeo = new THREE.BoxGeometry(0.45, 0.25, 0.65);
    this.cartMat = new THREE.MeshStandardMaterial({ color: 0x5d4037 });
    this.cargoGeo = new THREE.BoxGeometry(0.32, 0.22, 0.32);
  }

  sync(carriers) {
    const activeIds = new Set(carriers.map((c) => c.id));
    for (const [id, entry] of this.meshes.entries()) {
      if (!activeIds.has(id)) {
        this.group.remove(entry.root);
        this.meshes.delete(id);
      }
    }

    for (const c of carriers) {
      let entry = this.meshes.get(c.id);
      if (!entry) {
        const root = new THREE.Group();
        const cart = new THREE.Mesh(this.cartGeo, this.cartMat);
        cart.position.y = 0.2;
        cart.castShadow = true;

        const cargo = new THREE.Mesh(
          this.cargoGeo,
          new THREE.MeshStandardMaterial({ color: 0xffffff }),
        );
        cargo.position.y = 0.42;

        root.add(cart, cargo);
        this.group.add(root);
        entry = { root, cargo };
        this.meshes.set(c.id, entry);
      }

      entry.root.position.set(c.worldPos.x, 0, c.worldPos.z);

      if (c.resource && CARGO_COLORS[c.resource]) {
        entry.cargo.visible = true;
        entry.cargo.material.color.setHex(CARGO_COLORS[c.resource]);
      } else {
        entry.cargo.visible = false;
      }
    }
  }
}

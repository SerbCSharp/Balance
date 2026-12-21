import * as THREE from "three";

const MAX_DROPS = 520;
const AREA_RADIUS = 18;
const TOP_HEIGHT = 15;

export class RainSystemView {
  constructor(scene) {
    this.scene = scene;
    this.drops = [];
    this._dummy = new THREE.Object3D();

    const geo = new THREE.BoxGeometry(0.016, 0.42, 0.016);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });

    this.mesh = new THREE.InstancedMesh(geo, mat, MAX_DROPS);
    this.mesh.count = 0;
    this.mesh.visible = false;
    this.mesh.frustumCulled = false;

    for (let i = 0; i < MAX_DROPS; i++) {
      this.drops.push({
        ox: (Math.random() - 0.5) * AREA_RADIUS * 2,
        oz: (Math.random() - 0.5) * AREA_RADIUS * 2,
        y: Math.random() * TOP_HEIGHT,
        speed: 14 + Math.random() * 5,
      });
    }

    this.scene.add(this.mesh);
  }

  dispose() {
    if (this.mesh) {
      this.scene.remove(this.mesh);
      this.mesh.geometry.dispose();
      this.mesh.material.dispose();
    }
  }

  update(dt = 0.016, intensity = 0, focusX = 27, focusZ = 27, windStrength = 1) {
    if (!this.mesh) return;

    const clamped = Math.max(0, Math.min(1, intensity));
    const activeCount = Math.floor(MAX_DROPS * clamped);

    if (activeCount <= 0) {
      this.mesh.visible = false;
      this.mesh.count = 0;
      return;
    }

    this.mesh.visible = true;
    this.mesh.count = activeCount;
    this.mesh.material.opacity = 0.2 + clamped * 0.24;

    const windDriftX = 2.6 * windStrength;
    const windDriftZ = -1.1 * windStrength;
    const tiltZ = -0.16 * windStrength;
    const tiltX = -0.07 * windStrength;

    const dummy = this._dummy;
    for (let i = 0; i < activeCount; i++) {
      const d = this.drops[i];
      d.y -= d.speed * dt;
      d.ox += windDriftX * dt;
      d.oz += windDriftZ * dt;

      if (d.y < 0.2) {
        d.y = TOP_HEIGHT + Math.random() * 2;
        d.ox = (Math.random() - 0.5) * AREA_RADIUS * 2;
        d.oz = (Math.random() - 0.5) * AREA_RADIUS * 2;
      }

      dummy.position.set(focusX + d.ox, d.y, focusZ + d.oz);
      dummy.rotation.set(tiltX, 0, tiltZ);
      dummy.scale.set(1, 0.85 + clamped * 0.35, 1);
      dummy.updateMatrix();
      this.mesh.setMatrixAt(i, dummy.matrix);
    }

    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

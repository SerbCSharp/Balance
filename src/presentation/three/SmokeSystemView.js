import * as THREE from "three";

const MAX_PARTICLES = 320;

export class SmokeSystemView {
  constructor(scene, buildingsView) {
    this.scene = scene;
    this.buildingsView = buildingsView;

    this.particles = [];
    this.spawnTimers = new Map();
    this._tempWorldPos = new THREE.Vector3();

    this.#buildMesh();
  }

  #buildMesh() {
    const geo = new THREE.DodecahedronGeometry(0.065, 1);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.95,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
    });

    this.mesh = new THREE.InstancedMesh(geo, mat, MAX_PARTICLES);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;

    const defaultColor = new THREE.Color(0xf1f5f9);
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.mesh.setColorAt(i, defaultColor);
    }
    if (this.mesh.instanceColor) {
      this.mesh.instanceColor.needsUpdate = true;
    }

    this.scene.add(this.mesh);
  }

  update(buildings, dt = 0.016) {
    const activeIds = new Set();

    for (const b of buildings) {
      const meshGroup = this.buildingsView.meshes.get(b.id);
      const chimneys = meshGroup?.userData?.chimneys;
      if (!chimneys || chimneys.length === 0) continue;

      activeIds.add(b.id);

      // Дым идёт только когда здание активно работает
      if (b.status !== "WORKING") continue;

      const prevTimer = this.spawnTimers.get(b.id) || 0;
      const nextTimer = prevTimer + dt;

      if (nextTimer >= 0.45) {
        this.spawnTimers.set(b.id, nextTimer - 0.45);
        meshGroup.updateMatrixWorld();

        for (const ch of chimneys) {
          this._tempWorldPos.set(ch.x, ch.y, ch.z);
          meshGroup.localToWorld(this._tempWorldPos);
          this.#spawnPuff(
            this._tempWorldPos.x,
            this._tempWorldPos.y,
            this._tempWorldPos.z,
            ch.color,
          );
        }
      } else {
        this.spawnTimers.set(b.id, nextTimer);
      }
    }

    for (const id of this.spawnTimers.keys()) {
      if (!activeIds.has(id)) {
        this.spawnTimers.delete(id);
      }
    }

    const alive = [];
    const dummy = new THREE.Object3D();
    const colorObj = new THREE.Color();

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.maxAge) continue;

      alive.push(p);

      const t = p.age / p.maxAge;
      p.y += p.vy * dt;
      p.x += (p.vx + Math.sin(p.age * 2.5 + p.phase) * 0.03) * dt;
      p.z += (p.vz + Math.cos(p.age * 2.1 + p.phase) * 0.03) * dt;

      const grow = 0.6 + t * 1.45;
      const fade = t > 0.65 ? Math.max(0.01, (1 - t) / 0.35) : 1;
      const scale = grow * fade;

      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.age * 0.6, p.age * 0.8 + p.phase, 0);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();

      const idx = alive.length - 1;
      this.mesh.setMatrixAt(idx, dummy.matrix);

      colorObj.setHex(p.isDark ? 0x64748b : 0xf8fafc);
      this.mesh.setColorAt(idx, colorObj);
    }

    this.particles = alive;
    this.mesh.count = alive.length;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) {
      this.mesh.instanceColor.needsUpdate = true;
    }
  }

  #spawnPuff(x, y, z, colorType) {
    if (this.particles.length >= MAX_PARTICLES) return;

    this.particles.push({
      x: x + (Math.random() - 0.5) * 0.03,
      y,
      z: z + (Math.random() - 0.5) * 0.03,
      vx: 0.07 + Math.random() * 0.04,
      vy: 0.28 + Math.random() * 0.08,
      vz: -0.04 + (Math.random() - 0.5) * 0.03,
      age: 0,
      maxAge: 2.4 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      isDark: colorType === "dark",
    });
  }
}

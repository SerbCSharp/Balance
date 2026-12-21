import * as THREE from "three";

const MAX_PARTICLES = 600;

const STEAMER_CHIMNEYS = [
  {
    x: 0.52,
    y: 0.52,
    z: 1.92,
    color: "dark",
    scale: 0.55,
    maxAge: 2.0,
  },
];

const PARTICLE_STYLES = {
  light: {
    color: 0xf8fafc,
    vxMul: 1.0,
    vyMul: 1.0,
    vzMul: 1.0,
    growRate: 1.45,
    defaultAge: 2.5,
  },
  steam: {
    color: 0xffffff,
    vxMul: 0.72,
    vyMul: 1.55,
    vzMul: 0.72,
    growRate: 1.95,
    defaultAge: 1.75,
  },
  dark: {
    color: 0x475569,
    vxMul: 1.65,
    vyMul: 0.76,
    vzMul: 1.45,
    growRate: 1.35,
    defaultAge: 3.1,
  },
  spark: {
    color: 0xf97316,
    vxMul: 0.6,
    vyMul: 1.45,
    vzMul: 0.6,
    growRate: -0.35,
    defaultAge: 0.75,
  },
};

export class SmokeSystemView {
  constructor(scene, buildingsView, cartsView = null) {
    this.scene = scene;
    this.buildingsView = buildingsView;
    this.cartsView = cartsView;

    this.particles = [];
    this.spawnTimers = new Map();
    this.sparkTimers = new Map();
    this.cartSpawnTimers = new Map();
    this._tempWorldPos = new THREE.Vector3();
    this._dummy = new THREE.Object3D();
    this._colorObj = new THREE.Color();

    this.#buildMesh();
  }

  dispose() {
    this.reset();
    if (this.mesh) {
      this.scene.remove(this.mesh);
      this.mesh.geometry.dispose();
      this.mesh.material.dispose();
    }
  }

  #buildMesh() {
    const geo = new THREE.DodecahedronGeometry(0.065, 1);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.95,
      transparent: true,
      opacity: 0.62,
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

  reset() {
    this.particles.length = 0;
    this.spawnTimers.clear();
    this.sparkTimers.clear();
    this.cartSpawnTimers.clear();
    if (this.mesh) {
      this.mesh.count = 0;
      this.mesh.instanceMatrix.needsUpdate = true;
    }
  }

  update(buildings, dt = 0.016) {
    const activeIds = new Set();

    for (const b of buildings) {
      const meshGroup = this.buildingsView.meshes.get(b.id);
      if (!meshGroup) continue;

      const isSteamerDocked =
        b.kind === "pier" &&
        b.shipPresent &&
        meshGroup.userData?.shipModels?.steamer?.visible;

      const chimneys = isSteamerDocked
        ? STEAMER_CHIMNEYS
        : meshGroup.userData?.chimneys;

      const sparks = meshGroup.userData?.sparks;

      if (chimneys && chimneys.length > 0) {
        activeIds.add(b.id);

        if (b.status === "WORKING") {
          const prevTimer = this.spawnTimers.get(b.id) || 0;
          const nextTimer = prevTimer + dt;

          if (nextTimer >= 0.42) {
            this.spawnTimers.set(b.id, nextTimer - 0.42);
            if (meshGroup.matrixWorldNeedsUpdate) {
              meshGroup.updateMatrixWorld();
            }

            for (const ch of chimneys) {
              this._tempWorldPos.set(ch.x, ch.y, ch.z);
              meshGroup.localToWorld(this._tempWorldPos);
              this.#spawnParticle(
                this._tempWorldPos.x,
                this._tempWorldPos.y,
                this._tempWorldPos.z,
                ch.color || "light",
                ch.scale ?? 1.0,
                ch.maxAge ?? null,
              );
            }
          } else {
            this.spawnTimers.set(b.id, nextTimer);
          }
        }
      }

      if (sparks && sparks.length > 0) {
        activeIds.add(b.id);

        if (b.status === "WORKING") {
          const prevSpark = this.sparkTimers.get(b.id) || 0;
          const nextSpark = prevSpark + dt;

          if (nextSpark >= 0.28) {
            this.sparkTimers.set(b.id, nextSpark - 0.28);
            if (meshGroup.matrixWorldNeedsUpdate) {
              meshGroup.updateMatrixWorld();
            }

            for (const sp of sparks) {
              if (Math.random() > 0.72) continue;
              this._tempWorldPos.set(sp.x, sp.y, sp.z);
              meshGroup.localToWorld(this._tempWorldPos);
              const burstCount = 1 + Math.floor(Math.random() * 2);
              for (let k = 0; k < burstCount; k++) {
                this.#spawnParticle(
                  this._tempWorldPos.x,
                  this._tempWorldPos.y,
                  this._tempWorldPos.z,
                  "spark",
                  sp.scale ?? 0.26,
                  0.55 + Math.random() * 0.35,
                );
              }
            }
          } else {
            this.sparkTimers.set(b.id, nextSpark);
          }
        }
      }
    }

    for (const id of this.spawnTimers.keys()) {
      if (!activeIds.has(id)) this.spawnTimers.delete(id);
    }
    for (const id of this.sparkTimers.keys()) {
      if (!activeIds.has(id)) this.sparkTimers.delete(id);
    }

    const activeCartIds = new Set();
    if (this.cartsView?.meshes) {
      for (const [id, cartGroup] of this.cartsView.meshes.entries()) {
        const chimneys = cartGroup?.userData?.chimneys;
        if (!chimneys || chimneys.length === 0) continue;

        activeCartIds.add(id);

        const prevTimer = this.cartSpawnTimers.get(id) || 0;
        const nextTimer = prevTimer + dt;

        if (nextTimer >= 0.2) {
          this.cartSpawnTimers.set(id, nextTimer - 0.2);
          cartGroup.updateMatrixWorld();

          for (const ch of chimneys) {
            this._tempWorldPos.set(ch.x, ch.y, ch.z);
            cartGroup.localToWorld(this._tempWorldPos);
            this.#spawnParticle(
              this._tempWorldPos.x,
              this._tempWorldPos.y,
              this._tempWorldPos.z,
              ch.color || "steam",
              ch.scale ?? 0.42,
              ch.maxAge ?? 1.15,
            );
          }
        } else {
          this.cartSpawnTimers.set(id, nextTimer);
        }
      }
    }

    for (const id of this.cartSpawnTimers.keys()) {
      if (!activeCartIds.has(id)) this.cartSpawnTimers.delete(id);
    }

    const alive = [];
    const dummy = this._dummy;
    const colorObj = this._colorObj;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.maxAge) continue;

      alive.push(p);

      const t = p.age / p.maxAge;
      if (p.kind === "spark") {
        p.vy -= 0.48 * dt;
      }

      p.y += p.vy * dt;
      p.x += (p.vx + Math.sin(p.age * 2.5 + p.phase) * 0.03 * p.baseScale) * dt;
      p.z += (p.vz + Math.cos(p.age * 2.1 + p.phase) * 0.03 * p.baseScale) * dt;

      const grow = Math.max(0.18, 0.6 + t * p.growRate) * p.baseScale;
      const fadeThreshold = p.kind === "steam" ? 0.52 : 0.65;
      const fade =
        t > fadeThreshold ? Math.max(0.01, (1 - t) / (1 - fadeThreshold)) : 1;
      const scale = grow * fade;

      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.age * 0.6, p.age * 0.8 + p.phase, 0);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();

      const idx = alive.length - 1;
      this.mesh.setMatrixAt(idx, dummy.matrix);

      colorObj.setHex(p.colorHex);
      this.mesh.setColorAt(idx, colorObj);
    }

    this.particles = alive;
    this.mesh.count = alive.length;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) {
      this.mesh.instanceColor.needsUpdate = true;
    }
  }

  #spawnParticle(
    x,
    y,
    z,
    kind = "light",
    baseScale = 1.0,
    customMaxAge = null,
  ) {
    if (this.particles.length >= MAX_PARTICLES) return;

    const style = PARTICLE_STYLES[kind] || PARTICLE_STYLES.light;
    const jitter = (kind === "spark" ? 0.08 : 0.035) * Math.max(0.5, baseScale);
    const speedScale = Math.max(0.55, baseScale);

    let vx = (0.07 + Math.random() * 0.04) * speedScale * style.vxMul;
    let vy = (0.28 + Math.random() * 0.08) * speedScale * style.vyMul;
    let vz = (-0.04 + (Math.random() - 0.5) * 0.03) * speedScale * style.vzMul;
    let colorHex = style.color;

    if (kind === "spark") {
      vx = (Math.random() - 0.5) * 0.34;
      vy = 0.38 + Math.random() * 0.26;
      vz = (Math.random() - 0.5) * 0.34;
      colorHex = Math.random() > 0.45 ? 0xfacc15 : 0xf97316;
    }

    this.particles.push({
      kind,
      colorHex,
      growRate: style.growRate,
      x: x + (Math.random() - 0.5) * jitter,
      y,
      z: z + (Math.random() - 0.5) * jitter,
      vx,
      vy,
      vz,
      age: 0,
      maxAge: customMaxAge ?? style.defaultAge + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      baseScale,
    });
  }
}

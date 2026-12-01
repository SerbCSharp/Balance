import * as THREE from "three";

const SMOKE_GEO = new THREE.DodecahedronGeometry(0.11, 0);

export class SmokeEffect {
  constructor(group, emitterPos, rate = 1.4) {
    this.group = group;
    this.emitterPos = emitterPos;
    this.rate = rate;
    this.spawnTimer = Math.random();
    this.particles = [];
  }

  update(dt, isWorking) {
    if (isWorking) {
      this.spawnTimer += dt * this.rate;
      while (this.spawnTimer >= 1) {
        this.spawnTimer -= 1;
        this._spawn();
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.maxAge) {
        this.group.remove(p.mesh);
        p.mesh.material.dispose();
        this.particles.splice(i, 1);
        continue;
      }

      const t = p.age / p.maxAge;
      p.mesh.position.y += dt * 0.65;
      p.mesh.position.x += Math.sin(p.age * 2.5 + p.phase) * dt * 0.14;
      p.mesh.position.z += Math.cos(p.age * 2.0 + p.phase) * dt * 0.14;

      const scale = 0.6 + t * 1.6;
      p.mesh.scale.setScalar(scale);
      p.mesh.material.opacity = (1 - t) * 0.45;
    }
  }

  _spawn() {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(SMOKE_GEO, mat);
    mesh.position.copy(this.emitterPos);
    this.group.add(mesh);

    this.particles.push({
      mesh,
      age: 0,
      maxAge: 2.2 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
    });
  }
}

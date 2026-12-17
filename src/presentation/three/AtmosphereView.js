import * as THREE from "three";

const SEAGULL_COUNT = 8;

function pseudoRandom(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export class AtmosphereView {
  constructor(scene, worldGrid) {
    this.scene = scene;
    this.grid = worldGrid;
    this.time = 0;

    this.seagulls = [];
    this.wingGeo = null;

    this.#buildSeagulls();
  }

  #collectCoastPoints() {
    const points = [];
    for (let y = 1; y < this.grid.height - 1; y++) {
      for (let x = 1; x < this.grid.width - 1; x++) {
        const tile = this.grid.getTile(x, y);
        if (tile && tile.isBeach) {
          points.push({ x: x + 0.5, z: y + 0.5 });
        }
      }
    }
    return points;
  }

  #buildSeagulls() {
    const coastPoints = this.#collectCoastPoints();
    if (coastPoints.length === 0) return;

    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.lineTo(0.24, 0.05);
    wingShape.lineTo(0.42, -0.04);
    wingShape.lineTo(0.18, -0.07);
    wingShape.closePath();

    this.wingGeo = new THREE.ShapeGeometry(wingShape);
    this.wingGeo.rotateX(Math.PI / 2);

    const bodyGeo = new THREE.ConeGeometry(0.032, 0.22, 5);
    bodyGeo.rotateX(Math.PI / 2);

    const birdMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.75,
      side: THREE.DoubleSide,
    });

    for (let i = 0; i < SEAGULL_COUNT; i++) {
      const idx = Math.floor(pseudoRandom(i * 53 + 7) * coastPoints.length);
      const anchor = coastPoints[idx];

      const bird = new THREE.Group();

      const body = new THREE.Mesh(bodyGeo, birdMat);
      bird.add(body);

      const leftWing = new THREE.Mesh(this.wingGeo, birdMat);
      leftWing.scale.x = -1;
      bird.add(leftWing);

      const rightWing = new THREE.Mesh(this.wingGeo, birdMat);
      bird.add(rightWing);

      const baseY = 3.2 + pseudoRandom(i * 67 + 13) * 2.4;
      const radius = 1.8 + pseudoRandom(i * 79 + 19) * 2.2;
      const angularSpeed =
        (0.32 + pseudoRandom(i * 83 + 23) * 0.22) * (i % 2 === 0 ? 1 : -1);
      const phase = pseudoRandom(i * 91 + 31) * Math.PI * 2;
      const flapSpeed = 5.5 + pseudoRandom(i * 107 + 43) * 2.0;

      this.scene.add(bird);
      this.seagulls.push({
        bird,
        leftWing,
        rightWing,
        anchorX: anchor.x,
        anchorZ: anchor.z,
        baseY,
        radius,
        angularSpeed,
        phase,
        flapSpeed,
      });
    }
  }

  update(dt = 0.016, buildings = []) {
    if (dt <= 0) return;
    this.time += dt;

    const piers = buildings.filter((b) => b.kind === "pier");

    for (let i = 0; i < this.seagulls.length; i++) {
      const g = this.seagulls[i];
      const targetPier = piers.length > 0 ? piers[i % piers.length] : null;
      const cx = targetPier ? targetPier.x + 0.5 : g.anchorX;
      const cz = targetPier ? targetPier.y + 0.5 : g.anchorZ;

      const angle = this.time * g.angularSpeed + g.phase;
      const nx = cx + Math.cos(angle) * g.radius;
      const nz = cz + Math.sin(angle) * g.radius;
      const ny = g.baseY + Math.sin(this.time * 1.3 + g.phase) * 0.25;

      const vx = -Math.sin(angle) * g.angularSpeed;
      const vz = Math.cos(angle) * g.angularSpeed;

      g.bird.position.set(nx, ny, nz);
      g.bird.rotation.y = Math.atan2(vx, vz);
      g.bird.rotation.z = g.angularSpeed > 0 ? -0.22 : 0.22;

      // Чайки чередуют взмахи крыльями и плавное парение
      const glideCycle = Math.sin(this.time * 0.9 + g.phase);
      const flapAmp = glideCycle > -0.25 ? 0.55 : 0.08;
      const wingAngle = Math.sin(this.time * g.flapSpeed + g.phase) * flapAmp;

      g.leftWing.rotation.z = -wingAngle;
      g.rightWing.rotation.z = wingAngle;
    }
  }
}

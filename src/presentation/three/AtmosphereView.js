import * as THREE from "three";

const SEAGULL_COUNT = 8;
const DAY_CYCLE_SECONDS = 240; // 4 минуты на полный цикл

const WEATHER_STATES = {
  clear: {
    duration: 140,
    skyTint: new THREE.Color(0xffffff),
    sunMul: 1.0,
    hemiMul: 1.0,
    fogDensity: 0.0075,
    windStrength: 1.0,
    rainIntensity: 0.0,
  },
  cloudy: {
    duration: 75,
    skyTint: new THREE.Color(0xd5dee8),
    sunMul: 0.78,
    hemiMul: 0.92,
    fogDensity: 0.0088,
    windStrength: 1.45,
    rainIntensity: 0.0,
  },
  rain: {
    duration: 65,
    skyTint: new THREE.Color(0x9fb0c4),
    sunMul: 0.54,
    hemiMul: 0.82,
    fogDensity: 0.0112,
    windStrength: 2.15,
    rainIntensity: 1.0,
  },
};

const WEATHER_SEQUENCE = ["clear", "cloudy", "rain", "cloudy"];
const WEATHER_TRANSITION_SEC = 18;

const LIGHTING_KEYFRAMES = [
  {
    t: 0.0,
    sky: new THREE.Color(0xc2e2f7),
    sun: new THREE.Color(0xcdecfe),
    sunIntensity: 0.75,
    hemiSky: new THREE.Color(0xe6f4fe),
    hemiIntensity: 0.885,
    sunAngleOffset: -0.5,
    sunY: 39,
  },
  {
    t: 0.35,
    sky: new THREE.Color(0xc8e1f5),
    sun: new THREE.Color(0xfff1d6),
    sunIntensity: 0.87,
    hemiSky: new THREE.Color(0xf8fafc),
    hemiIntensity: 0.98,
    sunAngleOffset: 0.0,
    sunY: 53,
  },
  {
    t: 0.72,
    sky: new THREE.Color(0xece0c2),
    sun: new THREE.Color(0xfcb573),
    sunIntensity: 0.82,
    hemiSky: new THREE.Color(0xfee2c5),
    hemiIntensity: 0.86,
    sunAngleOffset: 0.55,
    sunY: 38,
  },
  {
    t: 1.0,
    sky: new THREE.Color(0xc2e2f7),
    sun: new THREE.Color(0xcdecfe),
    sunIntensity: 0.75,
    hemiSky: new THREE.Color(0xe6f4fe),
    hemiIntensity: 0.885,
    sunAngleOffset: -0.5,
    sunY: 39,
  },
];

function pseudoRandom(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export class AtmosphereView {
  constructor(scene, worldGrid, { dirLight = null, hemiLight = null } = {}) {
    this.scene = scene;
    this.grid = worldGrid;
    this.dirLight = dirLight;
    this.hemiLight = hemiLight;
    this.time = 0;

    this.dayTime = DAY_CYCLE_SECONDS * 0.3;
    this.centerX = worldGrid.width / 2;
    this.centerZ = worldGrid.height / 2;

    this.weatherIdx = 0;
    this.weatherTimer = 0;
    this.prevWeather = WEATHER_STATES.clear;
    this.targetWeather = WEATHER_STATES.clear;
    this.weatherBlend = 1;

    this.windStrength = 1.0;
    this.rainIntensity = 0.0;
    this._tempSkyTint = new THREE.Color(0xffffff);

    this.seagulls = [];
    this.wingGeo = null;
    this.bodyGeo = null;
    this.birdMat = null;
    this._cachedPiers = [];
    this._lastBuildingsCount = -1;

    this.#buildSeagulls();
    this.#updateDaylight(0);
  }

  dispose() {
    for (const g of this.seagulls) {
      this.scene.remove(g.bird);
    }
    this.seagulls.length = 0;
    this._cachedPiers.length = 0;
    this.wingGeo?.dispose();
    this.bodyGeo?.dispose();
    this.birdMat?.dispose();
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

    this.bodyGeo = new THREE.ConeGeometry(0.032, 0.22, 5);
    this.bodyGeo.rotateX(Math.PI / 2);

    this.birdMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.75,
      side: THREE.DoubleSide,
    });

    for (let i = 0; i < SEAGULL_COUNT; i++) {
      const idx = Math.floor(pseudoRandom(i * 53 + 7) * coastPoints.length);
      const anchor = coastPoints[idx];

      const bird = new THREE.Group();

      const body = new THREE.Mesh(this.bodyGeo, this.birdMat);
      bird.add(body);

      const leftWing = new THREE.Mesh(this.wingGeo, this.birdMat);
      leftWing.scale.x = -1;
      bird.add(leftWing);

      const rightWing = new THREE.Mesh(this.wingGeo, this.birdMat);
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

  #stepWeather(dt) {
    this.weatherTimer += dt;
    const currentKey = WEATHER_SEQUENCE[this.weatherIdx];
    const currentCfg = WEATHER_STATES[currentKey];

    if (this.weatherTimer >= currentCfg.duration) {
      this.weatherTimer = 0;
      this.prevWeather = this.targetWeather;
      this.weatherIdx = (this.weatherIdx + 1) % WEATHER_SEQUENCE.length;
      this.targetWeather = WEATHER_STATES[WEATHER_SEQUENCE[this.weatherIdx]];
      this.weatherBlend = 0;
    }

    if (this.weatherBlend < 1) {
      this.weatherBlend = Math.min(
        1,
        this.weatherBlend + dt / WEATHER_TRANSITION_SEC,
      );
    }

    const w =
      this.weatherBlend * this.weatherBlend * (3 - 2 * this.weatherBlend);
    const p = this.prevWeather;
    const n = this.targetWeather;

    this._tempSkyTint.lerpColors(p.skyTint, n.skyTint, w);
    this.windStrength =
      p.windStrength + (n.windStrength - p.windStrength) * w;
    this.rainIntensity =
      p.rainIntensity + (n.rainIntensity - p.rainIntensity) * w;

    return {
      sunMul: p.sunMul + (n.sunMul - p.sunMul) * w,
      hemiMul: p.hemiMul + (n.hemiMul - p.hemiMul) * w,
      fogDensity: p.fogDensity + (n.fogDensity - p.fogDensity) * w,
    };
  }

  #updateDaylight(dt) {
    const weather = this.#stepWeather(dt);

    this.dayTime = (this.dayTime + dt) % DAY_CYCLE_SECONDS;
    const phase = this.dayTime / DAY_CYCLE_SECONDS;

    let k0 = LIGHTING_KEYFRAMES[0];
    let k1 = LIGHTING_KEYFRAMES[1];
    for (let i = 0; i < LIGHTING_KEYFRAMES.length - 1; i++) {
      if (
        phase >= LIGHTING_KEYFRAMES[i].t &&
        phase <= LIGHTING_KEYFRAMES[i + 1].t
      ) {
        k0 = LIGHTING_KEYFRAMES[i];
        k1 = LIGHTING_KEYFRAMES[i + 1];
        break;
      }
    }

    const span = Math.max(0.0001, k1.t - k0.t);
    const rawAlpha = (phase - k0.t) / span;
    const alpha = rawAlpha * rawAlpha * (3 - 2 * rawAlpha);

    if (this.scene.background instanceof THREE.Color) {
      this.scene.background.lerpColors(k0.sky, k1.sky, alpha);
      this.scene.background.multiply(this._tempSkyTint);
      if (this.scene.fog) {
        this.scene.fog.color.copy(this.scene.background);
        this.scene.fog.density = weather.fogDensity;
      }
    }

    if (this.dirLight) {
      this.dirLight.color.lerpColors(k0.sun, k1.sun, alpha);
      this.dirLight.intensity =
        (k0.sunIntensity + (k1.sunIntensity - k0.sunIntensity) * alpha) *
        weather.sunMul;

      const baseAngle = Math.atan2(22, 28);
      const angleOffset =
        k0.sunAngleOffset + (k1.sunAngleOffset - k0.sunAngleOffset) * alpha;
      const sunY = k0.sunY + (k1.sunY - k0.sunY) * alpha;
      const dist = Math.hypot(28, 22);
      const angle = baseAngle + angleOffset;

      this.dirLight.position.set(
        this.centerX + Math.cos(angle) * dist,
        sunY,
        this.centerZ + Math.sin(angle) * dist,
      );
    }

    if (this.hemiLight) {
      this.hemiLight.color.lerpColors(k0.hemiSky, k1.hemiSky, alpha);
      this.hemiLight.intensity =
        (k0.hemiIntensity + (k1.hemiIntensity - k0.hemiIntensity) * alpha) *
        weather.hemiMul;
    }
  }

  update(dt = 0.016, buildings = []) {
    if (dt <= 0) return;
    this.time += dt;
    this.#updateDaylight(dt);

    if (buildings.length !== this._lastBuildingsCount) {
      this._lastBuildingsCount = buildings.length;
      this._cachedPiers = buildings.filter((b) => b.kind === "pier");
    }
    const piers = this._cachedPiers;
    const birdsVisible = this.rainIntensity < 0.45;

    for (let i = 0; i < this.seagulls.length; i++) {
      const g = this.seagulls[i];
      g.bird.visible = birdsVisible;
      if (!birdsVisible) continue;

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

      const glideCycle = Math.sin(this.time * 0.9 + g.phase);
      const flapAmp = glideCycle > -0.25 ? 0.55 : 0.08;
      const wingAngle = Math.sin(this.time * g.flapSpeed + g.phase) * flapAmp;

      g.leftWing.rotation.z = -wingAngle;
      g.rightWing.rotation.z = wingAngle;
    }
  }
}

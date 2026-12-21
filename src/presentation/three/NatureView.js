import * as THREE from "three";

export class NatureView {
  constructor(scene, worldGrid) {
    this.scene = scene;
    this.grid = worldGrid;

    this.decorations = [];
    this._lastOccupiedHash = "";
    this.windUniforms = [];
    this.windStrengthUniforms = [];

    this.#generateDecorations();
    this.#buildInstancedMeshes();
    this.sync();
  }

  dispose() {
    for (const mesh of [
      this.trunkMesh,
      this.pineMesh,
      this.oakMesh,
      this.bushMesh,
    ]) {
      if (!mesh) continue;
      this.scene.remove(mesh);
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
  }

  #pseudoRandom(seed) {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  #applyWindShader(material, amplitude = 0.045, baseHeight = 0.22) {
    const windTime = { value: 0 };
    const windStrength = { value: 1.0 };
    this.windUniforms.push(windTime);
    this.windStrengthUniforms.push(windStrength);

    material.onBeforeCompile = (shader) => {
      shader.uniforms.uWindTime = windTime;
      shader.uniforms.uWindStrength = windStrength;

      shader.vertexShader =
        `
        uniform float uWindTime;
        uniform float uWindStrength;
        ` + shader.vertexShader;

      shader.vertexShader = shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
        #include <begin_vertex>
        float swayFactor = clamp((position.y - ${baseHeight.toFixed(2)}) * 1.4, 0.0, 1.0);
        float phase = instanceMatrix[3][0] * 0.85 + instanceMatrix[3][2] * 0.65;
        float gust = sin(uWindTime * 1.7 + phase) * 0.7 + cos(uWindTime * 2.9 + phase * 1.4) * 0.3;
        transformed.x += gust * ${amplitude.toFixed(3)} * uWindStrength * swayFactor;
        transformed.z += cos(uWindTime * 1.45 + phase * 1.1) * ${(amplitude * 0.65).toFixed(3)} * uWindStrength * swayFactor;
        `,
      );
    };
    material.customProgramCacheKey = () => `wind_${amplitude}_${baseHeight}`;
  }

  update(dt = 0.016, windStrength = 1.0) {
    if (dt <= 0) return;
    for (const u of this.windUniforms) {
      u.value += dt * (0.85 + windStrength * 0.15);
    }
    for (const s of this.windStrengthUniforms) {
      s.value = windStrength;
    }
  }

  #generateDecorations() {
    const w = this.grid.width;
    const h = this.grid.height;
    const cx = w / 2;
    const cy = h / 2;

    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const distFromCenter = Math.hypot(x - cx, y - cy);
        if (distFromCenter < 5.5) continue;

        const tile = this.grid.getTile(x, y);
        if (
          !tile ||
          !tile.isLand ||
          tile.isBeach ||
          (tile.deposit && tile.deposit !== "fertile")
        ) {
          continue;
        }

        const r1 = this.#pseudoRandom(x * 19 + y * 97);
        const r2 = this.#pseudoRandom(x * 53 + y * 31);
        const r3 = this.#pseudoRandom(x * 71 + y * 13);

        const isInGrove = tile.isForest;
        const spawnChance = isInGrove ? 0.42 : 0.07;

        if (r1 > spawnChance) continue;

        let type = "bush";
        if (isInGrove) {
          type = r2 > 0.45 ? "pine" : "oak";
        } else if (r2 > 0.75) {
          type = "oak";
        }

        this.decorations.push({
          x,
          y,
          type,
          offsetX: (r2 - 0.5) * 0.32,
          offsetZ: (r3 - 0.5) * 0.32,
          scale: 0.82 + r3 * 0.45,
          rotY: r1 * Math.PI * 2,
        });
      }
    }
  }

  #buildInstancedMeshes() {
    const count = Math.max(1, this.decorations.length);

    const trunkGeo = new THREE.CylinderGeometry(0.055, 0.085, 0.36, 6);
    trunkGeo.translate(0, 0.18, 0);
    const trunkMat = new THREE.MeshStandardMaterial({
      color: 0x7a6558,
      roughness: 0.94,
    });
    this.trunkMesh = new THREE.InstancedMesh(trunkGeo, trunkMat, count);
    this.trunkMesh.castShadow = true;
    this.trunkMesh.receiveShadow = true;
    this.trunkMesh.frustumCulled = false;

    const pineGeo = this.#createPineCrownGeometry();
    const pineMat = new THREE.MeshStandardMaterial({
      color: 0x4b6e52,
      roughness: 0.92,
    });
    this.#applyWindShader(pineMat, 0.048, 0.22);
    this.pineMesh = new THREE.InstancedMesh(pineGeo, pineMat, count);
    this.pineMesh.castShadow = true;
    this.pineMesh.receiveShadow = true;
    this.pineMesh.frustumCulled = false;

    const oakGeo = new THREE.IcosahedronGeometry(0.28, 1);
    oakGeo.translate(0, 0.52, 0);
    const oakMat = new THREE.MeshStandardMaterial({
      color: 0x628056,
      roughness: 0.9,
    });
    this.#applyWindShader(oakMat, 0.042, 0.24);
    this.oakMesh = new THREE.InstancedMesh(oakGeo, oakMat, count);
    this.oakMesh.castShadow = true;
    this.oakMesh.receiveShadow = true;
    this.oakMesh.frustumCulled = false;

    const bushGeo = new THREE.DodecahedronGeometry(0.16, 0);
    bushGeo.translate(0, 0.12, 0);
    const bushMat = new THREE.MeshStandardMaterial({
      color: 0x6f8d5b,
      roughness: 0.92,
    });
    this.#applyWindShader(bushMat, 0.025, 0.02);
    this.bushMesh = new THREE.InstancedMesh(bushGeo, bushMat, count);
    this.bushMesh.castShadow = true;
    this.bushMesh.receiveShadow = true;
    this.bushMesh.frustumCulled = false;

    this.scene.add(this.trunkMesh, this.pineMesh, this.oakMesh, this.bushMesh);
  }

  #createPineCrownGeometry() {
    const bottom = new THREE.ConeGeometry(0.26, 0.45, 7);
    bottom.translate(0, 0.44, 0);

    const top = new THREE.ConeGeometry(0.19, 0.38, 7);
    top.translate(0, 0.68, 0);

    const bPos = bottom.attributes.position.array;
    const tPos = top.attributes.position.array;
    const bNorm = bottom.attributes.normal.array;
    const tNorm = top.attributes.normal.array;

    const mergedPos = new Float32Array(bPos.length + tPos.length);
    mergedPos.set(bPos, 0);
    mergedPos.set(tPos, bPos.length);

    const mergedNorm = new Float32Array(bNorm.length + tNorm.length);
    mergedNorm.set(bNorm, 0);
    mergedNorm.set(tNorm, bNorm.length);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(mergedPos, 3));
    geo.setAttribute("normal", new THREE.BufferAttribute(mergedNorm, 3));

    if (bottom.index && top.index) {
      const bIdx = bottom.index.array;
      const tIdx = top.index.array;
      const vertexOffset = bPos.length / 3;
      const mergedIdx = new Uint16Array(bIdx.length + tIdx.length);
      mergedIdx.set(bIdx, 0);
      for (let i = 0; i < tIdx.length; i++) {
        mergedIdx[bIdx.length + i] = tIdx[i] + vertexOffset;
      }
      geo.setIndex(new THREE.BufferAttribute(mergedIdx, 1));
    }

    bottom.dispose();
    top.dispose();
    return geo;
  }

  sync() {
    let occupiedCount = 0;
    let hashSum = 0;

    for (const d of this.decorations) {
      const tile = this.grid.getTile(d.x, d.y);
      const isOccupied =
        tile && (tile.buildingId !== null || tile.roadType !== null);
      if (isOccupied) {
        occupiedCount++;
        hashSum += d.x * 37 + d.y * 101;
      }
    }

    const hash = `${occupiedCount}:${hashSum}`;
    if (this._lastOccupiedHash === hash) return;
    this._lastOccupiedHash = hash;

    const dummy = new THREE.Object3D();
    let trunkIdx = 0;
    let pineIdx = 0;
    let oakIdx = 0;
    let bushIdx = 0;

    for (const d of this.decorations) {
      const tile = this.grid.getTile(d.x, d.y);
      if (!tile || tile.buildingId !== null || tile.roadType !== null) {
        continue;
      }

      const groundY = tile.isBeach ? 0.22 : 0.25;
      dummy.position.set(d.x + 0.5 + d.offsetX, groundY, d.y + 0.5 + d.offsetZ);
      dummy.rotation.set(0, d.rotY, 0);
      dummy.scale.setScalar(d.scale);
      dummy.updateMatrix();

      if (d.type === "pine") {
        this.trunkMesh.setMatrixAt(trunkIdx++, dummy.matrix);
        this.pineMesh.setMatrixAt(pineIdx++, dummy.matrix);
      } else if (d.type === "oak") {
        this.trunkMesh.setMatrixAt(trunkIdx++, dummy.matrix);
        this.oakMesh.setMatrixAt(oakIdx++, dummy.matrix);
      } else {
        this.bushMesh.setMatrixAt(bushIdx++, dummy.matrix);
      }
    }

    this.trunkMesh.count = trunkIdx;
    this.pineMesh.count = pineIdx;
    this.oakMesh.count = oakIdx;
    this.bushMesh.count = bushIdx;

    this.trunkMesh.instanceMatrix.needsUpdate = true;
    this.pineMesh.instanceMatrix.needsUpdate = true;
    this.oakMesh.instanceMatrix.needsUpdate = true;
    this.bushMesh.instanceMatrix.needsUpdate = true;
  }
}

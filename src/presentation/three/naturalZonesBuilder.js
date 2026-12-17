import * as THREE from "three";

function tileHash(seed) {
  const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return v - Math.floor(v);
}

function createDepositMaterials() {
  return {
    iron: new THREE.MeshStandardMaterial({
      color: 0x8c5338,
      roughness: 0.9,
    }),
    sulfur: new THREE.MeshStandardMaterial({
      color: 0xc4a84f,
      roughness: 0.9,
    }),
    coal: new THREE.MeshStandardMaterial({
      color: 0x3f4756,
      roughness: 0.88,
    }),
    oil: new THREE.MeshStandardMaterial({
      color: 0x09090b,
      roughness: 0.12,
      metalness: 0.55,
      emissive: 0x0f172a,
      emissiveIntensity: 0.35,
    }),
    oilRim: new THREE.MeshStandardMaterial({
      color: 0x3f3a34,
      roughness: 0.95,
    }),
    uranium: new THREE.MeshStandardMaterial({
      color: 0x365314,
      roughness: 0.72,
      emissive: 0x65a30d,
      emissiveIntensity: 0.45,
    }),
    lithium: new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      roughness: 0.45,
      metalness: 0.25,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.25,
    }),
  };
}

function buildOilCluster(x, y, puddleGeo, rimGeo, oilMat, rimMat) {
  const cluster = new THREE.Group();
  const puddleCount = tileHash(x * 13 + y * 29) > 0.45 ? 3 : 2;

  for (let i = 0; i < puddleCount; i++) {
    const h1 = tileHash(x * 37 + y * 71 + i * 17);
    const h2 = tileHash(x * 53 + y * 19 + i * 31);
    const h3 = tileHash(x * 89 + y * 43 + i * 11);

    const ox = 0.28 + h1 * 0.44;
    const oz = 0.28 + h2 * 0.44;
    const scale = 0.72 + h3 * 0.55;

    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.position.set(x + ox, 0.255, y + oz);
    rim.scale.set(scale, 1, scale * (0.82 + h1 * 0.28));
    rim.rotation.y = h3 * Math.PI * 2;
    rim.receiveShadow = true;
    cluster.add(rim);

    const puddle = new THREE.Mesh(puddleGeo, oilMat);
    puddle.position.set(x + ox, 0.258, y + oz);
    puddle.scale.set(scale, 1, scale * (0.82 + h1 * 0.28));
    puddle.rotation.y = h3 * Math.PI * 2;
    puddle.receiveShadow = true;
    cluster.add(puddle);
  }

  return cluster;
}

function buildOreCluster(x, y, rockGeo, mat) {
  const cluster = new THREE.Group();
  const count = tileHash(x * 13 + y * 29) > 0.45 ? 3 : 2;

  for (let i = 0; i < count; i++) {
    const h1 = tileHash(x * 37 + y * 71 + i * 17);
    const h2 = tileHash(x * 53 + y * 19 + i * 31);
    const h3 = tileHash(x * 89 + y * 43 + i * 11);

    const ox = 0.26 + h1 * 0.48;
    const oz = 0.26 + h2 * 0.48;
    const sx = 0.65 + h3 * 0.55;
    const sy = 0.55 + h1 * 0.55;
    const sz = 0.65 + h2 * 0.55;

    const rock = new THREE.Mesh(rockGeo, mat);
    rock.position.set(x + ox, 0.25 + 0.05 * sy, y + oz);
    rock.scale.set(sx, sy, sz);
    rock.rotation.y = h3 * Math.PI * 2;
    rock.castShadow = true;
    rock.receiveShadow = true;
    cluster.add(rock);
  }

  return cluster;
}

export function buildNaturalZones(scene, grid) {
  const depositGroups = new Map();
  const patchGeo = new THREE.PlaneGeometry(0.96, 0.96);
  patchGeo.rotateX(-Math.PI / 2);

  const fertileMat = new THREE.MeshStandardMaterial({
    color: 0x6d9354,
    roughness: 0.95,
    polygonOffset: true,
    polygonOffsetFactor: -0.2,
    polygonOffsetUnits: -0.2,
  });

  const rockGeo = new THREE.BoxGeometry(0.24, 0.1, 0.2);
  const oilPuddleGeo = new THREE.CylinderGeometry(0.18, 0.2, 0.014, 14);
  const oilRimGeo = new THREE.CylinderGeometry(0.22, 0.24, 0.01, 14);
  const materials = createDepositMaterials();

  for (let y = 1; y < grid.height - 1; y++) {
    for (let x = 1; x < grid.width - 1; x++) {
      const tile = grid.tiles[y][x];
      if (!tile.isLand || !tile.deposit) continue;

      if (tile.deposit === "fertile") {
        const patch = new THREE.Mesh(patchGeo, fertileMat);
        patch.position.set(x + 0.5, 0.254, y + 0.5);
        patch.receiveShadow = true;
        scene.add(patch);
        depositGroups.set(`${x},${y}`, patch);
        continue;
      }

      const mat = materials[tile.deposit];
      if (!mat) continue;

      const cluster =
        tile.deposit === "oil"
          ? buildOilCluster(
              x,
              y,
              oilPuddleGeo,
              oilRimGeo,
              mat,
              materials.oilRim,
            )
          : buildOreCluster(x, y, rockGeo, mat);

      scene.add(cluster);
      depositGroups.set(`${x},${y}`, cluster);
    }
  }

  return depositGroups;
}

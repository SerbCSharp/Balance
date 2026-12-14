import * as THREE from "three";

const MS_SEGMENTS = {
  1: { from: "L", to: "B" },
  2: { from: "B", to: "R" },
  3: { from: "L", to: "R" },
  4: { from: "R", to: "T" },
  6: { from: "B", to: "T" },
  7: { from: "L", to: "T" },
  8: { from: "T", to: "L" },
  9: { from: "T", to: "B" },
  11: { from: "T", to: "R" },
  12: { from: "R", to: "L" },
  13: { from: "R", to: "B" },
  14: { from: "B", to: "L" },
};

function tileHash(seed) {
  const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return v - Math.floor(v);
}

function edgePoint(cx, cy, side) {
  if (side === "T") return { x: cx + 0.5, z: cy };
  if (side === "R") return { x: cx + 1, z: cy + 0.5 };
  if (side === "B") return { x: cx + 0.5, z: cy + 1 };
  return { x: cx, z: cy + 0.5 };
}

function pointKey(pt) {
  return `${Math.round(pt.x * 2)},${Math.round(pt.z * 2)}`;
}

function extractContourLoops(grid, predicate) {
  const w = grid.width;
  const h = grid.height;

  const vertexFilled = (vx, vy) => {
    for (let dy = -1; dy <= 0; dy++) {
      for (let dx = -1; dx <= 0; dx++) {
        const tile = grid.getTile(vx + dx, vy + dy);
        if (tile && predicate(tile)) return 1;
      }
    }
    return 0;
  };

  const verts = Array.from({ length: h + 1 }, (_, vy) =>
    Array.from({ length: w + 1 }, (_, vx) => vertexFilled(vx, vy)),
  );

  const adjacency = new Map();
  const addSegment = (p1, p2) => {
    const k1 = pointKey(p1);
    const k2 = pointKey(p2);
    if (k1 === k2) return;
    if (!adjacency.has(k1)) adjacency.set(k1, []);
    adjacency.get(k1).push({ from: p1, to: p2, toKey: k2, used: false });
  };

  for (let cy = 0; cy < h; cy++) {
    for (let cx = 0; cx < w; cx++) {
      const tl = verts[cy][cx];
      const tr = verts[cy][cx + 1];
      const br = verts[cy + 1][cx + 1];
      const bl = verts[cy + 1][cx];
      const mask = (tl << 3) | (tr << 2) | (br << 1) | bl;

      if (mask === 0 || mask === 15) continue;

      if (mask === 5) {
        addSegment(edgePoint(cx, cy, "L"), edgePoint(cx, cy, "T"));
        addSegment(edgePoint(cx, cy, "R"), edgePoint(cx, cy, "B"));
        continue;
      }
      if (mask === 10) {
        addSegment(edgePoint(cx, cy, "T"), edgePoint(cx, cy, "R"));
        addSegment(edgePoint(cx, cy, "B"), edgePoint(cx, cy, "L"));
        continue;
      }

      const seg = MS_SEGMENTS[mask];
      if (seg) {
        addSegment(edgePoint(cx, cy, seg.from), edgePoint(cx, cy, seg.to));
      }
    }
  }

  const loops = [];
  for (const edges of adjacency.values()) {
    for (const startEdge of edges) {
      if (startEdge.used) continue;

      const loop = [];
      let edge = startEdge;
      while (edge && !edge.used) {
        edge.used = true;
        loop.push(edge.from);
        const nextList = adjacency.get(edge.toKey) || [];
        edge = nextList.find((candidate) => !candidate.used) || null;
      }

      if (loop.length >= 3) {
        loops.push(loop);
      }
    }
  }

  return loops;
}

function smoothLoopChaikin(points, iterations = 2) {
  let cur = points;
  for (let iter = 0; iter < iterations; iter++) {
    const next = [];
    const n = cur.length;
    for (let i = 0; i < n; i++) {
      const a = cur[i];
      const b = cur[(i + 1) % n];
      next.push(
        { x: a.x * 0.75 + b.x * 0.25, z: a.z * 0.75 + b.z * 0.25 },
        { x: a.x * 0.25 + b.x * 0.75, z: a.z * 0.25 + b.z * 0.75 },
      );
    }
    cur = next;
  }
  return cur;
}

function loopArea(points) {
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    sum += a.x * -b.z - b.x * -a.z;
  }
  return sum / 2;
}

function buildLayerMesh(grid, predicate, height, color, roughness, y) {
  const loops = extractContourLoops(grid, predicate).map((loop) =>
    smoothLoopChaikin(loop, 2),
  );
  if (loops.length === 0) return null;

  loops.sort((a, b) => Math.abs(loopArea(b)) - Math.abs(loopArea(a)));

  const outer = loops[0];
  if (loopArea(outer) < 0) outer.reverse();

  const shape = new THREE.Shape();
  shape.moveTo(outer[0].x, -outer[0].z);
  for (let i = 1; i < outer.length; i++) {
    shape.lineTo(outer[i].x, -outer[i].z);
  }
  shape.closePath();

  for (let k = 1; k < loops.length; k++) {
    const holePts = loops[k];
    if (loopArea(holePts) > 0) holePts.reverse();
    const hole = new THREE.Path();
    hole.moveTo(holePts[0].x, -holePts[0].z);
    for (let i = 1; i < holePts.length; i++) {
      hole.lineTo(holePts[i].x, -holePts[i].z);
    }
    hole.closePath();
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: false,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -height / 2, 0);

  const mat = new THREE.MeshStandardMaterial({ color, roughness });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = y;
  return mesh;
}

export function buildIslandTerrain(scene, grid) {
  const rockMesh = buildLayerMesh(
    grid,
    (t) => t.isLand,
    1.55,
    0x768394,
    0.95,
    -0.92,
  );
  if (rockMesh) {
    rockMesh.material.polygonOffset = true;
    rockMesh.material.polygonOffsetFactor = 1;
    rockMesh.material.polygonOffsetUnits = 1;
  }

  const beachMesh = buildLayerMesh(
    grid,
    (t) => t.isLand,
    0.36,
    0xede0a6,
    0.95,
    0.04,
  );
  if (beachMesh) {
    beachMesh.receiveShadow = true;
    beachMesh.castShadow = true;
  }

  const grassMesh = buildLayerMesh(
    grid,
    (t) => t.isLand && !t.isBeach,
    0.4,
    0x7ea862,
    0.94,
    0.05,
  );
  if (grassMesh) {
    grassMesh.receiveShadow = true;
    grassMesh.castShadow = true;
  }

  for (const mesh of [rockMesh, beachMesh, grassMesh]) {
    if (mesh) scene.add(mesh);
  }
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

  const depositMaterials = {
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

      const mat = depositMaterials[tile.deposit];
      if (!mat) continue;

      const cluster = new THREE.Group();

      if (tile.deposit === "oil") {
        const puddleCount = tileHash(x * 13 + y * 29) > 0.45 ? 3 : 2;
        for (let i = 0; i < puddleCount; i++) {
          const h1 = tileHash(x * 37 + y * 71 + i * 17);
          const h2 = tileHash(x * 53 + y * 19 + i * 31);
          const h3 = tileHash(x * 89 + y * 43 + i * 11);

          const ox = 0.28 + h1 * 0.44;
          const oz = 0.28 + h2 * 0.44;
          const scale = 0.72 + h3 * 0.55;

          const rim = new THREE.Mesh(oilRimGeo, depositMaterials.oilRim);
          rim.position.set(x + ox, 0.255, y + oz);
          rim.scale.set(scale, 1, scale * (0.82 + h1 * 0.28));
          rim.rotation.y = h3 * Math.PI * 2;
          rim.receiveShadow = true;
          cluster.add(rim);

          const puddle = new THREE.Mesh(oilPuddleGeo, mat);
          puddle.position.set(x + ox, 0.258, y + oz);
          puddle.scale.set(scale, 1, scale * (0.82 + h1 * 0.28));
          puddle.rotation.y = h3 * Math.PI * 2;
          puddle.receiveShadow = true;
          cluster.add(puddle);
        }

        scene.add(cluster);
        depositGroups.set(`${x},${y}`, cluster);
        continue;
      }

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

      scene.add(cluster);
      depositGroups.set(`${x},${y}`, cluster);
    }
  }

  return depositGroups;
}


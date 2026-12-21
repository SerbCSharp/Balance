const DEPOSIT_SPECS = [
  {
    deposit: "iron",
    count: 5,
    minDistR: 0.36,
    maxDistR: 0.8,
    firstMaxR: 0.52,
    baseLen: 4,
    seedBase: 100,
  },
  {
    deposit: "sulfur",
    count: 2,
    minDistR: 0.54,
    maxDistR: 0.8,
    baseLen: 3,
    seedBase: 200,
  },
  {
    deposit: "coal",
    count: 3,
    minDistR: 0.46,
    maxDistR: 0.82,
    baseLen: 4,
    seedBase: 300,
  },
  {
    deposit: "oil",
    count: 3,
    minDistR: 0.42,
    maxDistR: 0.84,
    baseLen: 3,
    seedBase: 400,
  },
  {
    deposit: "uranium",
    count: 2,
    minDistR: 0.48,
    maxDistR: 0.84,
    baseLen: 3,
    seedBase: 500,
  },
  {
    deposit: "lithium",
    count: 2,
    minDistR: 0.44,
    maxDistR: 0.84,
    baseLen: 3,
    seedBase: 600,
  },
];

export function seededRand(seed) {
  const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return v - Math.floor(v);
}

function pickInlandSpot(grid, mapSeed, idx, minDist, maxDist) {
  const cx = grid.width / 2;
  const cy = grid.height / 2;
  let best = { x: Math.floor(cx), y: Math.floor(cy) };
  let bestScore = Infinity;

  for (let attempt = 0; attempt < 24; attempt++) {
    const angle =
      seededRand(mapSeed * 31 + idx * 17 + attempt * 13) * Math.PI * 2 +
      idx * 1.3;
    const dist =
      minDist +
      seededRand(mapSeed * 59 + idx * 23 + attempt * 7) * (maxDist - minDist);
    const x = Math.max(
      2,
      Math.min(grid.width - 3, Math.round(cx + Math.cos(angle) * dist)),
    );
    const y = Math.max(
      2,
      Math.min(grid.height - 3, Math.round(cy + Math.sin(angle) * dist)),
    );
    const tile = grid.getTile(x, y);
    if (tile && tile.isLand && !tile.isBeach && !tile.deposit) {
      return { x, y };
    }
    if (tile && tile.isLand && dist < bestScore) {
      best = { x, y };
      bestScore = dist;
    }
  }
  return best;
}

function paintFertileStrip(
  grid,
  mapSeed,
  centerX,
  centerY,
  length,
  seedOffset,
) {
  const dirs = [
    { dx: 1, dy: 0, px: 0, py: 1 },
    { dx: 0, dy: 1, px: 1, py: 0 },
  ];
  const dir =
    dirs[Math.floor(seededRand(mapSeed * 19 + seedOffset) * dirs.length)];
  const sideSign = seededRand(mapSeed * 37 + seedOffset) > 0.5 ? 1 : -1;
  const halfLen = Math.floor(length / 2);

  for (let step = -halfLen; step < length - halfLen; step++) {
    const bx = centerX + dir.dx * step;
    const by = centerY + dir.dy * step;

    for (let w = 0; w < 2; w++) {
      const tx = bx + dir.px * w * sideSign;
      const ty = by + dir.py * w * sideSign;
      const tile = grid.getTile(tx, ty);
      if (!tile || !tile.isLand || tile.isBeach || tile.deposit) continue;

      tile.deposit = "fertile";
      tile.isForest = false;
    }
  }
}

function hasForeignOreNearby(grid, tx, ty, veinKeys) {
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if (dx === 0 && dy === 0) continue;
      const nx = tx + dx;
      const ny = ty + dy;
      if (veinKeys.has(`${nx},${ny}`)) continue;
      const t = grid.getTile(nx, ny);
      if (t && t.deposit && t.deposit !== "fertile") {
        return true;
      }
    }
  }
  return false;
}

function paintOreVein(
  grid,
  mapSeed,
  deposit,
  startX,
  startY,
  length,
  seedOffset,
) {
  const veinKeys = new Set();
  const canPlaceOre = (tx, ty) => {
    const tile = grid.getTile(tx, ty);
    if (!tile || !tile.isLand || tile.isBeach) return false;
    if (tile.deposit && tile.deposit !== "fertile") return false;
    if (veinKeys.has(`${tx},${ty}`)) return false;
    if (hasForeignOreNearby(grid, tx, ty, veinKeys)) return false;

    let adjacentOwn = 0;
    for (const n of grid.getNeighbors(tx, ty)) {
      if (veinKeys.has(`${n.x},${n.y}`)) adjacentOwn++;
    }
    return veinKeys.size === 0 || adjacentOwn === 1;
  };

  if (!canPlaceOre(startX, startY)) return;

  let curX = startX;
  let curY = startY;
  const dirs = [
    { dx: 1, dy: 0 },
    { dx: 0, dy: 1 },
    { dx: -1, dy: 0 },
    { dx: 0, dy: -1 },
  ];
  const turnOffsets = Array.of(0, 1, 3);
  let dirIdx = Math.floor(seededRand(mapSeed * 17 + seedOffset) * 4);

  for (let step = 0; step < length; step++) {
    const tile = grid.getTile(curX, curY);
    tile.deposit = deposit;
    tile.isForest = false;
    veinKeys.add(`${curX},${curY}`);

    const turnRoll = seededRand(mapSeed * 29 + seedOffset * 13 + step * 37);
    if (turnRoll > 0.62) {
      dirIdx = (dirIdx + (turnRoll > 0.81 ? 1 : 3)) % 4;
    }

    let moved = false;
    for (const turn of turnOffsets) {
      const nextIdx = (dirIdx + turn) % 4;
      const d = dirs[nextIdx];
      const nx = curX + d.dx;
      const ny = curY + d.dy;
      if (canPlaceOre(nx, ny)) {
        curX = nx;
        curY = ny;
        dirIdx = nextIdx;
        moved = true;
        break;
      }
    }
    if (!moved) break;
  }
}

export function paintNaturalResources(grid, mapSeed, maxR) {
  for (let y = 0; y < grid.height; y++) {
    for (let x = 0; x < grid.width; x++) {
      const t = grid.tiles[y][x];
      t.deposit = null;
      const groveWave =
        Math.sin(x * 0.35 + mapSeed * 0.7) *
          Math.cos(y * 0.35 - mapSeed * 0.4) +
        Math.sin((x + y) * 0.22 + mapSeed) * 0.6;
      t.isForest = t.isLand && !t.isBeach && groveWave > 0.25;
    }
  }

  for (let i = 0; i < 3; i++) {
    const p = pickInlandSpot(grid, mapSeed, i + 1, maxR * 0.28, maxR * 0.68);
    const len = 6 + Math.floor(seededRand(mapSeed * 23 + i * 17) * 3);
    paintFertileStrip(grid, mapSeed, p.x, p.y, len, 50 + i);
  }

  for (const spec of DEPOSIT_SPECS) {
    for (let i = 0; i < spec.count; i++) {
      const upperR = i === 0 && spec.firstMaxR ? spec.firstMaxR : spec.maxDistR;
      const p = pickInlandSpot(
        grid,
        mapSeed,
        i + spec.seedBase / 10,
        maxR * spec.minDistR,
        maxR * upperR,
      );
      const len =
        spec.baseLen +
        Math.floor(seededRand(mapSeed * 43 + spec.seedBase + i * 11) * 2);
      paintOreVein(
        grid,
        mapSeed,
        spec.deposit,
        p.x,
        p.y,
        len,
        spec.seedBase + i,
      );
    }
  }
}

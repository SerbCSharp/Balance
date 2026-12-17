function rand(seed) {
  const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return v - Math.floor(v);
}

function getMaxRadius(grid) {
  return Math.min(grid.width, grid.height) * 0.415;
}

function generateIslandShape(grid, mapSeed) {
  const cx = (grid.width - 1) / 2;
  const cy = (grid.height - 1) / 2;
  const maxR = getMaxRadius(grid);

  const p1 = rand(mapSeed * 13 + 3) * Math.PI * 2;
  const p2 = rand(mapSeed * 29 + 7) * Math.PI * 2;
  const p3 = rand(mapSeed * 47 + 11) * Math.PI * 2;

  const coves = [0, 1].map((idx) => {
    const a =
      rand(mapSeed * 67 + idx * 19) * Math.PI * 2 + idx * Math.PI * 0.85;
    const dist = maxR * (0.88 + rand(mapSeed * 73 + idx * 23) * 0.14);
    return {
      x: cx + Math.cos(a) * dist,
      y: cy + Math.sin(a) * dist,
      r: 3.4 + rand(mapSeed * 89 + idx * 31) * 1.4,
    };
  });

  for (let y = 0; y < grid.height; y++) {
    for (let x = 0; x < grid.width; x++) {
      const tile = grid.tiles[y][x];
      if (x === 0 || x === grid.width - 1 || y === 0 || y === grid.height - 1) {
        tile.isLand = false;
        continue;
      }

      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);

      const coastRadius =
        maxR *
        (0.92 +
          0.1 * Math.sin(angle * 2 + p1) +
          0.075 * Math.cos(angle * 3 + p2) +
          0.045 * Math.sin(angle * 5 + p3));

      let isLand = dist <= coastRadius;
      for (const cove of coves) {
        if (Math.hypot(x - cove.x, y - cove.y) <= cove.r) {
          isLand = false;
        }
      }

      if (dist <= 6.5) isLand = true;
      tile.isLand = isLand;
    }
  }

  // Оставляем только связный массив суши от центра
  const startX = Math.floor(cx);
  const startY = Math.floor(cy);
  const visited = new Set([`${startX},${startY}`]);
  const queue = [{ x: startX, y: startY }];

  while (queue.length > 0) {
    const cur = queue.shift();
    for (const n of grid.getNeighbors(cur.x, cur.y)) {
      const key = `${n.x},${n.y}`;
      if (!n.isLand || visited.has(key)) continue;
      visited.add(key);
      queue.push({ x: n.x, y: n.y });
    }
  }

  for (let y = 0; y < grid.height; y++) {
    for (let x = 0; x < grid.width; x++) {
      const tile = grid.tiles[y][x];
      if (tile.isLand && !visited.has(`${x},${y}`)) {
        tile.isLand = false;
      }
    }
  }

  for (let y = 0; y < grid.height; y++) {
    for (let x = 0; x < grid.width; x++) {
      const tile = grid.tiles[y][x];
      if (!tile.isLand) {
        tile.isBeach = false;
        continue;
      }
      tile.isBeach = grid.getNeighbors(x, y).some((n) => !n.isLand);
    }
  }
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
  const dir = dirs[Math.floor(rand(mapSeed * 19 + seedOffset) * dirs.length)];
  const sideSign = rand(mapSeed * 37 + seedOffset) > 0.5 ? 1 : -1;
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
  // Порядок по часовой стрелке: Вправо, Вниз, Влево, Вверх
  const dirs = [
    { dx: 1, dy: 0 },
    { dx: 0, dy: 1 },
    { dx: -1, dy: 0 },
    { dx: 0, dy: -1 },
  ];
  const turnOffsets = Array.of(0, 1, 3);
  let dirIdx = Math.floor(rand(mapSeed * 17 + seedOffset) * 4);

  for (let step = 0; step < length; step++) {
    const tile = grid.getTile(curX, curY);
    tile.deposit = deposit;
    tile.isForest = false;
    veinKeys.add(`${curX},${curY}`);

    const turnRoll = rand(mapSeed * 29 + seedOffset * 13 + step * 37);
    if (turnRoll > 0.62) {
      dirIdx = (dirIdx + (turnRoll > 0.81 ? 1 : 3)) % 4;
    }

    let moved = false;
    // Пробуем только прямо, направо или налево (без разворота на 180°)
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

function pickInlandSpot(grid, mapSeed, idx, minDist, maxDist) {
  const cx = grid.width / 2;
  const cy = grid.height / 2;
  let best = { x: Math.floor(cx), y: Math.floor(cy) };
  let bestScore = Infinity;

  for (let attempt = 0; attempt < 24; attempt++) {
    const angle =
      rand(mapSeed * 31 + idx * 17 + attempt * 13) * Math.PI * 2 + idx * 1.3;
    const dist =
      minDist +
      rand(mapSeed * 59 + idx * 23 + attempt * 7) * (maxDist - minDist);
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

export function generateIslandZones(grid, mapSeed = 1) {
  generateIslandShape(grid, mapSeed);

  const maxR = getMaxRadius(grid);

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
    const len = 6 + Math.floor(rand(mapSeed * 23 + i * 17) * 3);
    paintFertileStrip(grid, mapSeed, p.x, p.y, len, 50 + i);
  }
  for (let i = 0; i < 5; i++) {
    const p = pickInlandSpot(
      grid,
      mapSeed,
      i + 10,
      maxR * 0.36,
      i === 0 ? maxR * 0.52 : maxR * 0.8,
    );
    const len = 4 + Math.floor(rand(mapSeed * 43 + i * 11) * 2);
    paintOreVein(grid, mapSeed, "iron", p.x, p.y, len, 100 + i);
  }
  for (let i = 0; i < 2; i++) {
    const p = pickInlandSpot(grid, mapSeed, i + 20, maxR * 0.54, maxR * 0.8);
    const len = 3 + Math.floor(rand(mapSeed * 61 + i * 19) * 2);
    paintOreVein(grid, mapSeed, "sulfur", p.x, p.y, len, 200 + i);
  }
  for (let i = 0; i < 3; i++) {
    const p = pickInlandSpot(grid, mapSeed, i + 30, maxR * 0.46, maxR * 0.82);
    const len = 4 + Math.floor(rand(mapSeed * 79 + i * 23) * 2);
    paintOreVein(grid, mapSeed, "coal", p.x, p.y, len, 300 + i);
  }
  for (let i = 0; i < 3; i++) {
    const p = pickInlandSpot(grid, mapSeed, i + 40, maxR * 0.42, maxR * 0.84);
    const len = 3 + Math.floor(rand(mapSeed * 97 + i * 29) * 2);
    paintOreVein(grid, mapSeed, "oil", p.x, p.y, len, 400 + i);
  }
  for (let i = 0; i < 2; i++) {
    const p = pickInlandSpot(grid, mapSeed, i + 50, maxR * 0.48, maxR * 0.84);
    const len = 3 + Math.floor(rand(mapSeed * 113 + i * 31) * 2);
    paintOreVein(grid, mapSeed, "uranium", p.x, p.y, len, 500 + i);
  }
  for (let i = 0; i < 2; i++) {
    const p = pickInlandSpot(grid, mapSeed, i + 60, maxR * 0.44, maxR * 0.84);
    const len = 3 + Math.floor(rand(mapSeed * 131 + i * 37) * 2);
    paintOreVein(grid, mapSeed, "lithium", p.x, p.y, len, 600 + i);
  }
}

import {
  seededRand,
  paintNaturalResources,
} from "./naturalResourcePainter.js";

function getMaxRadius(grid) {
  return Math.min(grid.width, grid.height) * 0.415;
}

function generateIslandShape(grid, mapSeed) {
  const cx = (grid.width - 1) / 2;
  const cy = (grid.height - 1) / 2;
  const maxR = getMaxRadius(grid);

  const p1 = seededRand(mapSeed * 13 + 3) * Math.PI * 2;
  const p2 = seededRand(mapSeed * 29 + 7) * Math.PI * 2;
  const p3 = seededRand(mapSeed * 47 + 11) * Math.PI * 2;

  const coves = [0, 1].map((idx) => {
    const a =
      seededRand(mapSeed * 67 + idx * 19) * Math.PI * 2 + idx * Math.PI * 0.85;
    const dist = maxR * (0.88 + seededRand(mapSeed * 73 + idx * 23) * 0.14);
    return {
      x: cx + Math.cos(a) * dist,
      y: cy + Math.sin(a) * dist,
      r: 3.4 + seededRand(mapSeed * 89 + idx * 31) * 1.4,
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

export function generateIslandZones(grid, mapSeed = 1) {
  generateIslandShape(grid, mapSeed);
  paintNaturalResources(grid, mapSeed, getMaxRadius(grid));
}

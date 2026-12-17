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

function edgePoint(cx, cy, side) {
  if (side === "T") return { x: cx + 0.5, z: cy };
  if (side === "R") return { x: cx + 1, z: cy + 0.5 };
  if (side === "B") return { x: cx + 0.5, z: cy + 1 };
  return { x: cx, z: cy + 0.5 };
}

function pointKey(pt) {
  return `${Math.round(pt.x * 2)},${Math.round(pt.z * 2)}`;
}

export function extractContourLoops(grid, predicate) {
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

export function smoothLoopChaikin(points, iterations = 2) {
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

export function loopArea(points) {
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    sum += a.x * -b.z - b.x * -a.z;
  }
  return sum / 2;
}

export function getSmoothedCoastLoops(grid) {
  return extractContourLoops(grid, (t) => t.isLand).map((loop) =>
    smoothLoopChaikin(loop, 2),
  );
}

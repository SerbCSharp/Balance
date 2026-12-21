export function findNearestWithinRadius(
  candidates,
  originX,
  originY,
  getRadius,
  predicate = null,
) {
  let best = null;
  let bestDist = Infinity;

  for (const item of candidates) {
    if (predicate && !predicate(item)) continue;
    const radius = typeof getRadius === "function" ? getRadius(item) : getRadius;
    if (!radius || radius <= 0) continue;

    const dist = Math.hypot(item.x - originX, item.y - originY);
    if (dist <= radius && dist < bestDist) {
      best = item;
      bestDist = dist;
    }
  }

  return best ? { item: best, dist: bestDist } : null;
}

export function findNearestToFootprint(
  candidates,
  footprintTiles,
  getRadius,
  predicate = null,
) {
  let best = null;

  for (const pt of footprintTiles) {
    const hit = findNearestWithinRadius(
      candidates,
      pt.x,
      pt.y,
      getRadius,
      predicate,
    );
    if (hit && (!best || hit.dist < best.dist)) {
      best = { ...hit, anchor: pt };
    }
  }

  return best;
}

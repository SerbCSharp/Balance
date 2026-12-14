const PIER_DIRS = [
  { dx: 0, dy: 1, rot: 0 }, // Юг (+Z)
  { dx: -1, dy: 0, rot: 1 }, // Запад (-X)
  { dx: 0, dy: -1, rot: 2 }, // Север (-Z)
  { dx: 1, dy: 0, rot: 3 }, // Восток (+X)
];

const DEPOSIT_REQUIREMENT_LABELS = {
  iron: "железной жиле",
  sulfur: "серной жиле",
  coal: "угольной жиле",
  oil: "нефтяной жиле",
  uranium: "урановой жиле",
  lithium: "литиевой жиле",
};

export function isValidPierOrientation(grid, x, y, rot) {
  const dir = PIER_DIRS[((rot % 4) + 4) % 4];
  const { dx, dy } = dir;
  const rx = -dy;
  const ry = dx;

  const isLand = (tx, ty) => Boolean(grid.getTile(tx, ty)?.isLand);

  if (!isLand(x - dx, y - dy)) return false;
  if (!isLand(x + rx, y + ry) || !isLand(x - rx, y - ry)) return false;

  for (let step = 1; step <= 2; step++) {
    for (const side of [-1, 0, 1]) {
      if (isLand(x + dx * step + rx * side, y + dy * step + ry * side)) {
        return false;
      }
    }
  }

  return true;
}

export function getBeachSeaRotation(grid, x, y) {
  let bestRot = 0;
  let bestScore = -1;

  for (const { dx, dy, rot } of PIER_DIRS) {
    const t1 = grid.getTile(x + dx, y + dy);
    if (t1?.isLand) continue;

    const t2 = grid.getTile(x + dx * 2, y + dy * 2);
    const right = grid.getTile(x + dx - dy, y + dy + dx);
    const left = grid.getTile(x + dx + dy, y + dy - dx);

    let score = 2;
    if (isValidPierOrientation(grid, x, y, rot)) score += 10;
    if (!t2?.isLand) score += 3;
    if (!right?.isLand) score += 1;
    if (!left?.isLand) score += 1;

    if (score > bestScore) {
      bestScore = score;
      bestRot = rot;
    }
  }

  return bestRot;
}

export function resolveBuildingRotation(grid, buildingCfg, x, y, rotation = 0) {
  if (buildingCfg?.requiresBeach) {
    return getBeachSeaRotation(grid, x, y);
  }
  return ((rotation % 4) + 4) % 4;
}

export function hasOpenWaterForPier(grid, x, y) {
  const rot = getBeachSeaRotation(grid, x, y);
  return isValidPierOrientation(grid, x, y, rot);
}

export function checkBuildingTilePlacement(grid, buildingCfg, x, y) {
  if (!buildingCfg) {
    return { ok: false, error: "Неизвестный тип здания" };
  }

  const tile = grid.getTile(x, y);
  if (!tile || !grid.isTileEmpty(x, y)) {
    return { ok: false, error: "Клетка уже занята" };
  }

  if (buildingCfg.requiresBeach && !tile.isBeach) {
    return {
      ok: false,
      error: "Это здание можно построить только на песчаном берегу (пляже)",
    };
  }

  if (buildingCfg.requiresBeach && !hasOpenWaterForPier(grid, x, y)) {
    return {
      ok: false,
      error: "Неровный берег — выберите более прямой пляж с чистой водой",
    };
  }

  if (
    buildingCfg.requiresDeposit &&
    tile.deposit !== buildingCfg.requiresDeposit
  ) {
    const label =
      DEPOSIT_REQUIREMENT_LABELS[buildingCfg.requiresDeposit] ||
      buildingCfg.requiresDeposit;
    return { ok: false, error: `Строится только на ${label}` };
  }

  return { ok: true, buildingCfg, tile };
}


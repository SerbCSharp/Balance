import { t, getDepositName } from "../../infrastructure/i18n.js";

const PIER_DIRS = [
  { dx: 0, dy: 1, rot: 0 }, // Юг (+Z)
  { dx: -1, dy: 0, rot: 1 }, // Запад (-X)
  { dx: 0, dy: -1, rot: 2 }, // Север (-Z)
  { dx: 1, dy: 0, rot: 3 }, // Восток (+X)
];

export function isValidPierOrientation(grid, x, y, rot) {
  const dir = PIER_DIRS[((rot % 4) + 4) % 4];
  const { dx, dy } = dir;
  // Локальная ось +X пирса (сторона швартовки корабля) в мировых координатах сетки
  const rx = dy;
  const ry = -dx;

  const isLand = (tx, ty) => Boolean(grid.getTile(tx, ty)?.isLand);

  // Позади пирса должна быть суша
  if (!isLand(x - dx, y - dy)) return false;

  // Сам свайный пирс занимает 2 тайла воды прямо перед берегом (side = 0, step = 1..2)
  for (let step = 1; step <= 2; step++) {
    if (isLand(x + dx * step, y + dy * step)) {
      return false;
    }
  }

  // Акватория справа от пирса (side = 1..2, step = 1..4): запас под корпус корабля и сглаженный откос пляжа
  for (let step = 1; step <= 4; step++) {
    for (let side = 1; side <= 2; side++) {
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

    const rx = dy;
    const ry = -dx;
    const t2 = grid.getTile(x + dx * 2, y + dy * 2);
    const shipSide = grid.getTile(x + dx + rx, y + dy + ry);
    const otherSide = grid.getTile(x + dx - rx, y + dy - ry);

    let score = 2;
    if (isValidPierOrientation(grid, x, y, rot)) score += 10;
    if (!t2?.isLand) score += 3;
    if (!shipSide?.isLand) score += 2;
    if (!otherSide?.isLand) score += 1;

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
    return { ok: false, error: t("errUnknownBuilding") };
  }

  const tile = grid.getTile(x, y);
  if (!tile || !grid.isTileEmpty(x, y)) {
    return { ok: false, error: t("errTileOccupied") };
  }

  if (buildingCfg.requiresBeach && !tile.isBeach) {
    return {
      ok: false,
      error: t("errNeedBeach"),
    };
  }

  if (buildingCfg.requiresBeach && !hasOpenWaterForPier(grid, x, y)) {
    return {
      ok: false,
      error: t("errBadCoast"),
    };
  }

  if (
    buildingCfg.requiresDeposit &&
    tile.deposit !== buildingCfg.requiresDeposit
  ) {
    const label = getDepositName(buildingCfg.requiresDeposit, true);
    return {
      ok: false,
      error: t("errNeedDepositPlace", { name: label.toLowerCase() }),
    };
  }

  return { ok: true, buildingCfg, tile };
}

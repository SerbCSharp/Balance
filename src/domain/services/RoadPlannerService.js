import { checkRoadPlacement } from "./roadPlacementRules.js";

export class RoadPlannerService {
  static computeLShapedPath(startX, startY, endX, endY, primaryAxis = null) {
    const path = [{ x: startX, y: startY }];
    if (startX === endX && startY === endY) return path;

    const axis =
      primaryAxis ||
      (Math.abs(endX - startX) >= Math.abs(endY - startY) ? "x" : "y");

    let cx = startX;
    let cy = startY;

    const stepX = () => {
      const dir = Math.sign(endX - cx);
      while (cx !== endX) {
        cx += dir;
        path.push({ x: cx, y: cy });
      }
    };

    const stepY = () => {
      const dir = Math.sign(endY - cy);
      while (cy !== endY) {
        cy += dir;
        path.push({ x: cx, y: cy });
      }
    };

    if (axis === "x") {
      stepX();
      stepY();
    } else {
      stepY();
      stepX();
    }

    return path;
  }

  static buildDragPlan(gameState, roadType, dragState) {
    if (!dragState || !roadType) {
      return { items: [], totalCost: {}, validCount: 0, affordableCount: 0 };
    }

    const roadCfg = gameState.balanceConfig.roads[roadType];
    const unitCost = roadCfg?.buildCost || {};
    const rawPath = this.computeLShapedPath(
      dragState.startX,
      dragState.startY,
      dragState.endX,
      dragState.endY,
      dragState.primaryAxis,
    );

    const tempRes = { ...gameState.storage.resources };
    const totalCost = {};
    let validCount = 0;
    let affordableCount = 0;

    const items = rawPath.map((pt) => {
      const check = checkRoadPlacement(
        gameState.grid,
        gameState.balanceConfig.roads,
        gameState.unlockedRoads,
        roadType,
        pt.x,
        pt.y,
      );
      if (!check.ok) {
        return { x: pt.x, y: pt.y, roadType, valid: false };
      }

      validCount++;
      for (const [res, qty] of Object.entries(unitCost)) {
        totalCost[res] = (totalCost[res] || 0) + qty;
      }

      let canPayThisTile = true;
      for (const [res, qty] of Object.entries(unitCost)) {
        if ((tempRes[res] || 0) < qty) {
          canPayThisTile = false;
          break;
        }
      }

      if (canPayThisTile) {
        for (const [res, qty] of Object.entries(unitCost)) {
          tempRes[res] = (tempRes[res] || 0) - qty;
        }
        affordableCount++;
      }

      return { x: pt.x, y: pt.y, roadType, valid: canPayThisTile };
    });

    return { items, totalCost, validCount, affordableCount };
  }
}

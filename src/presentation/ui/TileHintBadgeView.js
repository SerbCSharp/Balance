import { BaseView } from "./BaseView.js";
import {
  CLUSTER_BONUS,
  FERTILIZER_BONUS,
} from "../../domain/services/clusterRules.js";
import {
  t,
  getDepositName,
  getBuildingName,
  getRoadName,
} from "../../infrastructure/i18n.js";

export class TileHintBadgeView extends BaseView {
  constructor(rootContainer = document.body) {
    super("div", "tile-hint-badge", "hidden");
    this.mount(rootContainer);
  }

  update(gameState, hoverTile, screenPos, currentTool) {
    if (!hoverTile || !screenPos) {
      this.hide();
      return;
    }

    const tile = gameState.grid.getTile(hoverTile.x, hoverTile.y);
    if (!tile) {
      this.hide();
      return;
    }

    if (currentTool?.mode === "DEMOLISH") {
      if (tile.buildingId) {
        const b = gameState.buildings.get(tile.buildingId);
        const name = b
          ? getBuildingName(b.type, b.config.name)
          : tile.buildingId;
        this.#showBadge(screenPos, `🗑️ ${t("demolishTarget", { name })}`, {
          warn: true,
        });
        return;
      }
      if (tile.roadType) {
        const roadCfg = gameState.balanceConfig.roads[tile.roadType];
        const name = getRoadName(tile.roadType, roadCfg?.name || tile.roadType);
        this.#showBadge(screenPos, `🗑️ ${t("demolishTarget", { name })}`, {
          warn: true,
        });
        return;
      }
      this.hide();
      return;
    }

    const movingId =
      currentTool?.mode === "MOVE" ? currentTool.movingBuildingId : null;
    const isMovingSelf = movingId && tile.buildingId === movingId;

    if ((tile.buildingId && !isMovingSelf) || tile.roadType) {
      this.hide();
      return;
    }

    const info = this.#resolveHint(gameState, tile, currentTool);
    if (!info) {
      this.hide();
      return;
    }

    this.#showBadge(screenPos, info.text, info);
  }

  #showBadge(screenPos, text, { warn = false, good = false } = {}) {
    this.el.textContent = text;
    this.el.classList.toggle("warn", Boolean(warn));
    this.el.classList.toggle("good", Boolean(good));
    this.el.style.left = `${screenPos.x + 16}px`;
    this.el.style.top = `${screenPos.y + 16}px`;
    this.el.classList.remove("hidden");
  }

  hide() {
    this.el.classList.add("hidden");
  }

  #resolveHint(gameState, tile, tool) {
    if (tool?.mode === "ROAD") return null;

    let buildingType = null;
    let cfg = null;
    let excludeId = null;

    if (tool?.mode === "BUILDING" && tool.id) {
      buildingType = tool.id;
      cfg = gameState.balanceConfig.buildings[buildingType];
    } else if (tool?.mode === "MOVE" && tool.movingBuildingId) {
      const moving = gameState.buildings.get(tool.movingBuildingId);
      if (moving) {
        buildingType = moving.type;
        cfg = moving.config;
        excludeId = moving.id;
      }
    }

    if (cfg && buildingType) {
      const parts = Array.of();
      let good = false;
      let warn = false;

      if (cfg.requiresDeposit) {
        if (tile.deposit === cfg.requiresDeposit) {
          parts.push(getDepositName(cfg.requiresDeposit));
          good = true;
        } else {
          parts.push(
            t("hintNeedDeposit", {
              name: getDepositName(cfg.requiresDeposit).toLowerCase(),
            }),
          );
          warn = true;
        }
      } else if (cfg.preferDeposit || cfg.preferForest) {
        const mult = gameState.grid.getSiteMultiplier(cfg, tile.x, tile.y);
        const zone =
          tile.deposit === "fertile"
            ? t("hintFertile")
            : tile.isForest
              ? t("hintForest")
              : t("hintPlain");
        parts.push(t("hintSiteRate", { zone, mult: mult.toFixed(2) }));
        good = mult > 1;
        warn = mult < 1;
      }

      if (
        !warn &&
        gameState.findNearbySupplier(cfg, tile.x, tile.y, excludeId)
      ) {
        parts.push(
          t("hintSupplier", { pct: Math.round((CLUSTER_BONUS - 1) * 100) }),
        );
        good = true;
      }

      if (!warn) {
        const booster = gameState.findNearbyFertilizerFactory(
          buildingType,
          tile.x,
          tile.y,
          false,
        );
        if (booster) {
          const boostMult = booster.config?.boostMultiplier ?? FERTILIZER_BONUS;
          parts.push(
            t("hintFertilizer", {
              pct: Math.round((boostMult - 1) * 100),
            }),
          );
          good = true;
        }
      }

      return parts.length > 0 ? { text: parts.join(" • "), good, warn } : null;
    }

    if (
      tile.deposit === "iron" ||
      tile.deposit === "sulfur" ||
      tile.deposit === "coal" ||
      tile.deposit === "oil" ||
      tile.deposit === "uranium" ||
      tile.deposit === "lithium"
    ) {
      return { text: getDepositName(tile.deposit) };
    }
    if (tile.deposit === "fertile") {
      return { text: t("hintFertileDefault"), good: true };
    }
    if (tile.isForest) {
      return { text: t("hintForestDefault"), good: true };
    }
    return null;
  }
}

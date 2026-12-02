import { getUpgradeTechForBuilding } from "../domain/config/TechCatalog.js";
import { getResourceName } from "../domain/config/ResourceNames.js";

export class UpgradeBuilding {
  constructor(gameState) {
    this.gameState = gameState;
  }

  _getWarehouseStock() {
    const stock = {};
    const warehouses = this.gameState.grid
      .getAll()
      .filter((b) => b.type === "WAREHOUSE");

    for (const w of warehouses) {
      for (const [res, amt] of Object.entries(w.outputBuffer)) {
        stock[res] = +((stock[res] || 0) + amt).toFixed(2);
      }
    }
    return stock;
  }

  canUpgrade(building) {
    if (!building || building.tier >= 2)
      return { ok: false, reason: "Макс. уровень" };
    const tech = getUpgradeTechForBuilding(building.type);
    if (!tech) return { ok: false, reason: "Не улучшается" };
    if (!this.gameState.unlockedTechs.has(tech.id)) {
      return { ok: false, reason: `Нужна технология: ${tech.name}` };
    }

    const cost = tech.upgradeCost;
    const stock = this._getWarehouseStock();
    for (const [res, amt] of Object.entries(cost)) {
      if ((stock[res] || 0) < amt) {
        return {
          ok: false,
          reason: `На складах не хватает: ${getResourceName(res)}`,
        };
      }
    }

    return { ok: true, tech, cost };
  }

  execute(buildingId) {
    const building = this.gameState.grid
      .getAll()
      .find((b) => b.id === buildingId);
    const check = this.canUpgrade(building);
    if (!check.ok) return false;

    const { tech, cost } = check;
    const warehouses = this.gameState.grid
      .getAll()
      .filter((b) => b.type === "WAREHOUSE");

    for (const [res, needed] of Object.entries(cost)) {
      let left = needed;
      for (const w of warehouses) {
        const take = Math.min(left, w.outputBuffer[res] || 0);
        w.outputBuffer[res] = +(w.outputBuffer[res] - take).toFixed(2);
        left = +(left - take).toFixed(2);
        if (left <= 0) break;
      }
    }

    building.tier = 2;

    const speedMult = tech.bonuses?.cartSpeedMultiplier;
    if (speedMult) {
      for (const c of this.gameState.carriers) {
        if (c.homeBuildingId === building.id) {
          c.speed = +(c.speed * speedMult).toFixed(2);
        }
      }
    }

    return true;
  }
}



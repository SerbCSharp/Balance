import { getUpgradeTechForBuilding } from "../domain/config/TechCatalog.js";
import { getResourceName } from "../domain/config/ResourceNames.js";

export class UpgradeBuilding {
  constructor(gameState) {
    this.gameState = gameState;
  }

  _getMarketStock() {
    const stock = {};
    const markets = this.gameState.grid
      .getAll()
      .filter((b) => b.type === "MARKET");

    for (const m of markets) {
      for (const [res, amt] of Object.entries(m.outputBuffer)) {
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
    if (this.gameState.cityBudget < (cost.money || 0)) {
      return { ok: false, reason: "Не хватает бюджета" };
    }

    const marketStock = this._getMarketStock();
    for (const [res, amt] of Object.entries(cost)) {
      if (res === "money") continue;
      if ((marketStock[res] || 0) < amt) {
        return {
          ok: false,
          reason: `На рынках не хватает: ${getResourceName(res)}`,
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
    this.gameState.cityBudget = +(
      this.gameState.cityBudget - (cost.money || 0)
    ).toFixed(2);

    const markets = this.gameState.grid
      .getAll()
      .filter((b) => b.type === "MARKET");
    for (const [res, needed] of Object.entries(cost)) {
      if (res === "money") continue;
      let left = needed;
      for (const m of markets) {
        const take = Math.min(left, m.outputBuffer[res] || 0);
        m.outputBuffer[res] = +(m.outputBuffer[res] - take).toFixed(2);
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


import { getUpgradeTechForBuilding } from "../domain/config/TechCatalog.js";
import { getResourceName } from "../domain/config/ResourceNames.js";

export class UpgradeBuilding {
  constructor(gameState) {
    this.gameState = gameState;
  }

  canUpgrade(building) {
    if (!building) return { ok: false, reason: "Здание не найдено" };

    const nextTier = building.tier + 1;
    const tech = getUpgradeTechForBuilding(building.type, nextTier);
    if (!tech) return { ok: false, reason: "Макс. уровень" };

    if (!this.gameState.unlockedTechs.has(tech.id)) {
      return { ok: false, reason: `Нужна технология: ${tech.name}` };
    }

    const cost = tech.upgradeCost;
    const stock = this.gameState.getAvailableStock();
    for (const [res, amt] of Object.entries(cost)) {
      if ((stock[res] || 0) < amt) {
        return {
          ok: false,
          reason: `Не хватает: ${getResourceName(res)}`,
        };
      }
    }

    return { ok: true, tech, cost, nextTier };
  }

  execute(buildingId) {
    const building = this.gameState.grid
      .getAll()
      .find((b) => b.id === buildingId);
    const check = this.canUpgrade(building);
    if (!check.ok) return false;

    const { tech, cost, nextTier } = check;
    this.gameState.consumeResources(cost);
    building.tier = nextTier;

    const speedMult = tech.bonuses?.cartSpeedMultiplier;
    if (speedMult) {
      for (const c of this.gameState.carriers) {
        if (c.homeBuildingId === building.id) {
          c.speed = +(c.baseSpeed * speedMult).toFixed(2);
        }
      }
    }

    return true;
  }
}

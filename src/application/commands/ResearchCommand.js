import { EconomyService } from "../../domain/services/EconomyService.js";
import { RESOURCE_NAMES } from "../../domain/config/resources.js";

export class ResearchCommand {
  static getStatus(gameState, techId) {
    const tech = gameState.techTreeConfig[techId];
    if (!tech) return { canResearch: false, reason: "Технология не найдена" };

    if (gameState.unlockedTechs.has(techId)) {
      return { canResearch: false, reason: "Уже изучено" };
    }

    if (gameState.activeResearch) {
      if (gameState.activeResearch.techId === techId) {
        return {
          canResearch: false,
          isResearching: true,
          reason: "Изучается в данный момент",
        };
      }
      return { canResearch: false, reason: "Уже идет другое исследование" };
    }

    // 1. Проверка пререквизитов
    for (const reqTechId of tech.prerequisites || []) {
      if (!gameState.unlockedTechs.has(reqTechId)) {
        const reqName = gameState.techTreeConfig[reqTechId]?.name || reqTechId;
        return { canResearch: false, reason: `Требуется: ${reqName}` };
      }
    }

    const req = tech.requirements || {};

    // 2. Проверка минимального населения
    const economy = new EconomyService();
    const pop = economy.getTotalPopulation(gameState.getBuildingsList());
    if (req.minPopulation && pop < req.minPopulation) {
      return {
        canResearch: false,
        reason: `Нужно населения: ${pop}/${req.minPopulation}`,
      };
    }

    // 3. Проверка практического опыта (producedStats)
    for (const [res, targetQty] of Object.entries(req.producedStats || {})) {
      const currentQty = gameState.totalProduced[res] || 0;
      if (currentQty < targetQty) {
        const resName = RESOURCE_NAMES[res] || res;
        return {
          canResearch: false,
          reason: `Опыт производства (${resName}): ${currentQty}/${targetQty}`,
        };
      }
    }

    // 4. Проверка ресурсов для внедрения (researchCost)
    if (req.researchCost && !gameState.storage.has(req.researchCost)) {
      return { canResearch: false, reason: "Недостаточно ресурсов на складе" };
    }

    return { canResearch: true };
  }

  static start(gameState, techId) {
    const check = this.getStatus(gameState, techId);
    if (!check.canResearch) {
      return { ok: false, error: check.reason };
    }

    const tech = gameState.techTreeConfig[techId];
    const req = tech.requirements || {};

    if (req.researchCost) {
      gameState.storage.consume(req.researchCost);
    }

    const duration = req.researchTime || 10;
    gameState.activeResearch = {
      techId,
      remainingTime: duration,
      totalTime: duration,
    };

    return { ok: true };
  }
}

import { EconomyService } from "../../domain/services/EconomyService.js";

export class ResearchCommand {
  static getStatus(gameState, techId) {
    const tech = gameState.techTreeConfig[techId];
    if (!tech) return { canResearch: false, reasonKey: "errTechNotFound" };

    if (gameState.unlockedTechs.has(techId)) {
      return { canResearch: false, reasonKey: "errAlreadyUnlocked" };
    }

    if (gameState.activeResearch) {
      if (gameState.activeResearch.techId === techId) {
        return {
          canResearch: false,
          isResearching: true,
          reasonKey: "errResearchingNow",
        };
      }
      return { canResearch: false, reasonKey: "errOtherResearch" };
    }

    // 1. Проверка пререквизитов
    for (const reqTechId of tech.prerequisites || []) {
      if (!gameState.unlockedTechs.has(reqTechId)) {
        return {
          canResearch: false,
          reasonKey: "errPrereq",
          prereqTechId: reqTechId,
        };
      }
    }

    const req = tech.requirements || {};

    // 2. Проверка минимального населения указанного класса и выше
    const minEra = req.minPopulationEra || 1;
    const pop = EconomyService.getPopulationAtLeastEra(
      gameState.getBuildingsList(),
      minEra,
    );
    if (req.minPopulation && pop < req.minPopulation) {
      return {
        canResearch: false,
        reasonKey: minEra > 1 ? "errMinPopClass" : "errMinPop",
        minPopulationEra: minEra,
        reasonParams: { cur: pop, req: req.minPopulation },
      };
    }

    // 3. Проверка практического опыта (producedStats)
    for (const [res, targetQty] of Object.entries(req.producedStats || {})) {
      const currentQty = gameState.totalProduced[res] || 0;
      if (currentQty < targetQty) {
        return {
          canResearch: false,
          reasonKey: "errProdExp",
          resourceId: res,
          reasonParams: { cur: currentQty, req: targetQty },
        };
      }
    }

    // 4. Проверка ресурсов для внедрения (researchCost)
    if (req.researchCost && !gameState.storage.has(req.researchCost)) {
      return { canResearch: false, reasonKey: "errNoStorageRes" };
    }

    return { canResearch: true };
  }

  static start(gameState, techId) {
    const check = this.getStatus(gameState, techId);
    if (!check.canResearch) {
      return {
        ok: false,
        errorKey: check.reasonKey,
        reasonParams: check.reasonParams,
        prereqTechId: check.prereqTechId,
        resourceId: check.resourceId,
        minPopulationEra: check.minPopulationEra,
      };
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

import { EconomyService } from "../../domain/services/EconomyService.js";
import { t, getTechName, getResourceName } from "../../infrastructure/i18n.js";

export class ResearchCommand {
  static getStatus(gameState, techId) {
    const tech = gameState.techTreeConfig[techId];
    if (!tech) return { canResearch: false, reason: t("errTechNotFound") };

    if (gameState.unlockedTechs.has(techId)) {
      return { canResearch: false, reason: t("errAlreadyUnlocked") };
    }

    if (gameState.activeResearch) {
      if (gameState.activeResearch.techId === techId) {
        return {
          canResearch: false,
          isResearching: true,
          reason: t("errResearchingNow"),
        };
      }
      return { canResearch: false, reason: t("errOtherResearch") };
    }

    // 1. Проверка пререквизитов
    for (const reqTechId of tech.prerequisites || []) {
      if (!gameState.unlockedTechs.has(reqTechId)) {
        const reqCfg = gameState.techTreeConfig[reqTechId];
        const reqName = getTechName(reqTechId, reqCfg?.name || reqTechId);
        return {
          canResearch: false,
          reason: t("errPrereq", { name: reqName }),
        };
      }
    }

    const req = tech.requirements || {};

    // 2. Проверка минимального населения
    const pop = EconomyService.getTotalPopulation(gameState.getBuildingsList());
    if (req.minPopulation && pop < req.minPopulation) {
      return {
        canResearch: false,
        reason: t("errMinPop", { cur: pop, req: req.minPopulation }),
      };
    }

    // 3. Проверка практического опыта (producedStats)
    for (const [res, targetQty] of Object.entries(req.producedStats || {})) {
      const currentQty = gameState.totalProduced[res] || 0;
      if (currentQty < targetQty) {
        const resName = getResourceName(res);
        return {
          canResearch: false,
          reason: t("errProdExp", {
            res: resName,
            cur: currentQty,
            req: targetQty,
          }),
        };
      }
    }

    // 4. Проверка ресурсов для внедрения (researchCost)
    if (req.researchCost && !gameState.storage.has(req.researchCost)) {
      return { canResearch: false, reason: t("errNoStorageRes") };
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

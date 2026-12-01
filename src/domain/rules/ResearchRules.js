import { TECH_CATALOG, getTechSpec } from "../config/TechCatalog.js";
import { ECONOMY_CONFIG } from "../config/EconomyConfig.js";

export class ResearchRules {
  static canStartTech(gameState, techId) {
    const tech = getTechSpec(techId);
    if (!tech) return { ok: false, reason: "Неизвестная технология" };
    if (gameState.unlockedTechs.has(techId)) {
      return { ok: false, reason: "Уже изучено" };
    }
    if (tech.requiresTech && !gameState.unlockedTechs.has(tech.requiresTech)) {
      const req = getTechSpec(tech.requiresTech);
      return { ok: false, reason: `Требуется: ${req?.name}` };
    }

    const stored = gameState.stats.stored || {};
    for (const res of tech.requiredResources) {
      if ((stored[res] || 0) <= 0) {
        return { ok: false, reason: "Нет производства нужных материалов" };
      }
    }

    const universities = gameState.grid
      .getAll()
      .filter((b) => b.type === "UNIVERSITY");
    if (universities.length === 0) {
      return { ok: false, reason: "Постройте Университет" };
    }

    return { ok: true, reason: "Доступно для изучения" };
  }

  static tickResearch(gameState, buildings) {
    const universities = buildings.filter((b) => b.type === "UNIVERSITY");
    const readyUniversities = [];
    let activeScientists = 0;

    for (const uni of universities) {
      const spec = uni.getSpec();
      if (uni.assignedWorkers < spec.workersNeeded) {
        uni.status = "NO_EDUCATED_WORKERS";
      } else if (!gameState.activeResearch) {
        uni.status = "IDLE_RESEARCH";
      } else {
        readyUniversities.push(uni);
        activeScientists += uni.assignedWorkers;
      }
    }

    if (!gameState.activeResearch || activeScientists === 0) {
      return { researchExpensePerTick: 0, scientistIncomeTaxPerTick: 0 };
    }

    const grossExpense = +(
      activeScientists * ECONOMY_CONFIG.SCIENTIST_WAGE_PER_TICK
    ).toFixed(2);

    if (gameState.cityBudget < grossExpense) {
      for (const uni of readyUniversities) {
        uni.status = "NO_BUDGET";
      }
      return { researchExpensePerTick: 0, scientistIncomeTaxPerTick: 0 };
    }

    for (const uni of readyUniversities) {
      uni.status = "OK";
    }

    const incomeTax = +(grossExpense * ECONOMY_CONFIG.INCOME_TAX_RATE).toFixed(
      2,
    );
    const netWages = +(grossExpense - incomeTax).toFixed(2);

    gameState.householdMoney = +(gameState.householdMoney + netWages).toFixed(
      2,
    );
    gameState.cityBudget = +(
      gameState.cityBudget -
      grossExpense +
      incomeTax
    ).toFixed(2);

    const tech = getTechSpec(gameState.activeResearch.techId);
    if (!tech) {
      gameState.activeResearch = null;
      return { researchExpensePerTick: 0, scientistIncomeTaxPerTick: 0 };
    }

    const speed = activeScientists / 2;
    gameState.activeResearch.progressTicks = +(
      gameState.activeResearch.progressTicks + speed
    ).toFixed(2);

    if (gameState.activeResearch.progressTicks >= tech.ticksNeeded) {
      gameState.unlockedTechs.add(tech.id);
      gameState.activeResearch = null;
    }

    return {
      researchExpensePerTick: grossExpense,
      scientistIncomeTaxPerTick: incomeTax,
    };
  }

  static presentTechList(gameState) {
    return TECH_CATALOG.map((tech) => {
      const unlocked = gameState.unlockedTechs.has(tech.id);
      const isResearching = gameState.activeResearch?.techId === tech.id;
      const check = this.canStartTech(gameState, tech.id);

      return {
        ...tech,
        unlocked,
        isResearching,
        progress: isResearching
          ? Math.min(
              100,
              Math.round(
                (gameState.activeResearch.progressTicks / tech.ticksNeeded) *
                  100,
              ),
            )
          : unlocked
            ? 100
            : 0,
        canStart: !unlocked && !isResearching && check.ok,
        statusHint: unlocked
          ? "Изучено"
          : isResearching
            ? "Изучается..."
            : check.reason,
      };
    });
  }
}

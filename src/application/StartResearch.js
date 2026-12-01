import { ResearchRules } from "../domain/rules/ResearchRules.js";

export class StartResearch {
  constructor(gameState) {
    this.gameState = gameState;
  }

  execute(techId) {
    const check = ResearchRules.canStartTech(this.gameState, techId);
    if (!check.ok) return false;
    return this.gameState.startResearch(techId);
  }
}

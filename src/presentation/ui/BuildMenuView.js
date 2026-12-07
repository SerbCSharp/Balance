import { BaseView } from "./BaseView.js";
import { formatCost } from "./uiConstants.js";

export class BuildMenuView extends BaseView {
  constructor(gameState, rootContainer, onSelectTool) {
    super("div", "build-bar");
    this.state = gameState;
    this.onSelectTool = onSelectTool;
    this.currentTool = { mode: "NONE", id: null };

    // Делегирование клика по кнопкам строительства
    this.el.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-mode]");
      if (!btn) return;

      const mode = btn.dataset.mode;
      const id = btn.dataset.id || null;
      if (this.currentTool.mode === mode && this.currentTool.id === id) {
        this.onSelectTool("NONE", null);
      } else {
        this.onSelectTool(mode, id);
      }
    });

    this.mount(rootContainer);
  }

  render(selectedTool) {
    this.currentTool = selectedTool;
    const buttons = [];

    for (const roadId of this.state.unlockedRoads) {
      const cfg = this.state.balanceConfig.roads[roadId];
      const active = selectedTool.mode === "ROAD" && selectedTool.id === roadId;
      buttons.push(
        `<button class="build-btn ${active ? "active" : ""}" data-mode="ROAD" data-id="${roadId}">
          ${cfg.name} (${formatCost(cfg.buildCost)})
        </button>`,
      );
    }

    for (const bId of this.state.unlockedBuildings) {
      const cfg = this.state.balanceConfig.buildings[bId];
      if (!cfg) continue;
      const active =
        selectedTool.mode === "BUILDING" && selectedTool.id === bId;
      buttons.push(
        `<button class="build-btn ${active ? "active" : ""}" data-mode="BUILDING" data-id="${bId}">
          ${cfg.name} (${formatCost(cfg.buildCost)})
        </button>`,
      );
    }

    this.patchContent(this.el, buttons.join(""));
  }
}

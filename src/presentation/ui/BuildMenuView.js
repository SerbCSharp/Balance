import { BaseView } from "./BaseView.js";
import { BuildCommand } from "../../application/commands/BuildCommand.js";
import {
  getBuildingKind,
  resolveBuildingInputs,
  resolveBuildingOutputs,
  resolveBuildingCycleTime,
  resolveBuildingPopulationCapacity,
} from "../../domain/services/buildingKind.js";
import { getGroupedBuildEntries } from "./buildCategories.js";
import {
  formatCost,
  formatRateNumber,
  formatBuildingThroughput,
} from "./uiConstants.js";
import {
  t,
  getResourceName,
  getBuildingName,
  getBuildingDesc,
  getRoadName,
  getRoadDesc,
  getDepositName,
} from "../../infrastructure/i18n.js";

function escapeAttr(text) {
  return String(text).replace(/"/g, "&quot;").replace(/\n/g, "&#10;");
}

export class BuildMenuView extends BaseView {
  constructor(gameState, rootContainer, onSelectTool) {
    super("div", "build-bar");
    this.state = gameState;
    this.onSelectTool = onSelectTool;
    this.currentTool = { mode: "NONE", id: null };
    this.openCategoryId = null;
    this.availableCategories = Array.of();

    this.#buildScaffold();
    this.#bindEvents();
    this.mount(rootContainer);
  }

  #buildScaffold() {
    this.shelfEl = document.createElement("div");
    this.shelfEl.className = "build-shelf hidden";

    this.tabsEl = document.createElement("div");
    this.tabsEl.className = "build-tabs";

    this.el.append(this.shelfEl, this.tabsEl);
  }

  toggleCategory(catId) {
    const closing = this.openCategoryId === catId;
    this.openCategoryId = closing ? null : catId;

    if (closing && this.currentTool.mode !== "NONE") {
      this.onSelectTool("NONE", null);
      return;
    }

    this.render(this.currentTool);
  }

  #bindEvents() {
    this.tabsEl.addEventListener("click", (e) => {
      const tab = e.target.closest("button[data-cat]");
      if (!tab) return;
      this.toggleCategory(tab.dataset.cat);
    });

    this.shelfEl.addEventListener("click", (e) => {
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
  }

  collapse() {
    if (!this.openCategoryId && this.currentTool.mode === "NONE") return;
    this.openCategoryId = null;

    if (this.currentTool.mode !== "NONE") {
      this.onSelectTool("NONE", null);
      return;
    }

    this.render(this.currentTool);
  }

  #formatEntryOutput(mode, id, cfg) {
    if (mode === "ROAD") {
      return t("roadSpeed", {
        pct: Math.round((cfg.speedMultiplier || 1) * 100),
      });
    }

    const kind = getBuildingKind(cfg);
    if (kind === "residential" || kind === "monument") {
      return t("buildCap", {
        cap: resolveBuildingPopulationCapacity(cfg, this.state.unlockedTechs),
      });
    }
    if (kind === "storage") {
      const weight = cfg.storageSlotWeight || 1;
      const cap = Math.floor(
        this.state.storage.baseCapacityPerWarehouse *
          (this.state.warehouseCapacityMultiplier || 1) *
          weight,
      );
      return cfg.isDroneHub
        ? t("buildDroneHub", { cap })
        : t("buildWarehouse", { cap });
    }
    if (kind === "market") {
      return t("buildMarket");
    }
    if (kind === "pier") {
      return t("buildPier");
    }
    if (cfg.powerOutput > 0) {
      return t("buildPowerOut", { mw: cfg.powerOutput });
    }
    if (cfg.researchSpeedBonus || cfg.productionSpeedBonus) {
      const resPct = Math.round((cfg.researchSpeedBonus || 0) * 100);
      const prodPct = Math.round((cfg.productionSpeedBonus || 0) * 100);
      return t("inspDataCenterVal", { res: resPct, prod: prodPct });
    }

    const activeOutputs = resolveBuildingOutputs(cfg, this.state.unlockedTechs);
    const outputs = Object.entries(activeOutputs || {});
    if (outputs.length === 0) return "";

    const cycleTime = resolveBuildingCycleTime(cfg, this.state.unlockedTechs);
    const mult = this.state.getBuildingProductionMultiplier(id);
    const cyclesPerMin = (60 / cycleTime) * mult;
    const unit = t("minShort");

    const list = outputs
      .map(
        ([res, qty]) =>
          `${getResourceName(res)} (${formatRateNumber(qty * cyclesPerMin)}/${unit})`,
      )
      .join(", ");

    return t("buildOutput", { list });
  }

  #buildEntryTooltip(mode, id, cfg) {
    const lines = Array.of();

    if (mode === "ROAD") {
      const desc = getRoadDesc(id);
      if (desc) lines.push(desc);
      lines.push(
        t("techTipRoad", {
          cost: formatCost(cfg.buildCost),
          pct: Math.round((cfg.speedMultiplier || 1) * 100),
        }),
      );
      return escapeAttr(lines.join("\n"));
    }

    const kind = getBuildingKind(cfg);
    const desc = getBuildingDesc(id);
    if (desc) lines.push(desc);

    const mult = this.state.getBuildingProductionMultiplier(id);
    const throughput = formatBuildingThroughput(
      cfg,
      mult,
      this.state.unlockedTechs,
    );
    if (throughput) lines.push(throughput);

    const meta = Array.of();
    if (cfg.workersRequired > 0) {
      meta.push(t("buildTipWorkers", { n: cfg.workersRequired }));
    }
    if (cfg.powerRequired > 0) {
      meta.push(`⚡ ${cfg.powerRequired} MW`);
    }
    if (cfg.serviceRadius) {
      const r = this.state.getBuildingServiceRadius(id, cfg);
      meta.push(t("techTipRadius", { n: r }));
    }
    if (meta.length > 0) lines.push(meta.join(" • "));

    if (cfg.requiresDeposit) {
      lines.push(
        t("hintNeedDeposit", { name: getDepositName(cfg.requiresDeposit) }),
      );
    } else if (cfg.requiresBeach) {
      lines.push(t("techTipBeach"));
    } else if (cfg.preferDeposit === "fertile") {
      lines.push(t("hintFertileDefault"));
    } else if (cfg.preferForest) {
      lines.push(t("hintForestDefault"));
    } else if (
      kind === "production" &&
      Object.keys(resolveBuildingInputs(cfg, this.state.unlockedTechs)).length >
        0
    ) {
      lines.push(t("buildTipCluster"));
    }

    return escapeAttr(lines.join("\n"));
  }

  render(selectedTool) {
    const hadTool = this.currentTool.mode !== "NONE";
    this.currentTool = selectedTool;

    if (hadTool && selectedTool.mode === "NONE") {
      this.openCategoryId = null;
    }

    this.availableCategories = getGroupedBuildEntries(this.state);
    if (
      this.openCategoryId &&
      !this.availableCategories.some((g) => g.cat.id === this.openCategoryId)
    ) {
      this.openCategoryId = null;
    }

    const tabsHtml = this.availableCategories
      .map(({ cat }) => {
        const isOpen = cat.id === this.openCategoryId;
        return `<button class="build-cat-tab ${isOpen ? "active" : ""}" data-cat="${cat.id}">${cat.label}</button>`;
      })
      .join("");
    this.patchContent(this.tabsEl, tabsHtml);

    const activeGroup = this.availableCategories.find(
      (g) => g.cat.id === this.openCategoryId,
    );

    if (!activeGroup) {
      this.shelfEl.classList.add("hidden");
      this.patchContent(this.shelfEl, "");
      return;
    }

    this.shelfEl.classList.remove("hidden");
    const itemsHtml = activeGroup.entries
      .map(({ mode, id, cfg }) => {
        const active =
          selectedTool.mode === mode && selectedTool.id === id ? "active" : "";
        const canAfford = BuildCommand.canAffordTool(this.state, { mode, id });
        const unaffordable = canAfford ? "" : "unaffordable";
        const outputText = this.#formatEntryOutput(mode, id, cfg);
        const costText = formatCost(cfg.buildCost);
        const tooltip = this.#buildEntryTooltip(mode, id, cfg);
        const entryName =
          mode === "ROAD"
            ? getRoadName(id, cfg.name)
            : getBuildingName(id, cfg.name);

        return `
          <button class="build-btn ${active} ${unaffordable}" data-mode="${mode}" data-id="${id}" data-tooltip="${tooltip}">
            <span class="build-btn-name">${entryName}</span>
            ${outputText ? `<span class="build-btn-output">${outputText}</span>` : ""}
            <span class="build-btn-cost">${costText}</span>
          </button>
        `;
      })
      .join("");

    this.patchContent(this.shelfEl, itemsHtml);
  }
}

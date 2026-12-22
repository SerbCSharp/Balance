import { BaseView } from "./BaseView.js";
import { ProductionChainService } from "../../domain/services/ProductionChainService.js";
import { RESOURCE_NAMES } from "../../domain/config/resources.js";
import { makeModalDraggable } from "./modalDrag.js";
import { t, getResourceName } from "../../infrastructure/i18n.js";
import {
  formatSignedRate,
  getBalanceTone,
  renderBreakdownSection,
  renderChainNode,
} from "./economyBreakdownRenderer.js";

export class EconomyReportModalView extends BaseView {
  constructor(
    gameState,
    rootContainer,
    onSelectBuilding,
    onLocateBuilding = null,
  ) {
    super("div", "economy-modal", "hidden is-compact");
    this.state = gameState;
    this.onSelectBuilding = onSelectBuilding;
    this.onLocateBuilding = onLocateBuilding;
    this.isOpen = false;
    this.selectedRes = null;
    this.isScrolling = false;

    this.#buildScaffold();
    this.#bindEvents();
    this.mount(rootContainer);
  }

  #buildScaffold() {
    const header = document.createElement("div");
    header.className = "modal-header";

    this.headerTitleEl = document.createElement("h3");
    this.headerTitleEl.textContent = t("econTitle");
    header.appendChild(this.headerTitleEl);

    const closeBtn = document.createElement("button");
    closeBtn.className = "modal-close-btn";
    closeBtn.textContent = "✕";
    closeBtn.addEventListener("click", () => this.toggle(false));
    header.appendChild(closeBtn);

    makeModalDraggable(this.el, header);

    const body = document.createElement("div");
    body.className = "econ-layout";

    this.listEl = document.createElement("div");
    this.listEl.className = "econ-res-list";

    this.treeEl = document.createElement("div");
    this.treeEl.className = "econ-chain-pane hidden";

    body.append(this.listEl, this.treeEl);
    this.el.append(header, body);
  }

  #bindEvents() {
    this.el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      if (e.target.closest("button, .modal-header")) return;
      this.isScrolling = true;
    });

    window.addEventListener("pointerup", () => {
      if (this.isScrolling) {
        this.isScrolling = false;
        this.render();
      }
    });

    window.addEventListener("pointercancel", () => {
      this.isScrolling = false;
    });

    this.listEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const row = e.target.closest("[data-res]");
      if (!row) {
        this.isScrolling = true;
        return;
      }
      const resId = row.dataset.res;
      this.selectedRes = this.selectedRes === resId ? null : resId;
      this.render(true);
      this.#clampIfDragged();
    });

    this.treeEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;

      const locateBtn = e.target.closest("[data-locate-building]");
      if (locateBtn && this.onLocateBuilding) {
        const bId = locateBtn.dataset.locateBuilding;
        this.toggle(false);
        this.onLocateBuilding(bId);
        return;
      }

      const buildBtn = e.target.closest(".econ-build-btn");
      if (buildBtn && this.onSelectBuilding) {
        this.toggle(false);
        this.onSelectBuilding(buildBtn.dataset.building);
        return;
      }

      const node = e.target.closest("[data-res]");
      if (node && node.dataset.res) {
        this.selectedRes = node.dataset.res;
        this.render(true);
        return;
      }

      this.isScrolling = true;
    });
  }

  #clampIfDragged() {
    if (this.el.style.transform !== "none") return;
    const left = parseFloat(this.el.style.left);
    if (Number.isNaN(left)) return;
    const maxLeft = Math.max(8, window.innerWidth - this.el.offsetWidth - 8);
    this.el.style.left = `${Math.min(maxLeft, Math.max(8, left))}px`;
  }

  toggle(forceState) {
    this.isOpen = forceState !== undefined ? forceState : !this.isOpen;
    this.isScrolling = false;
    this.el.classList.toggle("hidden", !this.isOpen);
    if (this.isOpen) {
      this.listEl._lastHtml = "";
      this.treeEl._lastHtml = "";
      this.render(true);
    }
  }

  render(force = false) {
    if (!this.isOpen) return;
    if (!force && this.isScrolling) return;

    this.headerTitleEl.textContent = t("econTitle");

    const maxCap = this.state.storage.getMaxCapacityPerResource();
    const snapshot = ProductionChainService.buildSnapshot(this.state);
    const activeIds = Object.keys(RESOURCE_NAMES).filter((id) => {
      const r = snapshot.rates[id];
      const hasProducers =
        (snapshot.producerInstancesByRes?.[id]?.length || 0) > 0;
      const hasConsumers =
        (snapshot.consumerInstancesByRes?.[id]?.length || 0) > 0;
      return (
        this.state.storage.getAmount(id) > 0 ||
        hasProducers ||
        hasConsumers ||
        (r && (r.produced > 0 || r.consumed > 0))
      );
    });

    if (this.selectedRes && !activeIds.includes(this.selectedRes)) {
      this.selectedRes = null;
    }

    const hasSelection = Boolean(this.selectedRes);
    this.el.classList.toggle("is-compact", !hasSelection);
    this.treeEl.classList.toggle("hidden", !hasSelection);

    const listScrollTop = this.listEl.scrollTop;

    const listHtml = activeIds
      .map((id) => {
        const r = snapshot.rates[id] || { produced: 0, consumed: 0, net: 0 };
        const tone = getBalanceTone(r.net);
        const active = id === this.selectedRes ? "active" : "";
        return `
          <button class="econ-res-row ${tone} ${active}" data-res="${id}">
            <span>${getResourceName(id)}</span>
            <span>${this.state.storage.getAmount(id)}/${maxCap}</span>
            <b>${formatSignedRate(r.net)}</b>
          </button>
        `;
      })
      .join("");
    this.patchContent(this.listEl, listHtml);
    this.listEl.scrollTop = listScrollTop;

    if (!hasSelection) {
      this.patchContent(this.treeEl, "");
      return;
    }

    if (
      !force &&
      this.treeEl.querySelector(
        ".econ-inst-row:hover, .econ-build-btn:hover, .econ-node:hover",
      )
    ) {
      return;
    }

    const treeScrollTop = this.treeEl.scrollTop;
    const instListsScroll = Array.from(
      this.treeEl.querySelectorAll(".econ-inst-list"),
    ).map((el) => el.scrollTop);

    const bottlenecks = ProductionChainService.findBottlenecks(
      snapshot,
      this.state,
    );
    const adviceHtml =
      bottlenecks.length > 0
        ? `<div class="econ-advice">${t("econBottlenecks", {
            list: bottlenecks
              .slice(0, 4)
              .map(
                (b) =>
                  `<b>${getResourceName(b.resourceId)}</b> (${formatSignedRate(b.rate.net)})`,
              )
              .join(", "),
          })}</div>`
        : `<div class="econ-advice ok">${t("econHealthy")}</div>`;

    const breakdownHtml = renderBreakdownSection(
      this.state,
      snapshot,
      this.selectedRes,
      maxCap,
    );
    const tree = ProductionChainService.buildTree(
      this.state,
      snapshot,
      this.selectedRes,
    );
    const title = getResourceName(this.selectedRes);
    const treeHtml = `
      ${adviceHtml}
      ${breakdownHtml}
      <div class="econ-chain-title">${t("econChainTitle", { name: title })}</div>
      <div class="econ-tree">${renderChainNode(this.state, tree, maxCap)}</div>
    `;
    this.patchContent(this.treeEl, treeHtml);

    this.treeEl.scrollTop = treeScrollTop;
    this.treeEl.querySelectorAll(".econ-inst-list").forEach((el, idx) => {
      if (instListsScroll[idx] !== undefined) {
        el.scrollTop = instListsScroll[idx];
      }
    });
  }
}

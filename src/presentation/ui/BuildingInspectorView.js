import { BaseView } from "./BaseView.js";
import { TradeCommand } from "../../application/commands/TradeCommand.js";
import { formatCost } from "./uiConstants.js";
import {
  renderInspectorBody,
  renderPierTopSection,
} from "./inspectorSections.js";
import { renderTradingPierOffers } from "./pierInspector.js";
import { makeModalDraggable } from "./modalDrag.js";
import { t, getBuildingName } from "../../infrastructure/i18n.js";

export class BuildingInspectorView extends BaseView {
  constructor(
    gameState,
    rootContainer,
    { onBuildingChanged, onNotify, onRequestMove } = {},
  ) {
    super("div", "building-inspector", "hidden");
    this.state = gameState;
    this.onBuildingChanged = onBuildingChanged;
    this.onNotify = onNotify;
    this.onRequestMove = onRequestMove;
    this.inspectedBuildingId = null;
    this.movingBuildingId = null;

    this.#buildScaffold();
    this.#bindEvents();
    this.mount(rootContainer);
  }

  #buildScaffold() {
    const header = document.createElement("div");
    header.className = "insp-header";

    this.titleEl = document.createElement("span");

    const closeBtn = document.createElement("button");
    closeBtn.id = "close-inspector";
    closeBtn.textContent = "✕";
    closeBtn.addEventListener("click", () => this.open(null));

    header.append(this.titleEl, closeBtn);
    makeModalDraggable(this.el, header);

    this.bodyEl = document.createElement("div");
    this.bodyEl.className = "insp-body";

    this.el.append(header, this.bodyEl);
  }

  #bindEvents() {
    this.bodyEl.addEventListener("click", (e) => {
      if (!this.inspectedBuildingId) return;
      const b = this.state.buildings.get(this.inspectedBuildingId);
      if (!b) return;

      const moveBtn = e.target.closest("#btn-move-building");
      if (moveBtn) {
        this.onRequestMove?.(b.id);
        return;
      }

      const pauseBtn = e.target.closest("#btn-toggle-building-pause");
      if (pauseBtn && b.isProduction) {
        b.togglePause();
        this.render();
        if (this.onBuildingChanged) this.onBuildingChanged(b);
        return;
      }

      const autoBtn = e.target.closest(".trade-auto-btn");
      if (autoBtn && b.kind === "pier") {
        b.toggleAutoTrade(autoBtn.dataset.offer);
        if (this.onBuildingChanged) this.onBuildingChanged(b);
        this.render();
        return;
      }

      const tradeBtn = e.target.closest(".trade-offer-btn");
      if (tradeBtn && b.kind === "pier") {
        const res = TradeCommand.executeBarter(
          this.state,
          b.id,
          tradeBtn.dataset.offer,
        );
        if (res.ok) {
          if (this.onNotify) {
            this.onNotify(
              t("toastTradeDone", { items: formatCost(res.offer.receive) }),
              false,
            );
          }
          if (this.onBuildingChanged) this.onBuildingChanged(b);
          this.render();
        } else if (this.onNotify) {
          const errMsg = res.errorKey ? t(res.errorKey) : res.error;
          if (errMsg) this.onNotify(errMsg, true);
        }
      }
    });
  }

  setMovingBuildingId(buildingId) {
    this.movingBuildingId = buildingId || null;
    this.render();
  }

  open(buildingId) {
    if (!buildingId && this.movingBuildingId) {
      this.onRequestMove?.(null);
    }
    this.inspectedBuildingId = buildingId;
    if (!buildingId) {
      this.el.classList.add("hidden");
      return;
    }
    this.el.classList.remove("hidden");
    this.bodyEl._lastHtml = "";
    this.render();
  }

  render() {
    if (!this.inspectedBuildingId) return;

    const b = this.state.buildings.get(this.inspectedBuildingId);
    if (!b) {
      this.open(null);
      return;
    }

    this.titleEl.textContent = getBuildingName(b.type, b.config.name);
    const isMoving = this.movingBuildingId === b.id;
    if (b.kind === "pier") {
      const statusBox = this.bodyEl.querySelector("#pier-status-box");
      const offersBox = this.bodyEl.querySelector("#pier-offers-box");
      if (statusBox && offersBox) {
        const prevList = offersBox.querySelector(".trade-offers-list");
        const scrollTop = prevList ? prevList.scrollTop : 0;
        const { shutdownThreshold } = this.state.balanceConfig.maintenance;
        this.patchContent(
          statusBox,
          renderPierTopSection(this.state, b, isMoving),
        );
        const changed = this.patchContent(
          offersBox,
          renderTradingPierOffers(this.state, b, shutdownThreshold),
        );
        if (changed) {
          const nextList = offersBox.querySelector(".trade-offers-list");
          if (nextList) nextList.scrollTop = scrollTop;
        }
        return;
      }
    }
    const bodyScroll = this.bodyEl.scrollTop;
    this.patchContent(
      this.bodyEl,
      renderInspectorBody(this.state, b, isMoving),
    );
    this.bodyEl.scrollTop = bodyScroll;
  }
}

import { BaseView } from "./BaseView.js";
import { ProductionChainService } from "../../domain/services/ProductionChainService.js";
import { RESOURCE_NAMES } from "../../domain/config/resources.js";
import { formatRateNumber } from "./uiConstants.js";
import { makeModalDraggable } from "./modalDrag.js";
import { t, getResourceName, getBuildingName } from "../../infrastructure/i18n.js";

function formatSignedRate(val) {
  const unit = t("minShort")[0] || "m";
  const rounded = Math.round(val * 10) / 10;
  if (rounded > 0) return `+${formatRateNumber(rounded)}/${unit}`;
  if (rounded < 0) return `−${formatRateNumber(Math.abs(rounded))}/${unit}`;
  return `0/${unit}`;
}

function getBalanceTone(net) {
  const rounded = Math.round(net * 10) / 10;
  if (rounded < 0) return "deficit";
  if (rounded > 0) return "surplus";
  return "flat";
}

export class EconomyReportModalView extends BaseView {
  constructor(gameState, rootContainer, onSelectBuilding) {
    super("div", "economy-modal", "hidden is-compact");
    this.state = gameState;
    this.onSelectBuilding = onSelectBuilding;
    this.isOpen = false;
    this.selectedRes = null;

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
    this.listEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const row = e.target.closest("[data-res]");
      if (!row) return;
      const resId = row.dataset.res;
      this.selectedRes = this.selectedRes === resId ? null : resId;
      this.render();
      this.#clampIfDragged();
    });

    this.treeEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;

      const buildBtn = e.target.closest(".econ-build-btn");
      if (buildBtn && this.onSelectBuilding) {
        this.toggle(false);
        this.onSelectBuilding(buildBtn.dataset.building);
        return;
      }

      const node = e.target.closest("[data-res]");
      if (node && node.dataset.res) {
        this.selectedRes = node.dataset.res;
        this.render();
      }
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
    this.el.classList.toggle("hidden", !this.isOpen);
    if (this.isOpen) {
      this.listEl._lastHtml = "";
      this.treeEl._lastHtml = "";
      this.render();
    }
  }

  #renderConsumersHtml(snapshot, resId) {
    const consumers = snapshot.consumersByRes?.[resId] || [];
    if (consumers.length === 0) return "";

    const unit = t("minShort")[0] || "m";
    const chipsHtml = consumers
      .map((c) => {
        let label = "";
        if (c.kind === "residential") {
          label = t("econConsumerPop", { n: c.count });
        } else if (c.kind === "pier") {
          label = t("econConsumerPier");
        } else {
          const bCfg = this.state.balanceConfig.buildings[c.buildingType];
          const bName = getBuildingName(
            c.buildingType,
            bCfg?.name || c.buildingType,
          );
          label = `${bName} (×${c.count})`;
        }

        const rateRounded = Math.round(c.rate * 10) / 10;
        const rateStr =
          rateRounded > 0
            ? `−${formatRateNumber(rateRounded)}/${unit}`
            : c.fullCount > 0
              ? t("econConsumerFull")
              : `0/${unit}`;

        const clickableAttr = c.targetRes ? `data-res="${c.targetRes}"` : "";
        const clickableCls = c.targetRes ? "is-clickable" : "";
        const targetHint = c.targetRes
          ? ` → ${getResourceName(c.targetRes)}`
          : "";

        return `<button class="econ-consumer-chip ${clickableCls}" ${clickableAttr}><span>${label}${targetHint}</span> <b>${rateStr}</b></button>`;
      })
      .join("");

    return `
      <div class="econ-consumers-box">
        <div class="econ-consumers-title">${t("econConsumersTitle")}</div>
        <div class="econ-consumers-list">${chipsHtml}</div>
      </div>
    `;
  }

  #renderNode(node, maxCap) {
    const name = getResourceName(node.resourceId);
    const tone = getBalanceTone(node.rate.net);
    const rec = node.recipe;
    const canBuild =
      rec &&
      this.state.unlockedBuildings.has(rec.buildingType) &&
      !(
        rec.cfg.obsoleteAfterTech &&
        this.state.unlockedTechs.has(rec.cfg.obsoleteAfterTech)
      );

    const stalledNote =
      node.stalled > 0
        ? `<span class="econ-stalled">${t("econStalled", { n: node.stalled })}</span>`
        : "";

    const actionHtml =
      Math.round(node.rate.net * 10) / 10 < 0 && canBuild
        ? `<button class="econ-build-btn" data-building="${rec.buildingType}">+ ${getBuildingName(rec.buildingType, rec.cfg.name)}</button>`
        : "";

    const childrenHtml =
      node.children.length > 0
        ? `<div class="econ-branch">${node.children.map((c) => this.#renderNode(c, maxCap)).join("")}</div>`
        : "";

    return `
      <div class="econ-node-wrap">
        <div class="econ-node ${tone}" data-res="${node.resourceId}">
          <div class="econ-node-top">
            <b>${name}</b>
            <span>${t("econStock", { cur: node.stock, max: maxCap })}</span>
          </div>
          <div class="econ-node-net">${formatSignedRate(node.rate.net)}</div>
          <div class="econ-node-meta">
            +${formatRateNumber(node.rate.produced)} / −${formatRateNumber(node.rate.consumed)}
            ${stalledNote}
          </div>
          ${actionHtml}
        </div>
        ${childrenHtml}
      </div>
    `;
  }

  render() {
    if (!this.isOpen) return;

    this.headerTitleEl.textContent = t("econTitle");

    const maxCap = this.state.storage.getMaxCapacityPerResource();
    const snapshot = ProductionChainService.buildSnapshot(this.state);
    const activeIds = Object.keys(RESOURCE_NAMES).filter((id) => {
      const r = snapshot.rates[id];
      return (
        this.state.storage.getAmount(id) > 0 ||
        (r && (r.produced > 0 || r.consumed > 0))
      );
    });

    if (this.selectedRes && !activeIds.includes(this.selectedRes)) {
      this.selectedRes = null;
    }

    const hasSelection = Boolean(this.selectedRes);
    this.el.classList.toggle("is-compact", !hasSelection);
    this.treeEl.classList.toggle("hidden", !hasSelection);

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

    if (!hasSelection) {
      this.patchContent(this.treeEl, "");
      return;
    }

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

    const consumersHtml = this.#renderConsumersHtml(snapshot, this.selectedRes);
    const tree = ProductionChainService.buildTree(
      this.state,
      snapshot,
      this.selectedRes,
    );
    const title = getResourceName(this.selectedRes);
    const treeHtml = `
      ${adviceHtml}
      ${consumersHtml}
      <div class="econ-chain-title">${t("econChainTitle", { name: title })}</div>
      <div class="econ-tree">${this.#renderNode(tree, maxCap)}</div>
    `;
    this.patchContent(this.treeEl, treeHtml);
  }
}

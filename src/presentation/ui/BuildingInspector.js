export class BuildingInspector {
  constructor({ onUpgradeBuilding, onClose }) {
    this.onUpgradeBuilding = onUpgradeBuilding;
    this.onClose = onClose;
    this.lastHtml = "";

    this.el = document.createElement("div");
    this.el.className = "inspector-panel";
    this.el.addEventListener("pointerdown", (e) => e.stopPropagation());
    document.body.appendChild(this.el);
  }

  sync(inspected) {
    if (!inspected) {
      this.el.classList.remove("is-visible", "is-pinned");
      this.lastHtml = "";
      return;
    }

    this.el.classList.add("is-visible");
    this.el.classList.toggle("is-pinned", inspected.isPinned);

    const statusClass = inspected.isError ? "text-red" : "text-green";
    const closeBtn = inspected.isPinned
      ? `<button data-close="1" class="inspector-close">✕</button>`
      : "";

    const lines = [
      `<div class="inspector-header">
         <span class="inspector-title">${inspected.name}</span>
         ${closeBtn}
       </div>`,
    ];

    if (inspected.type !== "ROAD") {
      lines.push(
        `<div class="inspector-status ${statusClass}">● ${inspected.statusText}</div>`,
      );
    }

    if (inspected.workers) {
      lines.push(
        `<div class="inspector-row">👷 Рабочие: <b>${inspected.workers}</b></div>`,
      );
    }

    if (inspected.residents) {
      lines.push(
        `<div class="inspector-row">👥 Жителей: <b>${inspected.residents} чел.</b></div>`,
      );
    }

    for (const inp of inspected.inputs || []) {
      lines.push(
        `<div class="text-amber">📥 Сырьё (${inp.name}): <b>${inp.amount} / ${inp.capacity} т</b></div>`,
      );
    }

    for (const out of inspected.outputs || []) {
      lines.push(
        `<div class="text-blue">📤 Склад (${out.name}): <b>${out.amount} / ${out.capacity} т</b></div>`,
      );
    }

    if (inspected.upgrade) {
      const upg = inspected.upgrade;
      const isInteractive = inspected.isPinned && upg.canUpgrade;
      const btnClass = isInteractive
        ? "inspector-upgrade-btn is-ready"
        : "inspector-upgrade-btn";

      const hint = !inspected.isPinned
        ? `<div class="inspector-hint">Кликните по зданию, чтобы открыть меню улучшения</div>`
        : upg.reason
          ? `<div class="inspector-hint text-red">${upg.reason}</div>`
          : "";

      lines.push(`
        <div class="inspector-upgrade-section">
          <button data-upgrade="${upg.buildingId}" class="${btnClass}">
            ⬆ Улучшить до Ур. 2 (${upg.costText})
          </button>
          ${hint}
        </div>
      `);
    }

    const html = lines.join("");
    if (html === this.lastHtml) return;
    this.lastHtml = html;
    this.el.innerHTML = html;

    const upgBtn = this.el.querySelector("button[data-upgrade]");
    if (upgBtn && inspected.isPinned && inspected.upgrade?.canUpgrade) {
      upgBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.onUpgradeBuilding?.(upgBtn.dataset.upgrade);
      });
    }

    const clsBtn = this.el.querySelector("button[data-close]");
    if (clsBtn) {
      clsBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.onClose?.();
      });
    }
  }
}


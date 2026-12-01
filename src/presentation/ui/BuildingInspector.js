export class BuildingInspector {
  constructor({ onUpgradeBuilding, onClose }) {
    this.onUpgradeBuilding = onUpgradeBuilding;
    this.onClose = onClose;
    this.lastHtml = "";

    this.el = document.createElement("div");
    Object.assign(this.el.style, {
      position: "fixed",
      top: "70px",
      right: "16px",
      minWidth: "255px",
      padding: "12px 16px",
      borderRadius: "10px",
      background: "rgba(20, 26, 36, 0.95)",
      color: "#f8fafc",
      fontFamily: "system-ui, sans-serif",
      fontSize: "13px",
      border: "1px solid rgba(255, 255, 255, 0.18)",
      userSelect: "none",
      zIndex: "10",
      display: "none",
    });

    this.el.addEventListener("pointerdown", (e) => e.stopPropagation());
    document.body.appendChild(this.el);
  }

  sync(inspected) {
    if (!inspected) {
      this.el.style.display = "none";
      this.lastHtml = "";
      return;
    }

    this.el.style.display = "block";
    this.el.style.pointerEvents = inspected.isPinned ? "auto" : "none";
    this.el.style.border = inspected.isPinned
      ? "1px solid #38bdf8"
      : "1px solid rgba(255, 255, 255, 0.18)";

    const statusColor = inspected.isError ? "#f87171" : "#4ade80";
    const closeBtn = inspected.isPinned
      ? `<button data-close="1" style="background:none; border:none; color:#94a3b8; font-size:15px; cursor:pointer;">✕</button>`
      : "";

    const lines = [
      `<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
         <span style="font-size:15px; font-weight:700;">${inspected.name}</span>
         ${closeBtn}
       </div>`,
    ];

    if (inspected.type !== "ROAD") {
      lines.push(
        `<div style="color:${statusColor}; font-weight:600; margin-bottom:8px;">● ${inspected.statusText}</div>`,
      );
    }

    if (inspected.workers) {
      lines.push(
        `<div style="color:#cbd5e1; margin-bottom:4px;">👷 Рабочие: <b>${inspected.workers}</b></div>`,
      );
    }

    if (inspected.residents) {
      lines.push(
        `<div style="color:#cbd5e1; margin-bottom:4px;">👥 Жителей: <b>${inspected.residents} чел.</b></div>`,
      );
    }

    for (const inp of inspected.inputs) {
      lines.push(
        `<div style="color:#fbbf24;">📥 Сырьё (${inp.name}): <b>${inp.amount} / ${inp.capacity} т</b></div>`,
      );
    }

    for (const out of inspected.outputs) {
      lines.push(
        `<div style="color:#38bdf8;">📤 Склад (${out.name}): <b>${out.amount} / ${out.capacity} т</b></div>`,
      );
    }

    if (inspected.upgrade) {
      const upg = inspected.upgrade;
      const isInteractive = inspected.isPinned && upg.canUpgrade;
      const btnStyle = isInteractive
        ? "background:#16a34a; color:#fff; cursor:pointer;"
        : "background:#334155; color:#94a3b8; cursor:not-allowed;";

      const hint = !inspected.isPinned
        ? `<div style="color:#94a3b8; font-size:11px; margin-top:4px;">Кликните по зданию, чтобы открыть меню улучшения</div>`
        : upg.reason
          ? `<div style="color:#f87171; font-size:11px; margin-top:4px;">${upg.reason}</div>`
          : "";

      lines.push(`
        <div style="margin-top:10px; padding-top:8px; border-top:1px solid rgba(255,255,255,0.12);">
          <button data-upgrade="${upg.buildingId}" style="width:100%; padding:7px 10px; border-radius:7px; border:none; font-weight:700; font-size:12px; ${btnStyle}">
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

export class BuildMenu {
  constructor({ onSelectBuilding }) {
    this.onSelectBuilding = onSelectBuilding;
    this.buttons = new Map();

    this.container = document.createElement("div");
    Object.assign(this.container.style, {
      position: "fixed",
      bottom: "20px",
      left: "50%",
      transform: "translateX(-50%)",
      display: "flex",
      gap: "10px",
      padding: "10px 14px",
      borderRadius: "12px",
      background: "rgba(20, 26, 36, 0.9)",
      border: "1px solid rgba(255, 255, 255, 0.15)",
      fontFamily: "system-ui, sans-serif",
      zIndex: "10",
      userSelect: "none",
    });
    document.body.appendChild(this.container);
  }

  sync(catalog) {
    catalog.forEach((item) => {
      let btn = this.buttons.get(item.type);
      if (!btn) {
        btn = this._createButton(item);
        this.buttons.set(item.type, btn);
        this.container.appendChild(btn);
      }

      btn.dataset.canAfford = item.canAfford ? "1" : "0";
      btn.dataset.isSelected = item.isSelected ? "1" : "0";

      btn.style.border = item.isSelected
        ? "2px solid #4ade80"
        : "1px solid rgba(255, 255, 255, 0.16)";
      btn.style.background = item.isSelected
        ? "rgba(74, 222, 128, 0.18)"
        : "rgba(34, 42, 56, 0.9)";
      btn.style.color = item.canAfford ? "#f8fafc" : "#64748b";
      btn.style.cursor = item.canAfford ? "pointer" : "not-allowed";
    });
  }

  _createButton(item) {
    const btn = document.createElement("button");
    btn.type = "button";
    Object.assign(btn.style, {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "4px",
      padding: "10px 14px",
      borderRadius: "8px",
      minWidth: "115px",
    });

    btn.innerHTML = `
      <span style="font-size:13px; font-weight:700;">${item.name}</span>
      <span style="font-size:12px; color:#fbbf24; font-weight:600;">$${item.cost}</span>
      <span style="font-size:11px; color:#94a3b8;">${item.desc}</span>
    `;

    btn.addEventListener("pointerdown", (e) => e.stopPropagation());
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (btn.dataset.canAfford === "1" || btn.dataset.isSelected === "1") {
        this.onSelectBuilding(item.type);
      }
    });

    return btn;
  }

  dispose() {
    this.container.remove();
  }
}

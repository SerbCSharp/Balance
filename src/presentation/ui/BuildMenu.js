import { BUILDING_CATEGORIES } from "../../domain/config/BuildingCatalog.js";

export class BuildMenu {
  constructor({ onSelectBuilding, onCategoryChange }) {
    this.onSelectBuilding = onSelectBuilding;
    this.onCategoryChange = onCategoryChange;
    this.activeCategory = BUILDING_CATEGORIES[0].id;
    this.tabButtons = new Map();
    this.itemButtons = new Map();
    this.lastCatalog = [];

    this.wrapper = document.createElement("div");
    Object.assign(this.wrapper.style, {
      position: "fixed",
      bottom: "16px",
      left: "50%",
      transform: "translateX(-50%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "6px",
      fontFamily: "system-ui, sans-serif",
      zIndex: "10",
      userSelect: "none",
    });

    this.tabsBar = document.createElement("div");
    Object.assign(this.tabsBar.style, {
      display: "flex",
      gap: "6px",
      padding: "6px 8px",
      borderRadius: "10px",
      background: "rgba(15, 20, 29, 0.92)",
      border: "1px solid rgba(255, 255, 255, 0.14)",
    });

    this.itemsBar = document.createElement("div");
    Object.assign(this.itemsBar.style, {
      display: "flex",
      gap: "8px",
      padding: "10px 12px",
      borderRadius: "12px",
      background: "rgba(20, 26, 36, 0.92)",
      border: "1px solid rgba(255, 255, 255, 0.15)",
    });

    this._buildTabs();
    this.wrapper.append(this.tabsBar, this.itemsBar);
    document.body.appendChild(this.wrapper);

    window.addEventListener("keydown", this._onKeyDown);
  }

  _onKeyDown = (e) => {
    const idx = Number(e.key) - 1;
    if (idx >= 0 && idx < BUILDING_CATEGORIES.length) {
      this._setCategory(BUILDING_CATEGORIES[idx].id);
    }
  };

  destroy() {
    window.removeEventListener("keydown", this._onKeyDown);
    this.wrapper.remove();
  }

  _buildTabs() {
    BUILDING_CATEGORIES.forEach((cat, index) => {
      const tab = document.createElement("button");
      tab.type = "button";
      Object.assign(tab.style, {
        padding: "6px 14px",
        borderRadius: "7px",
        fontSize: "12px",
        fontWeight: "700",
        cursor: "pointer",
        transition: "all 0.12s ease",
      });
      tab.textContent = `${index + 1}. ${cat.label}`;

      tab.addEventListener("pointerdown", (e) => e.stopPropagation());
      tab.addEventListener("click", (e) => {
        e.stopPropagation();
        this._setCategory(cat.id);
      });

      this.tabButtons.set(cat.id, tab);
      this.tabsBar.appendChild(tab);
    });
  }

  _setCategory(categoryId) {
    if (this.activeCategory === categoryId) return;
    this.activeCategory = categoryId;
    this.onCategoryChange?.(categoryId);
    this.sync(this.lastCatalog);
  }

  sync(catalog) {
    this.lastCatalog = catalog;

    for (const [id, tab] of this.tabButtons.entries()) {
      const isActive = id === this.activeCategory;
      tab.style.background = isActive
        ? "rgba(56, 189, 248, 0.22)"
        : "rgba(30, 38, 52, 0.7)";
      tab.style.border = isActive
        ? "1px solid #38bdf8"
        : "1px solid rgba(255, 255, 255, 0.1)";
      tab.style.color = isActive ? "#f8fafc" : "#94a3b8";
    }

    const visibleItems = catalog.filter(
      (item) => item.category === this.activeCategory,
    );
    const visibleTypes = new Set(visibleItems.map((i) => i.type));

    for (const [type, btn] of this.itemButtons.entries()) {
      btn.style.display = visibleTypes.has(type) ? "flex" : "none";
    }

    for (const item of visibleItems) {
      let btn = this.itemButtons.get(item.type);
      if (!btn) {
        btn = this._createItemButton(item);
        this.itemButtons.set(item.type, btn);
        this.itemsBar.appendChild(btn);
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
    }
  }

  _createItemButton(item) {
    const btn = document.createElement("button");
    btn.type = "button";
    Object.assign(btn.style, {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "4px",
      padding: "9px 12px",
      borderRadius: "8px",
      minWidth: "125px",
    });

    btn.innerHTML = `
      <span style="font-size:13px; font-weight:700;">${item.name}</span>
      <span style="font-size:12px; color:#fbbf24; font-weight:600;">${item.cost} ₽</span>
      <span style="font-size:11px; color:#94a3b8; text-align:center;">${item.desc}</span>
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
}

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
    this.wrapper.className = "build-menu";

    this.tabsBar = document.createElement("div");
    this.tabsBar.className = "build-tabs";

    this.itemsBar = document.createElement("div");
    this.itemsBar.className = "build-items";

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
      tab.className = "build-tab";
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
      tab.classList.toggle("is-active", id === this.activeCategory);
    }

    const visibleItems = catalog.filter(
      (item) => item.category === this.activeCategory,
    );
    const visibleTypes = new Set(visibleItems.map((i) => i.type));

    for (const [type, btn] of this.itemButtons.entries()) {
      btn.classList.toggle("is-hidden", !visibleTypes.has(type));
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

      btn.classList.toggle("can-afford", item.canAfford);
      btn.classList.toggle("is-selected", item.isSelected);
    }
  }

  _createItemButton(item) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "build-item";

    btn.innerHTML = `
      <span class="build-item-name">${item.name}</span>
      <span class="build-item-cost">${item.cost} ₽</span>
      <span class="build-item-desc">${item.desc}</span>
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

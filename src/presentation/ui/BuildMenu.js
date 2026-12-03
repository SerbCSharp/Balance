export class BuildMenu {
  constructor({ onSelectBuilding }) {
    this.onSelectBuilding = onSelectBuilding;
    this.itemButtons = new Map();

    this.el = document.createElement("div");
    this.el.className = "build-menu";
    this.el.addEventListener("pointerdown", (e) => e.stopPropagation());
    document.body.appendChild(this.el);
  }

  sync(catalog) {
    for (const item of catalog) {
      let btn = this.itemButtons.get(item.type);
      if (!btn) {
        btn = this._createItemButton(item);
        this.itemButtons.set(item.type, btn);
        this.el.appendChild(btn);
      }

      btn.classList.toggle("is-selected", item.isSelected);
      btn.classList.toggle("is-unaffordable", !item.canAfford);
    }
  }

  _createItemButton(item) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "build-item";

    const costHtml = item.costText
      ? `<span class="build-item-cost">${item.costText}</span>`
      : "";

    btn.innerHTML = `
      <span class="build-item-name">${item.name}</span>
      ${costHtml}
      <span class="build-item-desc">${item.desc}</span>
    `;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.onSelectBuilding(item.type);
    });

    return btn;
  }
}

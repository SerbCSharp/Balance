export class BuildMenu {
  constructor({ onSelectBuilding }) {
    this.onSelectBuilding = onSelectBuilding;
    this.itemButtons = new Map();

    this.wrapper = document.createElement("div");
    this.wrapper.className = "build-menu";
    this.wrapper.addEventListener("pointerdown", (e) => e.stopPropagation());

    this.itemsBar = document.createElement("div");
    this.itemsBar.className = "build-items";

    this.wrapper.appendChild(this.itemsBar);
    document.body.appendChild(this.wrapper);
  }

  destroy() {
    this.wrapper.remove();
  }

  sync(catalog) {
    for (const item of catalog) {
      let btn = this.itemButtons.get(item.type);
      if (!btn) {
        btn = this._createItemButton(item);
        this.itemButtons.set(item.type, btn);
        this.itemsBar.appendChild(btn);
      }

      btn.classList.toggle("is-selected", item.isSelected);
    }
  }

  _createItemButton(item) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "build-item";

    btn.innerHTML = `
      <span class="build-item-name">${item.name}</span>
      <span class="build-item-desc">${item.desc}</span>
    `;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.onSelectBuilding(item.type);
    });

    return btn;
  }
}

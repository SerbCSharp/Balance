import { BaseView } from "./BaseView.js";
import { makeModalDraggable } from "./modalDrag.js";
import { t } from "../../infrastructure/i18n.js";

const CONTROLS_KEYS = [
  { key: "P", descKey: "hkPause" },
  { key: "+ / −", descKey: "hkSpeed" },
  { key: "R", descKey: "hkRotate" },
  { key: "M", descKey: "hkMove" },
  { key: "D", descKey: "hkDemolish" },
  { key: "Esc", descKey: "hkEsc" },
];

export class ControlsModalView extends BaseView {
  constructor(rootContainer = document.body) {
    super("div", "controls-modal", "hidden");
    this.isOpen = false;

    this.#buildScaffold();
    this.mount(rootContainer);
  }

  #buildScaffold() {
    const header = document.createElement("div");
    header.className = "modal-header";

    this.titleEl = document.createElement("h3");
    header.appendChild(this.titleEl);

    const closeBtn = document.createElement("button");
    closeBtn.className = "modal-close-btn";
    closeBtn.textContent = "✕";
    closeBtn.addEventListener("click", () => this.toggle(false));
    header.appendChild(closeBtn);

    makeModalDraggable(this.el, header);

    this.listEl = document.createElement("div");
    this.listEl.className = "controls-list";

    this.el.append(header, this.listEl);
    this.render();
  }

  render() {
    this.titleEl.textContent = t("hotkeysTitle");
    const html = CONTROLS_KEYS.map(
      (item) => `
        <div class="control-row">
          <kbd class="control-kbd">${item.key}</kbd>
          <span>${t(item.descKey)}</span>
        </div>
      `,
    ).join("");
    this.patchContent(this.listEl, html);
  }

  toggle(forceState) {
    this.isOpen = forceState !== undefined ? forceState : !this.isOpen;
    this.el.classList.toggle("hidden", !this.isOpen);
    if (this.isOpen) {
      this.render();
    }
  }
}

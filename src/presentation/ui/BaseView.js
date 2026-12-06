export class BaseView {
  constructor(tagName = "div", id = "", className = "") {
    this.el = document.createElement(tagName);
    if (id) this.el.id = id;
    if (className) this.el.className = className;
  }

  /** Обновляет innerHTML целевого элемента только при реальном изменении разметки */
  patchContent(targetEl, newHtml) {
    if (targetEl._lastHtml === newHtml) return false;
    targetEl._lastHtml = newHtml;
    targetEl.innerHTML = newHtml;
    return true;
  }

  mount(parent) {
    parent.appendChild(this.el);
    return this;
  }
}

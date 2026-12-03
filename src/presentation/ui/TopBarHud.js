export class TopBarHud {
  constructor() {
    this.el = document.createElement("div");
    this.el.className = "hud-topbar";
    this.lastPeopleHtml = "";
    this.lastStockHtml = "";

    this.peopleBox = this._createBox();
    this.stockBox = this._createBox();
    this.el.append(this.peopleBox, this.stockBox);
    document.body.appendChild(this.el);
  }

  _createBox() {
    const box = document.createElement("div");
    box.className = "hud-box";
    return box;
  }

  sync({ stats }) {
    const {
      totalResidents,
      fedResidents,
      employedWorkers,
      totalWorkersNeeded,
      stored,
    } = stats;

    const peopleHtml = `
      <span>👥 <b class="text-green">${fedResidents}/${totalResidents}</b></span>
      <span>👷 <b class="text-blue">${employedWorkers}/${totalWorkersNeeded}</b></span>
    `;
    if (peopleHtml !== this.lastPeopleHtml) {
      this.lastPeopleHtml = peopleHtml;
      this.peopleBox.innerHTML = peopleHtml;
    }

    const stockHtml = `
      <span title="Зерно">🌾 <b>${stored.grain} т</b></span>
      <span title="Мука">🥡 <b>${stored.flour} т</b></span>
      <span title="Хлеб">🍞 <b>${stored.bread} т</b></span>
      <span class="text-disabled">|</span>
      <span title="Глина">🟤 <b>${stored.clay} т</b></span>
      <span title="Кирпич">🧱 <b>${stored.brick} т</b></span>
      <span class="text-disabled">|</span>
      <span title="Железная руда">🪨 <b>${stored.ore} т</b></span>
      <span title="Уголь">⚫ <b>${stored.coal} т</b></span>
      <span title="Железо">⚙️ <b>${stored.iron} т</b></span>
      <span class="text-disabled">|</span>
      <span title="Шерсть">🧶 <b>${stored.wool} т</b></span>
      <span title="Одежда">🧥 <b>${stored.clothes} т</b></span>
    `;
    if (stockHtml !== this.lastStockHtml) {
      this.lastStockHtml = stockHtml;
      this.stockBox.innerHTML = stockHtml;
    }
  }
}

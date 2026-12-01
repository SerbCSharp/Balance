export class TopBarHud {
  constructor() {
    this.el = document.createElement("div");
    this.el.className = "hud-topbar";

    this.financeBox = this._createBox();
    this.peopleBox = this._createBox();
    this.stockBox = this._createBox();
    this.el.append(this.financeBox, this.peopleBox, this.stockBox);
    document.body.appendChild(this.el);
  }

  _createBox() {
    const box = document.createElement("div");
    box.className = "hud-box";
    return box;
  }

  sync({ cityBudget, householdMoney, stats }) {
    const {
      totalResidents,
      fedResidents,
      employedWorkers,
      totalWorkersNeeded,
      incomeTaxPerTick,
      salesTaxPerTick,
      salesRevenuePerTick,
      rentPerTick,
      researchExpensePerTick,
      upkeepPerTick,
      netBudgetPerTick,
      stored,
    } = stats;

    const isPositive = netBudgetPerTick >= 0;
    const netClass = isPositive ? "text-green" : "text-red";
    const sign = isPositive ? "+" : "";
    const budgetColor = cityBudget >= 0 ? "text-green" : "text-red";

    const researchPart =
      researchExpensePerTick > 0
        ? ` | Наука -${researchExpensePerTick.toFixed(1)}`
        : "";

    this.financeBox.innerHTML = `
      <span>🏛 Бюджет: <b class="${budgetColor} hud-budget-val">${cityBudget} ₽</b></span>
      <span class="${netClass}">${sign}${netBudgetPerTick.toFixed(1)} ₽/т</span>
      <span class="hud-details">(НДФЛ +${incomeTaxPerTick.toFixed(1)} | НДС +${salesTaxPerTick.toFixed(1)} | Продажи +${salesRevenuePerTick.toFixed(1)} | Аренда +${rentPerTick.toFixed(1)} | Сод. -${upkeepPerTick.toFixed(1)}${researchPart})</span>
      <span>👛 Жители: <b class="text-amber">${householdMoney} ₽</b></span>
    `;

    this.peopleBox.innerHTML = `
      <span>👥 <b class="text-green">${fedResidents}/${totalResidents}</b></span>
      <span>👷 <b class="text-blue">${employedWorkers}/${totalWorkersNeeded}</b></span>
    `;

    this.stockBox.innerHTML = `
      <span title="Зерно">🌾 <b>${stored.grain} т</b></span>
      <span title="Мука">🥡 <b>${stored.flour} т</b></span>
      <span title="Хлеб">🍞 <b>${stored.bread} т</b></span>
      <span class="text-disabled">|</span>
      <span title="Глина">🟤 <b>${stored.clay} т</b></span>
      <span title="Кирпич">🧱 <b>${stored.brick} т</b></span>
      <span class="text-disabled">|</span>
      <span title="Железная руда">🪨 <b>${stored.ore} т</b></span>
      <span title="Железо">⚙️ <b>${stored.iron} т</b></span>
    `;
  }
}


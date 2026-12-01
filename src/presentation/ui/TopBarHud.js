export class TopBarHud {
  constructor() {
    this.el = document.createElement("div");
    Object.assign(this.el.style, {
      position: "fixed",
      top: "16px",
      left: "16px",
      right: "16px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "12px",
      pointerEvents: "none",
      userSelect: "none",
      fontFamily: "system-ui, sans-serif",
      zIndex: "10",
    });

    this.financeBox = this._createBox();
    this.peopleBox = this._createBox();
    this.stockBox = this._createBox();
    this.el.append(this.financeBox, this.peopleBox, this.stockBox);
    document.body.appendChild(this.el);
  }

  _createBox() {
    const box = document.createElement("div");
    Object.assign(box.style, {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "10px 16px",
      borderRadius: "10px",
      background: "rgba(20, 26, 36, 0.9)",
      color: "#f8fafc",
      fontSize: "13px",
      fontWeight: "600",
      border: "1px solid rgba(255, 255, 255, 0.14)",
    });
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
      rentPerTick,
      researchExpensePerTick,
      upkeepPerTick,
      netBudgetPerTick,
      stored,
    } = stats;

    const isPositive = netBudgetPerTick >= 0;
    const netColor = isPositive ? "#4ade80" : "#f87171";
    const sign = isPositive ? "+" : "";
    const budgetColor = cityBudget >= 0 ? "#4ade80" : "#f87171";

    const researchPart =
      researchExpensePerTick > 0
        ? ` | Наука -${researchExpensePerTick.toFixed(1)}`
        : "";

    this.financeBox.innerHTML = `
      <span>🏛 Бюджет: <b style="color:${budgetColor}; font-size:15px;">${cityBudget} ₽</b></span>
      <span style="color:${netColor};">${sign}${netBudgetPerTick.toFixed(1)} ₽/т</span>
      <span style="color:#94a3b8; font-size:12px;">(НДФЛ +${incomeTaxPerTick.toFixed(1)} | НДС +${salesTaxPerTick.toFixed(1)} | Аренда +${rentPerTick.toFixed(1)} | Сод. -${upkeepPerTick.toFixed(1)}${researchPart})</span>
      <span>👛 Жители: <b style="color:#fbbf24;">${householdMoney} ₽</b></span>
    `;

    this.peopleBox.innerHTML = `
      <span>👥 <b style="color:#4ade80;">${fedResidents}/${totalResidents}</b></span>
      <span>👷 <b style="color:#38bdf8;">${employedWorkers}/${totalWorkersNeeded}</b></span>
    `;

    this.stockBox.innerHTML = `
      <span title="Зерно">🌾 <b>${stored.grain} т</b></span>
      <span title="Мука">🥡 <b>${stored.flour} т</b></span>
      <span title="Хлеб">🍞 <b>${stored.bread} т</b></span>
      <span style="color:#64748b;">|</span>
      <span title="Глина">🟤 <b>${stored.clay} т</b></span>
      <span title="Кирпич">🧱 <b>${stored.brick} т</b></span>
      <span style="color:#64748b;">|</span>
      <span title="Железная руда">🪨 <b>${stored.ore} т</b></span>
      <span title="Железо">⚙️ <b>${stored.iron} т</b></span>
    `;
  }
}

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
    this.stockBox = this._createBox();
    this.el.append(this.financeBox, this.stockBox);
    document.body.appendChild(this.el);
  }

  _createBox() {
    const box = document.createElement("div");
    Object.assign(box.style, {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      padding: "10px 18px",
      borderRadius: "10px",
      background: "rgba(20, 26, 36, 0.9)",
      color: "#f8fafc",
      fontSize: "15px",
      fontWeight: "600",
      border: "1px solid rgba(255, 255, 255, 0.14)",
    });
    return box;
  }

  sync({ money, stats, stock, ghost }) {
    const netColor = stats.isPositive ? "#4ade80" : "#f87171";
    const sign = stats.isPositive ? "+" : "";

    let ghostHint = "";
    if (ghost && ghost.canBuild) {
      ghostHint = ghost.connected
        ? `<span style="color:#fbbf24; font-size:13px;">Логистика: -$${ghost.upkeep}/с</span>`
        : `<span style="color:#f87171; font-size:13px;">Нет дороги к Рынку!</span>`;
    }

    this.financeBox.innerHTML = `
      <span>Капитал: <b style="color:#4ade80; font-size:17px;">$${money}</b></span>
      <span style="color:${netColor};">${sign}$${stats.net}/с</span>
      <span style="color:#94a3b8; font-size:13px;">(доход +$${stats.gross} / логистика -$${stats.upkeep})</span>
      ${ghostHint}
    `;

    this.stockBox.innerHTML = `
      <span>🌾 Зерно: <b>${stock.grain}</b></span>
      <span>🥡 Мука: <b>${stock.flour}</b></span>
      <span>🍞 Хлеб: <b>${stock.bread}</b></span>
    `;
  }

  dispose() {
    this.el.remove();
  }
}


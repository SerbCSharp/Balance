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

    this.peopleBox = this._createBox();
    this.stockBox = this._createBox();
    this.el.append(this.peopleBox, this.stockBox);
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
      fontSize: "14px",
      fontWeight: "600",
      border: "1px solid rgba(255, 255, 255, 0.14)",
    });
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

    this.peopleBox.innerHTML = `
      <span>👥 Жители: <b style="color:#4ade80;">${fedResidents}/${totalResidents}</b> с хлебом</span>
      <span>👷 Рабочие: <b style="color:#38bdf8;">${employedWorkers}/${totalWorkersNeeded}</b></span>
    `;

    this.stockBox.innerHTML = `
      <span>🌾 Зерно: <b>${stored.grain} т</b></span>
      <span>🥡 Мука: <b>${stored.flour} т</b></span>
      <span>🍞 Хлеб: <b>${stored.bread} т</b></span>
    `;
  }
}

export class TopBarHud {
  constructor() {
    this.el = document.createElement("div");
    Object.assign(this.el.style, {
      position: "fixed",
      top: "16px",
      left: "16px",
      padding: "10px 18px",
      borderRadius: "10px",
      background: "rgba(20, 26, 36, 0.88)",
      color: "#f8fafc",
      fontFamily: "system-ui, sans-serif",
      fontSize: "16px",
      fontWeight: "700",
      border: "1px solid rgba(255, 255, 255, 0.14)",
      userSelect: "none",
      zIndex: "10",
    });
    document.body.appendChild(this.el);
  }

  sync({ money }) {
    this.el.innerHTML = `Капитал: <span style="color:#4ade80;">$${money}</span>`;
  }

  dispose() {
    this.el.remove();
  }
}

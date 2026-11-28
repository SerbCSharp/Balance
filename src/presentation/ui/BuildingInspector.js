export class BuildingInspector {
  constructor() {
    this.el = document.createElement("div");
    Object.assign(this.el.style, {
      position: "fixed",
      top: "70px",
      right: "16px",
      minWidth: "240px",
      padding: "12px 16px",
      borderRadius: "10px",
      background: "rgba(20, 26, 36, 0.94)",
      color: "#f8fafc",
      fontFamily: "system-ui, sans-serif",
      fontSize: "13px",
      border: "1px solid rgba(255, 255, 255, 0.16)",
      pointerEvents: "none",
      userSelect: "none",
      zIndex: "10",
      display: "none",
    });
    document.body.appendChild(this.el);
  }

  sync(inspected) {
    if (!inspected) {
      this.el.style.display = "none";
      return;
    }

    this.el.style.display = "block";
    const statusColor = inspected.isError ? "#f87171" : "#4ade80";

    const lines = [
      `<div style="font-size:15px; font-weight:700; margin-bottom:4px;">${inspected.name}</div>`,
    ];

    if (inspected.type !== "ROAD") {
      lines.push(
        `<div style="color:${statusColor}; font-weight:600; margin-bottom:8px;">● ${inspected.statusText}</div>`,
      );
    }

    if (inspected.workers) {
      lines.push(
        `<div style="color:#cbd5e1; margin-bottom:4px;">👷 Рабочие: <b>${inspected.workers}</b></div>`,
      );
    }

    if (inspected.residents) {
      lines.push(
        `<div style="color:#cbd5e1; margin-bottom:4px;">👥 Жителей: <b>${inspected.residents} чел.</b></div>`,
      );
    }

    for (const inp of inspected.inputs) {
      lines.push(
        `<div style="color:#fbbf24;">📥 Сырьё (${inp.name}): <b>${inp.amount} / ${inp.capacity} т</b></div>`,
      );
    }

    for (const out of inspected.outputs) {
      lines.push(
        `<div style="color:#38bdf8;">📤 Склад (${out.name}): <b>${out.amount} / ${out.capacity} т</b></div>`,
      );
    }

    this.el.innerHTML = lines.join("");
  }
}

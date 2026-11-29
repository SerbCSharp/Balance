export class ResearchPanel {
  constructor({ onStartResearch }) {
    this.onStartResearch = onStartResearch;
    this.lastHtml = "";

    this.el = document.createElement("div");
    Object.assign(this.el.style, {
      position: "fixed",
      top: "70px",
      left: "16px",
      width: "310px",
      padding: "12px 14px",
      borderRadius: "10px",
      background: "rgba(20, 26, 36, 0.94)",
      color: "#f8fafc",
      fontFamily: "system-ui, sans-serif",
      fontSize: "12px",
      border: "1px solid rgba(255, 255, 255, 0.16)",
      userSelect: "none",
      zIndex: "10",
      display: "none",
    });

    this.el.addEventListener("pointerdown", (e) => e.stopPropagation());
    document.body.appendChild(this.el);
  }

  sync(techList) {
    if (!techList) {
      this.el.style.display = "none";
      this.lastHtml = "";
      return;
    }

    this.el.style.display = "block";
    const rows = [
      `<div style="font-size:14px; font-weight:700; margin-bottom:8px; color:#2dd4bf;">🎓 Университет: Технологии</div>`,
    ];

    for (const tech of techList) {
      const borderCol = tech.unlocked
        ? "rgba(74, 222, 128, 0.4)"
        : tech.isResearching
          ? "rgba(56, 189, 248, 0.6)"
          : "rgba(255, 255, 255, 0.1)";

      const actionHtml = tech.unlocked
        ? `<span style="color:#4ade80; font-weight:700;">✔ Изучено</span>`
        : tech.isResearching
          ? `<span style="color:#38bdf8; font-weight:700;">⏳ ${tech.progress}%</span>`
          : tech.canStart
            ? `<button data-tech="${tech.id}" style="padding:4px 10px; border-radius:6px; border:none; background:#0ea5e9; color:#fff; font-weight:700; cursor:pointer;">Изучить</button>`
            : `<span style="color:#94a3b8; font-size:11px;">${tech.statusHint}</span>`;

      const barHtml = tech.isResearching
        ? `<div style="height:4px; background:#1e293b; border-radius:2px; margin-top:6px; overflow:hidden;">
             <div style="width:${tech.progress}%; height:100%; background:#38bdf8;"></div>
           </div>`
        : "";

      rows.push(`
        <div style="padding:8px; margin-bottom:6px; border-radius:8px; background:rgba(30, 41, 59, 0.75); border:1px solid ${borderCol};">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <b style="font-size:13px;">${tech.name}</b>
            ${actionHtml}
          </div>
          <div style="color:#cbd5e1; font-size:11px; margin-top:3px;">${tech.desc}</div>
          ${barHtml}
        </div>
      `);
    }

    const html = rows.join("");
    if (html === this.lastHtml) return;
    this.lastHtml = html;
    this.el.innerHTML = html;

    this.el.querySelectorAll("button[data-tech]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.onStartResearch?.(btn.dataset.tech);
      });
    });
  }
}

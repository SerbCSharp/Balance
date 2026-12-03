export class ResearchPanel {
  constructor({ onStartResearch }) {
    this.onStartResearch = onStartResearch;
    this.lastHtml = "";

    this.el = document.createElement("div");
    this.el.className = "research-panel";
    this.el.addEventListener("pointerdown", (e) => e.stopPropagation());
    document.body.appendChild(this.el);
  }

  sync(techList) {
    if (!techList) {
      this.el.classList.remove("is-visible");
      this.lastHtml = "";
      return;
    }

    this.el.classList.add("is-visible");
    const rows = [
      `<div class="research-title">🎓 Университет: Технологии</div>`,
    ];

    for (const tech of techList) {
      const cardStateClass = tech.unlocked
        ? "is-unlocked"
        : tech.isResearching
          ? "is-researching"
          : "";

      const actionHtml = tech.unlocked
        ? `<span class="tech-status text-green">✔ Изучено</span>`
        : tech.isResearching
          ? `<span class="tech-status text-blue">⏳ ${tech.progress}%</span>`
          : tech.canStart
            ? `<button data-tech="${tech.id}" class="tech-btn">Изучить</button>`
            : `<span class="tech-hint">${tech.statusHint}</span>`;

      const costHtml =
        !tech.unlocked && tech.costText
          ? `<div class="tech-cost">Расход: ${tech.costText}</div>`
          : "";

      const barHtml = tech.isResearching
        ? `<div class="tech-progress-track">
             <div class="tech-progress-fill" style="width:${tech.progress}%;"></div>
           </div>`
        : "";

      rows.push(`
        <div class="tech-card ${cardStateClass}">
          <div class="tech-header">
            <b class="tech-name">${tech.name}</b>
            ${actionHtml}
          </div>
          <div class="tech-desc">${tech.desc}</div>
          ${costHtml}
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

const ERA_TABS = [
  { era: 1, label: "Эпоха I" },
  { era: 2, label: "Эпоха II" },
  { era: 3, label: "Эпоха III" },
];

export class ResearchPanel {
  constructor({ onStartResearch }) {
    this.onStartResearch = onStartResearch;
    this.selectedEra = 1;
    this.lastTechList = null;
    this.lastHtml = "";

    this.el = document.createElement("div");
    this.el.className = "research-panel";
    this.el.addEventListener("pointerdown", (e) => e.stopPropagation());
    document.body.appendChild(this.el);
  }

  sync(techList) {
    this.lastTechList = techList;
    if (!techList) {
      this.el.classList.remove("is-visible");
      this.lastHtml = "";
      return;
    }

    this.el.classList.add("is-visible");

    const tabsHtml = ERA_TABS.map((tab) => {
      const eraTechs = techList.filter((t) => t.era === tab.era);
      const doneCount = eraTechs.filter((t) => t.unlocked).length;
      const isActive = this.selectedEra === tab.era;
      return `
        <button data-era="${tab.era}" class="era-tab ${isActive ? "is-active" : ""}">
          ${tab.label} (${doneCount}/${eraTechs.length})
        </button>
      `;
    }).join("");

    const rows = [
      `<div class="research-title">🎓 Университет: Технологии</div>`,
      `<div class="era-tabs">${tabsHtml}</div>`,
    ];

    const visibleTechs = techList.filter((t) => t.era === this.selectedEra);

    for (const tech of visibleTechs) {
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

    this.el.querySelectorAll("button[data-era]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.selectedEra = Number(btn.dataset.era);
        this.sync(this.lastTechList);
      });
    });

    this.el.querySelectorAll("button[data-tech]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.onStartResearch?.(btn.dataset.tech);
      });
    });
  }
}

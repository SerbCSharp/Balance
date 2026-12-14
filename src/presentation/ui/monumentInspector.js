import { RESOURCE_NAMES } from "./uiConstants.js";

export function renderMonumentRows(b) {
  const stages = b.config.stages || [];
  const totalStages = stages.length;
  const completedStages = Math.min(b.stageIndex || 0, totalStages);
  const currentStage = b.getCurrentMonumentStage();
  const effectiveCap = b.effectivePopulationCapacity;
  const maxCap = b.config.populationCapacity || 150;

  const rows = [
    `<div class="insp-row"><span>Этапы возведения:</span> <b>${completedStages} / ${totalStages}</b></div>`,
    `<div class="insp-row"><span>Жильцы купола:</span> <b>${b.residents ?? 0} / ${effectiveCap}</b> (макс. ${maxCap})</div>`,
  ];

  if (b.isDroneDelivery) {
    rows.push(
      `<div class="insp-row"><span>Логистика:</span> <b style="color:#38bdf8">🚁 Воздушный коридор дронов</b></div>`,
    );
  }

  if (currentStage) {
    const reqList = Object.entries(currentStage.cost || {})
      .map(
        ([res, reqQty]) =>
          `${RESOURCE_NAMES[res] || res}: <b>${b.stageDelivered?.[res] || 0}</b> / ${reqQty}`,
      )
      .join("<br>");

    rows.push(
      `<div class="insp-section"><b>Текущий этап: ${currentStage.name}</b><br>${reqList}</div>`,
    );
  } else {
    rows.push(
      `<div class="insp-section"><b style="color:#4ade80">🌿 Мегаполис полностью возведён!</b><br><span style="color:#cbd5e1">Замкнутая биосфера обеспечивает +${maxCap} жителей без потребности в обычных рынках.</span></div>`,
    );
  }

  return rows;
}

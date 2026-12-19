import {
  t,
  getResourceName,
  getMonumentStageName,
} from "../../infrastructure/i18n.js";

export function renderMonumentRows(b) {
  const stages = b.config.stages || Array.of();
  const totalStages = stages.length;
  const completedStages = Math.min(b.stageIndex || 0, totalStages);
  const currentStage = b.getCurrentMonumentStage();
  const effectiveCap = b.effectivePopulationCapacity;
  const maxCap = b.config.populationCapacity || 150;

  const rows = Array.of(
    `<div class="insp-row"><span>${t("inspMonStages")}</span> <b>${completedStages} / ${totalStages}</b></div>`,
    `<div class="insp-row"><span>${t("inspMonResidents")}</span> <b>${b.residents ?? 0} / ${effectiveCap}</b> ${t("inspMonMax", { max: maxCap })}</div>`,
  );

  if (b.isDroneDelivery) {
    rows.push(
      `<div class="insp-row"><span>${t("inspLogistics")}</span> <b style="color:#38bdf8">${t("inspDroneCorridor")}</b></div>`,
    );
  }

  if (currentStage) {
    const stageTitle = getMonumentStageName(currentStage.name);
    const materialsReady = b.isMonumentStageMaterialsReady();
    const buildTime = currentStage.buildTime || 0;

    if (materialsReady && buildTime > 0) {
      const progress = Math.min(buildTime, b.stageProgress || 0);
      const pct = Math.min(100, Math.round((progress / buildTime) * 100));
      const secLeft = Math.max(0, Math.ceil(buildTime - progress));

      rows.push(
        `<div class="insp-section">
          <b>${t("inspMonCurStage", { name: stageTitle })}</b>
          <div class="research-progress-wrap" style="margin-top:6px;">
            <div class="research-progress-label">
              <span>${t("inspMonBuilding")}</span>
              <b>${pct}% (${secLeft}s)</b>
            </div>
            <div class="research-progress-bar">
              <div class="research-progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
        </div>`,
      );
    } else {
      const reqList = Object.entries(currentStage.cost || {})
        .map(
          ([res, reqQty]) =>
            `${getResourceName(res)}: <b>${b.stageDelivered?.[res] || 0}</b> / ${reqQty}`,
        )
        .join("<br>");

      rows.push(
        `<div class="insp-section"><b>${t("inspMonCurStage", { name: stageTitle })}</b><br>${reqList}</div>`,
      );
    }
  } else {
    rows.push(
      `<div class="insp-section"><b style="color:#4ade80">${t("inspMonComplete")}</b><br><span style="color:#cbd5e1">${t("inspMonCompleteDesc", { max: maxCap })}</span></div>`,
    );
  }

  return rows;
}

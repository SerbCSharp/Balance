import {
  resolveBuildingInputs,
  resolveBuildingOutputs,
  resolveBuildingCycleTime,
} from "../../domain/services/buildingKind.js";
import { t, getResourceName } from "../../infrastructure/i18n.js";

export function getStatusInfo(status) {
  const map = {
    WORKING: { key: "stWorking", color: "#4ade80" },
    PAUSED: { key: "stPaused", color: "#94a3b8" },
    NO_ROAD: { key: "stNoRoad", color: "#f87171" },
    OUT_OF_RANGE: { key: "stOutOfRange", color: "#f87171" },
    NO_INPUTS: { key: "stNoInputs", color: "#fbbf24" },
    OUTPUT_FULL: { key: "stOutputFull", color: "#c084fc" },
    NO_POWER: { key: "stNoPower", color: "#f87171" },
    NO_WORKERS: { key: "stNoWorkers", color: "#f87171" },
    SHUTDOWN: { key: "stShutdown", color: "#ef4444" },
    IDLE: { key: "stIdle", color: "#94a3b8" },
  };
  const item = map[status] || map.IDLE;
  return { text: t(item.key), color: item.color };
}

export function formatCost(costMap) {
  return Object.entries(costMap || {})
    .map(([res, qty]) => `${getResourceName(res)}: ${qty}`)
    .join(", ");
}

export function formatRateNumber(val) {
  const rounded = Math.round(val * 10) / 10;
  return Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(1);
}

export function formatBuildingThroughput(
  cfg,
  multiplier = 1.0,
  unlockedTechs = null,
) {
  const cycleTime = resolveBuildingCycleTime(cfg, unlockedTechs);
  const cyclesPerMin = (60 / cycleTime) * multiplier;
  const activeInputs = resolveBuildingInputs(cfg, unlockedTechs);
  const activeOutputs = resolveBuildingOutputs(cfg, unlockedTechs);
  const unit = t("minShort");

  const inputsList = Object.entries(activeInputs).map(
    ([res, qty]) =>
      `${formatRateNumber(qty * cyclesPerMin)} ${getResourceName(res).toLowerCase()}/${unit}`,
  );

  const outputsList = Object.entries(activeOutputs || {}).map(
    ([res, qty]) =>
      `${formatRateNumber(qty * cyclesPerMin)} ${getResourceName(res).toLowerCase()}/${unit}`,
  );

  if (cfg.powerOutput) {
    outputsList.push(`⚡ ${cfg.powerOutput} MW`);
  }

  if (inputsList.length > 0 && outputsList.length > 0) {
    return t("tpBoth", {
      in: inputsList.join(" + "),
      out: outputsList.join(" + "),
    });
  }
  if (outputsList.length > 0) {
    return t("tpOut", { out: outputsList.join(" + ") });
  }
  if (inputsList.length > 0) {
    return t("tpIn", { in: inputsList.join(" + ") });
  }
  return "";
}
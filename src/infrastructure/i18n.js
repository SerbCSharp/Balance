import { RESOURCE_NAMES } from "../domain/config/resources.js";
import { BALANCE_CONFIG } from "../domain/config/balance.js";
import { TECH_TREE_CONFIG } from "../domain/config/techTree.js";
import { RU_LOCALE } from "./locales/ru.js";
import { EN_LOCALE } from "./locales/en.js";

function detectInitialLanguage() {
  try {
    const lang = (navigator.language || "").toLowerCase();
    return lang.startsWith("ru") ? "ru" : "en";
  } catch {
    return "ru";
  }
}

let currentLanguage = detectInitialLanguage();
let activeUnlockedTechs = null;

export function setActiveUnlockedTechs(unlockedTechs) {
  activeUnlockedTechs = unlockedTechs;
}

function getTechEra(techId) {
  return TECH_TREE_CONFIG?.[techId]?.era ?? Infinity;
}

function resolveStageNameKey(buildingId, beforeTechId = null) {
  const cfg = BALANCE_CONFIG.buildings?.[buildingId];
  const stages = cfg?.stageNames;
  if (!Array.isArray(stages) || !activeUnlockedTechs) return buildingId;

  const limitEra = beforeTechId ? getTechEra(beforeTechId) : Infinity;
  let resolvedKey = buildingId;
  for (const item of stages) {
    if (!item?.afterTech || !item.nameKey) continue;
    if (beforeTechId) {
      if (item.afterTech === beforeTechId) break;
      if (getTechEra(item.afterTech) >= limitEra) break;
    }
    if (activeUnlockedTechs.has(item.afterTech)) {
      resolvedKey = item.nameKey;
    }
  }
  return resolvedKey;
}

export function getLanguage() {
  return currentLanguage;
}

export function setLanguage(lang) {
  if (lang === "ru" || lang === "en") {
    currentLanguage = lang;
  }
  return currentLanguage;
}

export function t(key, params = null) {
  const dict = currentLanguage === "en" ? EN_LOCALE.ui : RU_LOCALE.ui;
  let str = dict[key] ?? RU_LOCALE.ui[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
  }
  return str;
}

export function getResourceName(resId) {
  if (currentLanguage === "en") {
    return EN_LOCALE.resources[resId] || RESOURCE_NAMES[resId] || resId;
  }
  return RESOURCE_NAMES[resId] || resId;
}

export function getBuildingName(
  buildingId,
  fallbackName = "",
  beforeTechId = null,
) {
  const effectiveKey = resolveStageNameKey(buildingId, beforeTechId);
  if (currentLanguage === "en") {
    return (
      EN_LOCALE.buildings?.[effectiveKey] ||
      EN_LOCALE.buildings?.[buildingId] ||
      fallbackName ||
      buildingId
    );
  }
  return RU_LOCALE.buildings?.[effectiveKey] || fallbackName || buildingId;
}

export function getBuildingDesc(buildingId) {
  const effectiveKey = resolveStageNameKey(buildingId);
  const dict =
    currentLanguage === "en"
      ? EN_LOCALE.buildingDescs
      : RU_LOCALE.buildingDescs;
  return (
    dict?.[effectiveKey] ||
    dict?.[buildingId] ||
    RU_LOCALE.buildingDescs?.[effectiveKey] ||
    RU_LOCALE.buildingDescs?.[buildingId] ||
    ""
  );
}

export function getRoadName(roadId, fallbackName = "") {
  if (currentLanguage === "en") {
    return EN_LOCALE.roads[roadId] || fallbackName || roadId;
  }
  return fallbackName || roadId;
}

export function getRoadDesc(roadId) {
  const dict =
    currentLanguage === "en" ? EN_LOCALE.roadDescs : RU_LOCALE.roadDescs;
  return dict?.[roadId] || RU_LOCALE.roadDescs?.[roadId] || "";
}

export function getTechName(techId, fallbackName = "") {
  if (currentLanguage === "en") {
    return EN_LOCALE.techs[techId] || fallbackName || techId;
  }
  return fallbackName || techId;
}

export function getTechDesc(techId) {
  const dict =
    currentLanguage === "en" ? EN_LOCALE.techDescs : RU_LOCALE.techDescs;
  return dict?.[techId] || RU_LOCALE.techDescs?.[techId] || "";
}

export function getCategoryName(catId, fallbackName = "") {
  if (currentLanguage === "en") {
    return EN_LOCALE.categories[catId] || fallbackName || catId;
  }
  return fallbackName || catId;
}

export function getEraTitle(era) {
  const map = currentLanguage === "en" ? EN_LOCALE.eras : RU_LOCALE.eras;
  return map[era] || `Era ${era}`;
}

export function getShipTierName(tier) {
  const map = currentLanguage === "en" ? EN_LOCALE.ships : RU_LOCALE.ships;
  return map[tier] || tier;
}

export function getTransportTierName(tier) {
  const map =
    currentLanguage === "en" ? EN_LOCALE.transports : RU_LOCALE.transports;
  return map[tier] || tier;
}

export function getDepositName(depositId, genitive = false) {
  if (currentLanguage === "en") {
    return EN_LOCALE.deposits[depositId] || depositId;
  }
  const map = genitive ? RU_LOCALE.depositsGenitive : RU_LOCALE.deposits;
  return map[depositId] || depositId;
}

export function getMonumentStageName(ruName) {
  if (currentLanguage === "en") {
    return EN_LOCALE.monumentStages[ruName] || ruName;
  }
  return ruName;
}

import { getBuildingSpec } from "./BuildingCatalog.js";
import { getResourceName } from "./ResourceNames.js";

const RAW_TECH_CATALOG = [
  // --- Эпоха I: Раннее Новое время ---
  {
    id: "IRON_PLOW",
    era: 1,
    name: "Железный плуг",
    ticksNeeded: 24,
    researchCostPerTick: { iron: 0.25 },
    requiresTech: null,
    targetBuildings: ["FARM"],
    targetTier: 2,
    upgradeCost: { brick: 10, iron: 8 },
    bonuses: {
      outputMultiplier: 2.0,
    },
  },
  {
    id: "GEAR_DRIVE",
    era: 1,
    name: "Шестерёнчатый привод",
    ticksNeeded: 30,
    researchCostPerTick: { brick: 0.3, iron: 0.3 },
    requiresTech: null,
    targetBuildings: ["MILL"],
    targetTier: 2,
    upgradeCost: { brick: 18, iron: 10 },
    bonuses: {
      outputMultiplier: 2.5,
      inputMultiplier: 6.0 / 2.6,
    },
  },
  {
    id: "VAULTED_OVENS",
    era: 1,
    name: "Сводчатые печи",
    ticksNeeded: 30,
    researchCostPerTick: { brick: 0.5, iron: 0.2 },
    requiresTech: null,
    targetBuildings: ["BAKERY"],
    targetTier: 2,
    upgradeCost: { brick: 25, iron: 8 },
    bonuses: {
      outputMultiplier: 2.0,
    },
  },
  {
    id: "SPRUNG_CARTS",
    era: 1,
    name: "Рессорные повозки",
    ticksNeeded: 36,
    researchCostPerTick: { brick: 0.4, iron: 0.35 },
    requiresTech: "GEAR_DRIVE",
    targetBuildings: ["WAREHOUSE"],
    targetTier: 2,
    upgradeCost: { brick: 20, iron: 12 },
    bonuses: {
      maxBatch: 24.0,
      storageMultiplier: 2.0,
      cartSpeedMultiplier: 1.5,
    },
  },

  // --- Эпоха II: Промышленная революция ---
  {
    id: "STEAM_ENGINE",
    era: 2,
    name: "Паровая машина",
    ticksNeeded: 40,
    researchCostPerTick: { brick: 0.6, iron: 0.5 },
    requiresTech: "IRON_PLOW",
    targetBuildings: ["IRON_MINE", "CLAY_PIT"],
    targetTier: 2,
    upgradeCost: { brick: 22, iron: 16 },
    bonuses: {
      outputMultiplier: 2.0,
      toolMultiplier: 1.5,
    },
  },
  {
    id: "BESSEMER_PROCESS",
    era: 2,
    name: "Бессемеровский процесс",
    ticksNeeded: 44,
    researchCostPerTick: { brick: 0.8, iron: 0.6 },
    requiresTech: "VAULTED_OVENS",
    targetBuildings: ["SMITHY"],
    targetTier: 2,
    upgradeCost: { brick: 30, iron: 18 },
    bonuses: {
      outputMultiplier: 2.5,
      inputMultiplier: 1.875,
    },
  },
  {
    id: "HOFFMANN_KILN",
    era: 2,
    name: "Кольцевая печь",
    ticksNeeded: 40,
    researchCostPerTick: { brick: 0.9, iron: 0.4 },
    requiresTech: "VAULTED_OVENS",
    targetBuildings: ["BRICKWORKS"],
    targetTier: 2,
    upgradeCost: { brick: 35, iron: 14 },
    bonuses: {
      outputMultiplier: 2.5,
    },
  },
  {
    id: "STEAM_TRACTORS",
    era: 2,
    name: "Паровые тягачи",
    ticksNeeded: 50,
    researchCostPerTick: { brick: 0.8, iron: 0.8 },
    requiresTech: "SPRUNG_CARTS",
    targetBuildings: ["WAREHOUSE"],
    targetTier: 3,
    upgradeCost: { brick: 30, iron: 24 },
    bonuses: {
      maxBatch: 40.0,
      storageMultiplier: 3.0,
      cartSpeedMultiplier: 2.0,
    },
  },

  // --- Эпоха III: Индустриальная эпоха (XX век) ---
  {
    id: "MINERAL_FERTILIZERS",
    era: 3,
    name: "Минеральные удобрения",
    ticksNeeded: 50,
    researchCostPerTick: { brick: 1.0, iron: 1.0 },
    requiresTech: "STEAM_ENGINE",
    targetBuildings: ["FARM"],
    targetTier: 3,
    upgradeCost: { brick: 30, iron: 25 },
    bonuses: {
      outputMultiplier: 4.0,
      toolMultiplier: 2.0,
    },
  },
  {
    id: "ELECTRIFICATION",
    era: 3,
    name: "Электрификация",
    ticksNeeded: 60,
    researchCostPerTick: { brick: 1.2, iron: 1.2 },
    requiresTech: "BESSEMER_PROCESS",
    targetBuildings: ["MILL", "BAKERY", "SMITHY", "BRICKWORKS"],
    targetTier: 3,
    upgradeCost: { brick: 45, iron: 35 },
    bonuses: {
      outputMultiplier: 4.0,
      inputMultiplier: 3.2,
      cartSpeedMultiplier: 2.5,
    },
  },
  {
    id: "DEPARTMENT_STORES",
    era: 3,
    name: "Универмаги",
    ticksNeeded: 48,
    researchCostPerTick: { brick: 1.0, iron: 0.8 },
    requiresTech: "ELECTRIFICATION",
    targetBuildings: ["MARKET"],
    targetTier: 2,
    upgradeCost: { brick: 35, iron: 20 },
    bonuses: {
      serviceRadius: 10,
      storageMultiplier: 2.0,
    },
  },
  {
    id: "APARTMENT_BLOCKS",
    era: 3,
    name: "Многоквартирные дома",
    ticksNeeded: 56,
    researchCostPerTick: { brick: 1.5, iron: 1.0 },
    requiresTech: "HOFFMANN_KILN",
    targetBuildings: ["HOUSE"],
    targetTier: 3,
    upgradeCost: { brick: 40, iron: 20 },
    bonuses: {
      residentsMultiplier: 4,
    },
  },
];

function formatTechDesc(tech) {
  if (tech.desc) return tech.desc;

  const names = (tech.targetBuildings || [])
    .map((type) => getBuildingSpec(type)?.name)
    .filter(Boolean);
  if (names.length === 0) return "";

  const b = tech.bonuses || {};
  const parts = [];

  if (b.outputMultiplier) {
    parts.push(`выработка ×${b.outputMultiplier}`);
  }
  if (b.maxBatch) {
    parts.push(`груз ${b.maxBatch} т`);
  }
  if (b.storageMultiplier) {
    parts.push(`вместимость ×${b.storageMultiplier}`);
  }
  if (b.serviceRadius) {
    parts.push(`радиус ${b.serviceRadius} кл.`);
  }
  if (b.residentsMultiplier) {
    parts.push(`${4 * b.residentsMultiplier} жителей`);
  }
  if (b.cartSpeedMultiplier) {
    parts.push(`скорость транспорта ×${b.cartSpeedMultiplier}`);
  }

  let recipeHint = "";
  if (b.inputMultiplier && tech.targetBuildings.length === 1) {
    const building = getBuildingSpec(tech.targetBuildings[0]);
    if (building?.consumes && building?.produces) {
      const newIn = +(building.consumes.amount * b.inputMultiplier).toFixed(2);
      const newOut = +(
        building.produces.amount * (b.outputMultiplier || 1)
      ).toFixed(2);
      const inName = getResourceName(building.consumes.resource).toLowerCase();
      const outName = getResourceName(building.produces.resource).toLowerCase();
      recipeHint = ` (${newIn} т ${inName} → ${newOut} т ${outName})`;
    }
  }

  return `${names.join(", ")} Ур. ${tech.targetTier}: ${parts.join(", ")}${recipeHint}`;
}

export const TECH_CATALOG = RAW_TECH_CATALOG.map((tech) => ({
  ...tech,
  desc: formatTechDesc(tech),
}));

export function getTechSpec(id) {
  return TECH_CATALOG.find((t) => t.id === id) || null;
}

export function getUpgradeTechForBuilding(buildingType, targetTier = 2) {
  return (
    TECH_CATALOG.find(
      (t) =>
        t.targetBuildings?.includes(buildingType) &&
        t.targetTier === targetTier,
    ) || null
  );
}

export function hasAnyUpgradeForBuilding(buildingType) {
  return TECH_CATALOG.some((t) => t.targetBuildings?.includes(buildingType));
}

export function getGlobalCartSpeedMultiplier(unlockedTechs) {
  let maxMult = 1;
  for (const tech of TECH_CATALOG) {
    if (unlockedTechs.has(tech.id) && tech.bonuses?.cartSpeedMultiplier) {
      maxMult = Math.max(maxMult, tech.bonuses.cartSpeedMultiplier);
    }
  }
  return maxMult;
}

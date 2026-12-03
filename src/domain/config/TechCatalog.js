import { getBuildingSpec } from "./BuildingCatalog.js";
import { getResourceName } from "./ResourceNames.js";

const RAW_TECH_CATALOG = [
  {
    id: "IRON_PLOW",
    name: "Железный плуг",
    ticksNeeded: 12,
    researchCostPerTick: { iron: 0.25 },
    requiresTech: null,
    targetBuilding: "FARM",
    upgradeCost: { brick: 10, iron: 8 },
    bonuses: {
      outputMultiplier: 2.0,
    },
  },
  {
    id: "GEAR_DRIVE",
    name: "Шестерёнчатый привод",
    ticksNeeded: 15,
    researchCostPerTick: { brick: 0.3, iron: 0.3 },
    requiresTech: null,
    targetBuilding: "MILL",
    upgradeCost: { brick: 18, iron: 10 },
    bonuses: {
      outputMultiplier: 2.5,
      inputMultiplier: 6.0 / 2.6,
    },
  },
  {
    id: "VAULTED_OVENS",
    name: "Сводчатые печи",
    ticksNeeded: 15,
    researchCostPerTick: { brick: 0.5, iron: 0.2 },
    requiresTech: null,
    targetBuilding: "BAKERY",
    upgradeCost: { brick: 25, iron: 8 },
    bonuses: {
      outputMultiplier: 2.0,
    },
  },
  {
    id: "SPRUNG_CARTS",
    name: "Рессорные повозки",
    ticksNeeded: 18,
    researchCostPerTick: { brick: 0.4, iron: 0.35 },
    requiresTech: "GEAR_DRIVE",
    targetBuilding: "WAREHOUSE",
    upgradeCost: { brick: 20, iron: 12 },
    bonuses: {
      maxBatch: 12.0,
      storageMultiplier: 2.0,
      cartSpeedMultiplier: 1.5,
    },
  },
];

function formatTechDesc(tech) {
  if (tech.desc) return tech.desc;

  const building = getBuildingSpec(tech.targetBuilding);
  if (!building) return "";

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
  if (b.cartSpeedMultiplier) {
    parts.push(`скорость повозок ×${b.cartSpeedMultiplier}`);
  }

  let recipeHint = "";
  if (b.inputMultiplier && building.consumes && building.produces) {
    const newIn = +(building.consumes.amount * b.inputMultiplier).toFixed(1);
    const newOut = +(
      building.produces.amount * (b.outputMultiplier || 1)
    ).toFixed(1);
    const inName = getResourceName(building.consumes.resource).toLowerCase();
    const outName = getResourceName(building.produces.resource).toLowerCase();
    recipeHint = ` (${newIn} т ${inName} → ${newOut} т ${outName})`;
  }

  return `${building.name} Ур. 2: ${parts.join(", ")}${recipeHint}`;
}

export const TECH_CATALOG = RAW_TECH_CATALOG.map((tech) => ({
  ...tech,
  desc: formatTechDesc(tech),
}));

export function getTechSpec(id) {
  return TECH_CATALOG.find((t) => t.id === id) || null;
}

export function getUpgradeTechForBuilding(buildingType) {
  return TECH_CATALOG.find((t) => t.targetBuilding === buildingType) || null;
}

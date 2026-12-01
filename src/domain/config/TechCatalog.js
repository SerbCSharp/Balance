export const TECH_CATALOG = [
  {
    id: "IRON_PLOW",
    name: "Железный плуг",
    desc: "Открывает модернизацию Ферм до Ур. 2 (урожайность ×2)",
    ticksNeeded: 12,
    requiredResources: ["iron"],
    requiresTech: null,
    targetBuilding: "FARM",
    upgradeCost: { money: 200, iron: 4 },
    bonuses: {
      outputMultiplier: 2.0,
    },
  },
  {
    id: "GEAR_DRIVE",
    name: "Шестерёнчатый привод",
    desc: "Мельница Ур. 2: помол ×2.5 и меньше потерь (1.2 т зерна → 1.0 т муки)",
    ticksNeeded: 15,
    requiredResources: ["iron"],
    requiresTech: null,
    targetBuilding: "MILL",
    upgradeCost: { money: 350, iron: 6 },
    bonuses: {
      outputMultiplier: 2.5,
      inputMultiplier: 6.0 / 2.6,
    },
  },
  {
    id: "VAULTED_OVENS",
    name: "Сводчатые печи",
    desc: "Пекарня Ур. 2: выпечка ×2 и экономия дров (содержание −30%)",
    ticksNeeded: 15,
    requiredResources: ["brick", "iron"],
    requiresTech: null,
    targetBuilding: "BAKERY",
    upgradeCost: { money: 350, brick: 6, iron: 3 },
    bonuses: {
      outputMultiplier: 2.0,
      upkeepMultiplier: 0.7,
    },
  },
  {
    id: "SPRUNG_CARTS",
    name: "Рессорные повозки",
    desc: "Открывает Торговый узел Ур. 2 (груз 12 т и скорость ×1.5)",
    ticksNeeded: 18,
    requiredResources: ["iron"],
    requiresTech: "GEAR_DRIVE",
    targetBuilding: "MARKET",
    upgradeCost: { money: 450, iron: 6 },
    bonuses: {
      maxBatch: 12.0,
      cartSpeedMultiplier: 1.5,
    },
  },
];

export function getTechSpec(id) {
  return TECH_CATALOG.find((t) => t.id === id) || null;
}

export function getUpgradeTechForBuilding(buildingType) {
  return TECH_CATALOG.find((t) => t.targetBuilding === buildingType) || null;
}


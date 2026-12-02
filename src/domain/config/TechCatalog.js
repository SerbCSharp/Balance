export const TECH_CATALOG = [
  {
    id: "IRON_PLOW",
    name: "Железный плуг",
    desc: "Открывает модернизацию Ферм до Ур. 2 (урожайность ×2)",
    ticksNeeded: 12,
    requiredResources: ["iron"],
    requiresTech: null,
    targetBuilding: "FARM",
    upgradeCost: { iron: 4 },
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
    upgradeCost: { iron: 6 },
    bonuses: {
      outputMultiplier: 2.5,
      inputMultiplier: 6.0 / 2.6,
    },
  },
  {
    id: "VAULTED_OVENS",
    name: "Сводчатые печи",
    desc: "Пекарня Ур. 2: выпечка ×2",
    ticksNeeded: 15,
    requiredResources: ["brick", "iron"],
    requiresTech: null,
    targetBuilding: "BAKERY",
    upgradeCost: { brick: 6, iron: 3 },
    bonuses: {
      outputMultiplier: 2.0,
    },
  },
  {
    id: "SPRUNG_CARTS",
    name: "Рессорные повозки",
    desc: "Открывает Склад Ур. 2 (груз 12 т, вместимость ×2 и скорость ×1.5)",
    ticksNeeded: 18,
    requiredResources: ["iron"],
    requiresTech: "GEAR_DRIVE",
    targetBuilding: "WAREHOUSE",
    upgradeCost: { iron: 6 },
    bonuses: {
      maxBatch: 12.0,
      storageMultiplier: 2.0,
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

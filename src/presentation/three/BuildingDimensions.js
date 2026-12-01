const DIMENSIONS = {
  ROAD: { w: 1.96, h: 0.08, d: 1.96 },
  MARKET: { w: 1.85, h: 1.5, d: 1.85 },
  HOUSE: { w: 1.3, h: 1.3, d: 1.1 },
  UNIVERSITY: { w: 1.85, h: 1.9, d: 1.65 },
  FARM: { w: 1.88, h: 0.5, d: 1.88 },
  MILL: { w: 1.2, h: 1.85, d: 1.2 },
  BAKERY: { w: 1.45, h: 1.45, d: 1.25 },
  CLAY_PIT: { w: 1.82, h: 0.65, d: 1.82 },
  BRICKWORKS: { w: 1.6, h: 1.4, d: 1.4 },
  IRON_MINE: { w: 1.4, h: 1.2, d: 1.4 },
  SMITHY: { w: 1.55, h: 1.35, d: 1.35 },
  DEFAULT: { w: 1.4, h: 0.9, d: 1.4 },
};

export function getBuildingDimensions(type) {
  return DIMENSIONS[type] || DIMENSIONS.DEFAULT;
}

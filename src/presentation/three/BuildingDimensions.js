const DIMENSIONS = {
  ROAD: { w: 1.95, h: 0.06, d: 1.95 },
  MARKET: { w: 1.75, h: 1.25, d: 1.75 },
  DEFAULT: { w: 1.4, h: 0.9, d: 1.4 },
};

export function getBuildingDimensions(type) {
  return DIMENSIONS[type] || DIMENSIONS.DEFAULT;
}

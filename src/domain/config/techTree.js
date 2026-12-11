import { ERA1_TECHS } from "./techs/era1.js";
import { ERA2_TECHS } from "./techs/era2.js";
import { ERA3_TECHS } from "./techs/era3.js";
import { ROADMAP_TECHS } from "./techs/era4_5.js";

export const MAX_ACTIVE_ERA = 3;

const ALL_TECHS = {
  ...ERA1_TECHS,
  ...ERA2_TECHS,
  ...ERA3_TECHS,
  ...ROADMAP_TECHS,
};

export const TECH_TREE_CONFIG = Object.fromEntries(
  Object.entries(ALL_TECHS).filter(([, tech]) => tech.era <= MAX_ACTIVE_ERA),
);

export const FUTURE_TECH_TREE_CONFIG = Object.fromEntries(
  Object.entries(ALL_TECHS).filter(([, tech]) => tech.era > MAX_ACTIVE_ERA),
);

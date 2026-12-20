import { ERA1_TECHS } from "./techs/era1.js";
import { ERA2_TECHS } from "./techs/era2.js";
import { ERA3_TECHS } from "./techs/era3.js";
import { ERA4_TECHS } from "./techs/era4.js";
import { ERA5_TECHS } from "./techs/era5.js";
import { ERA6_TECHS } from "./techs/era6.js";

export const MAX_ACTIVE_ERA = 6;

const ALL_TECHS = {
  ...ERA1_TECHS,
  ...ERA2_TECHS,
  ...ERA3_TECHS,
  ...ERA4_TECHS,
  ...ERA5_TECHS,
  ...ERA6_TECHS,
};

export const TECH_TREE_CONFIG = Object.fromEntries(
  Object.entries(ALL_TECHS).filter(([, tech]) => tech.era <= MAX_ACTIVE_ERA),
);

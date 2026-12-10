import { ERA1_TECHS } from "./techs/era1.js";
import { ERA2_TECHS } from "./techs/era2.js";
import { ERA3_TECHS } from "./techs/era3.js";
import { ROADMAP_TECHS } from "./techs/era4_5.js";

export const TECH_TREE_CONFIG = {
  ...ERA1_TECHS,
  ...ERA2_TECHS,
  ...ERA3_TECHS,
  ...ROADMAP_TECHS,
};

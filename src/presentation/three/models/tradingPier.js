import * as THREE from "three";
import { buildMedievalPier } from "./stages/medievalPier.js";
import { buildIndustrialPier } from "./stages/industrialPier.js";
import { buildModernPier } from "./stages/modernPier.js";
import { buildFuturisticPier } from "./stages/futuristicPier.js";
import {
  buildCogModel,
  buildCarrackModel,
  buildSteamerModel,
  buildCargoShipModel,
  buildContainerShipModel,
  buildHydroTrimaranModel,
} from "./shipModels.js";

export function buildTradingPier(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const deckWood = 0xb45309;
  const sailCream = 0xfef3c7;

  // 1. Конструкция самого пирса: средневековый -> индустриальный -> современный -> автономный хаб
  const medievalPier = buildMedievalPier();
  const industrialPier = buildIndustrialPier();
  const modernPier = buildModernPier();
  const futuristicPier = buildFuturisticPier();
  industrialPier.visible = false;
  modernPier.visible = false;
  futuristicPier.visible = false;

  g.add(medievalPier, industrialPier, modernPier, futuristicPier);
  g.userData.rotor = medievalPier.userData.rotor;
  g.userData.rotorAxis = "x";
  g.userData.eraModels = {
    medieval: medievalPier,
    industrial: industrialPier,
    modern: modernPier,
    futuristic: futuristicPier,
  };

  // 2. Корабль у края пирса: когг -> каракка -> пароход -> сухогруз -> контейнеровоз -> водородный тримаран
  const shipGroup = new THREE.Group();
  shipGroup.position.set(0.45, -0.18, 1.85);

  const cogGroup = buildCogModel(darkWood, oakWood, deckWood, sailCream);
  const carrackGroup = buildCarrackModel(
    darkWood,
    oakWood,
    deckWood,
    sailCream,
  );
  const steamerGroup = buildSteamerModel(deckWood);
  const cargoShipGroup = buildCargoShipModel();
  const containerShipGroup = buildContainerShipModel();
  const hydroTrimaranGroup = buildHydroTrimaranModel();

  carrackGroup.visible = false;
  steamerGroup.visible = false;
  cargoShipGroup.visible = false;
  containerShipGroup.visible = false;
  hydroTrimaranGroup.visible = false;

  shipGroup.add(
    cogGroup,
    carrackGroup,
    steamerGroup,
    cargoShipGroup,
    containerShipGroup,
    hydroTrimaranGroup,
  );
  g.add(shipGroup);

  g.userData.shipGroup = shipGroup;
  g.userData.shipModels = {
    cog: cogGroup,
    carrack: carrackGroup,
    steamer: steamerGroup,
    cargo_ship: cargoShipGroup,
    container_ship: containerShipGroup,
    hydro_trimaran: hydroTrimaranGroup,
  };

  return 0.78;
}

import * as THREE from "three";
import {
  buildMedievalPierModel,
  buildIndustrialPierModel,
  buildModernPierModel,
} from "./pierModels.js";
import {
  buildCogModel,
  buildCarrackModel,
  buildSteamerModel,
  buildCargoShipModel,
  buildContainerShipModel,
} from "./shipModels.js";

export function buildTradingPier(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const deckWood = 0xb45309;
  const sailCream = 0xfef3c7;

  // 1. Конструкция самого пирса: средневековый -> индустриальный -> современный бетонный
  const medievalPier = buildMedievalPierModel();
  const industrialPier = buildIndustrialPierModel();
  const modernPier = buildModernPierModel();
  industrialPier.visible = false;
  modernPier.visible = false;

  g.add(medievalPier, industrialPier, modernPier);
  g.userData.modernAfterTech = "petrochemistry";
  g.userData.eraModels = {
    medieval: medievalPier,
    industrial: industrialPier,
    modern: modernPier,
  };

  // 2. Корабль у края пирса: когг -> каракка -> пароход -> сухогруз -> контейнеровоз
  const shipGroup = new THREE.Group();
  shipGroup.position.set(0.42, -0.18, 1.72);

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

  carrackGroup.visible = false;
  steamerGroup.visible = false;
  cargoShipGroup.visible = false;
  containerShipGroup.visible = false;

  shipGroup.add(
    cogGroup,
    carrackGroup,
    steamerGroup,
    cargoShipGroup,
    containerShipGroup,
  );
  g.add(shipGroup);

  g.userData.shipGroup = shipGroup;
  g.userData.shipModels = {
    cog: cogGroup,
    carrack: carrackGroup,
    steamer: steamerGroup,
    cargo_ship: cargoShipGroup,
    container_ship: containerShipGroup,
  };

  return 0.72;
}
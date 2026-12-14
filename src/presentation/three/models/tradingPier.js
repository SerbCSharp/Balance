import * as THREE from "three";
import {
  buildMedievalPierModel,
  buildIndustrialPierModel,
} from "./pierModels.js";
import {
  buildCogModel,
  buildCarrackModel,
  buildSteamerModel,
} from "./shipModels.js";

export function buildTradingPier(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const deckWood = 0xb45309;
  const sailCream = 0xfef3c7;

  // 1. Конструкция самого пирса: единый механизм eraModels
  const medievalPier = buildMedievalPierModel();
  const industrialPier = buildIndustrialPierModel();
  industrialPier.visible = false;

  g.add(medievalPier, industrialPier);
  g.userData.eraModels = {
    medieval: medievalPier,
    industrial: industrialPier,
    modern: industrialPier,
  };

  // 2. Корабль у края пирса: когг -> каракка -> стальной пароход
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

  carrackGroup.visible = false;
  steamerGroup.visible = false;

  shipGroup.add(cogGroup, carrackGroup, steamerGroup);
  g.add(shipGroup);

  g.userData.shipGroup = shipGroup;
  g.userData.shipModels = {
    cog: cogGroup,
    carrack: carrackGroup,
    steamer: steamerGroup,
    cargo_ship: steamerGroup,
    container_ship: steamerGroup,
  };

  return 0.72;
}

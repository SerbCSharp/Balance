// src/main.js
import { EventBus } from "./application/EventBus.js";
import { GameLoop } from "./application/GameLoop.js";
import { BALANCE_CONFIG } from "./domain/config/balanceConfig.js";
import { GridMap } from "./domain/world/GridMap.js";
import { Building } from "./domain/entities/Building.js";
import { LogisticsSystem } from "./domain/systems/LogisticsSystem.js";
import { ResearchSystem } from "./domain/systems/ResearchSystem.js";
import { SceneView } from "./presentation/SceneView.js";

// 1. Инициализация слоев
const eventBus = new EventBus();
const map = new GridMap(10, 10, eventBus);
const logistics = new LogisticsSystem(map, eventBus, BALANCE_CONFIG.logistics);
const research = new ResearchSystem(eventBus);
const view = new SceneView(document.body, 10, 10, eventBus);

// 2. Подписки на события домена
eventBus.on("RESOURCE_DELIVERED", (d) => {
  console.log(
    `Доставлено: ${d.resource}. Досок на лесопилке: ${sawmill.outputBuffer}`,
  );
});

eventBus.on("TECH_RESEARCHED", (tech) => {
  console.log(`Изучена технология: ${tech.name}!`);
});

// Проверка работы дерева технологий на старте
console.log("Доступные на старте здания:", [...research.unlockedBuildings]);
console.log(
  "Доступные для изучения технологии:",
  research.getAvailableTechs().map((t) => t.name),
);

// 3. Тестовая сцена: Лесоруб -> Дорога -> Лесопилка
const lumberjack = new Building({
  id: 1,
  type: "lumberjack",
  x: 2,
  y: 2,
  ...BALANCE_CONFIG.buildings.lumberjack,
});

const sawmill = new Building({
  id: 2,
  type: "sawmill",
  x: 6,
  y: 2,
  ...BALANCE_CONFIG.buildings.sawmill,
});

map.placeBuilding(lumberjack);
map.placeBuilding(sawmill);
logistics.registerBuilding(lumberjack);
logistics.registerBuilding(sawmill);

// Соединяем их дорогой (тайлы y=3 под зданиями)
for (let x = 2; x <= 6; x++) {
  map.buildRoad(x, 3);
}

// 4. Запуск игрового цикла
const gameLoop = new GameLoop(
  (dt) => {
    lumberjack.update(dt);
    sawmill.update(dt);
    logistics.update(dt);
  },
  () => view.render(),
);

gameLoop.start();

import { EventBus } from './application/EventBus.js';
import { GameLoop } from './application/GameLoop.js';
import { BALANCE_CONFIG } from './domain/config/balanceConfig.js';
import { GridMap } from './domain/world/GridMap.js';
import { ResourceManager } from './domain/systems/ResourceManager.js';
import { LogisticsSystem } from './domain/systems/LogisticsSystem.js';
import { ResearchSystem } from './domain/systems/ResearchSystem.js';
import { WorldSystem } from './domain/systems/WorldSystem.js';
import { SceneView } from './presentation/three/SceneView.js';
import { HudView } from './presentation/ui/HudView.js';

// 1. Инициализация слоев
const eventBus = new EventBus();
const map = new GridMap(32, 32, eventBus);
const resources = new ResourceManager(BALANCE_CONFIG.startingResources, eventBus);
const logistics = new LogisticsSystem(map, eventBus, BALANCE_CONFIG.baseCartSpeed);
const research = new ResearchSystem(eventBus, BALANCE_CONFIG.startingScience);
const world = new WorldSystem(map, resources, logistics, research);

const view = new SceneView(document.body, map, eventBus);
const hud = new HudView(eventBus, research, resources);

// 2. Обработка клика по острову
view.onTileClick = (x, y) => {
    if (hud.selectedTool === 'dirt_road') {
        world.tryBuildRoad(x, y);
    } else {
        world.tryBuildBuilding(hud.selectedTool, x, y);
    }
};

// 3. Запуск игрового цикла
const gameLoop = new GameLoop(
    (dt) => {
        world.update(dt);
        logistics.update(dt);
    },
    () => view.render()
);

gameLoop.start();

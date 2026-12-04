import { BALANCE_CONFIG } from '../config/balanceConfig.js';
import { Building } from '../entities/Building.js';

export class WorldSystem {
    constructor(gridMap, resourceManager, logisticsSystem, researchSystem) {
        this.gridMap = gridMap;
        this.resources = resourceManager;
        this.logistics = logisticsSystem;
        this.research = researchSystem;
        this.buildings = [];
        this.nextBuildingId = 1;
    }

    tryBuildRoad(x, y, roadType = 'dirt_road') {
        const roadConfig = BALANCE_CONFIG.roads[roadType];
        if (!roadConfig) return false;

        const tile = this.gridMap.getTile(x, y);
        if (!this.gridMap.canBuildOn(tile)) return false;
        if (!this.resources.canAfford(roadConfig.buildCost)) return false;

        this.resources.spend(roadConfig.buildCost);
        return this.gridMap.buildRoad(x, y);
    }

    tryBuildBuilding(type, x, y) {
        if (!this.research.unlockedBuildings.has(type)) return false;
        const config = BALANCE_CONFIG.buildings[type];
        if (!config) return false;

        const tile = this.gridMap.getTile(x, y);
        if (!this.gridMap.canBuildOn(tile)) return false;
        if (!this.resources.canAfford(config.buildCost)) return false;

        this.resources.spend(config.buildCost);

        const building = new Building({
            id: this.nextBuildingId++,
            type,
            x,
            y,
            ...config,
            onProduceScience: (pts) => this.research.addScience(pts)
        });

        this.gridMap.placeBuilding(building);
        this.logistics.registerBuilding(building);
        this.buildings.push(building);
        return true;
    }

    update(dt) {
        for (const building of this.buildings) {
            building.update(dt);
        }
    }
}

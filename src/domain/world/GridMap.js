export class GridMap {
    constructor(width, height, eventBus) {
        this.width = width;
        this.height = height;
        this.eventBus = eventBus;
        this.tiles = Array.from({ length: height }, (_, y) =>
            Array.from({ length: width }, (_, x) => ({
                x, y,
                hasRoad: false,
                building: null
            }))
        );
    }

    getTile(x, y) {
        if (x < 0 || y < 0 || x >= this.width || y >= this.height) return null;
        return this.tiles[y][x];
    }

    buildRoad(x, y) {
        const tile = this.getTile(x, y);
        if (!tile || tile.hasRoad || tile.building) return false;
        tile.hasRoad = true;
        this.eventBus.emit('ROAD_BUILT', { x, y });
        return true;
    }

    placeBuilding(building) {
        const tile = this.getTile(building.x, building.y);
        if (!tile || tile.building || tile.hasRoad) return false;
        tile.building = building;
        this.eventBus.emit('BUILDING_BUILT', building);
        return true;
    }

    // Поиск длины кратчайшего пути по дорогам между двумя зданиями (BFS)
    getRoadDistance(buildingA, buildingB) {
        const queue = [];
        const visited = new Set();

        // Стартуем со всех дорог, прилегающих к зданию А
        this.getAdjacentRoads(buildingA.x, buildingA.y).forEach(road => {
            queue.push({ tile: road, dist: 1 });
            visited.add(`${road.x},${road.y}`);
        });

        const targetRoads = new Set(
            this.getAdjacentRoads(buildingB.x, buildingB.y).map(r => `${r.x},${r.y}`)
        );

        while (queue.length > 0) {
            const { tile, dist } = queue.shift();
            if (targetRoads.has(`${tile.x},${tile.y}`)) return dist;

            for (const neighbor of this.getAdjacentRoads(tile.x, tile.y)) {
                const key = `${neighbor.x},${neighbor.y}`;
                if (!visited.has(key)) {
                    visited.add(key);
                    queue.push({ tile: neighbor, dist: dist + 1 });
                }
            }
        }
        return null; // Пути по дорогам нет
    }

    getAdjacentRoads(x, y) {
        const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];
        return dirs
            .map(([dx, dy]) => this.getTile(x + dx, y + dy))
            .filter(t => t && t.hasRoad);
    }
}

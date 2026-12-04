export class GridMap {
    constructor(width, height, eventBus) {
        this.width = width;
        this.height = height;
        this.eventBus = eventBus;
        this.tiles = this._generateIsland(width, height);
    }

    _generateIsland(width, height) {
        const centerX = width / 2;
        const centerY = height / 2;
        const maxRadius = Math.min(width, height) * 0.42;

        return Array.from({ length: height }, (_, y) =>
            Array.from({ length: width }, (_, x) => {
                const dx = x - centerX;
                const dy = y - centerY;
                const dist = Math.hypot(dx, dy);

                const angle = Math.atan2(dy, dx);
                const noise = Math.sin(angle * 3) * 1.5 + Math.cos(angle * 5) * 1.0;
                const effectiveRadius = maxRadius + noise;

                let terrain = 'water';
                if (dist < effectiveRadius - 1.5) {
                    terrain = 'grass';
                } else if (dist < effectiveRadius) {
                    terrain = 'sand';
                }

                return {
                    x,
                    y,
                    terrain,
                    hasRoad: false,
                    building: null
                };
            })
        );
    }

    getTile(x, y) {
        if (x < 0 || y < 0 || x >= this.width || y >= this.height) return null;
        return this.tiles[y][x];
    }

    canBuildOn(tile) {
        return tile && tile.terrain !== 'water' && !tile.hasRoad && !tile.building;
    }

    buildRoad(x, y) {
        const tile = this.getTile(x, y);
        if (!this.canBuildOn(tile)) return false;
        tile.hasRoad = true;
        this.eventBus.emit('ROAD_BUILT', { x, y });
        return true;
    }

    placeBuilding(building) {
        const tile = this.getTile(building.x, building.y);
        if (!this.canBuildOn(tile)) return false;
        tile.building = building;
        this.eventBus.emit('BUILDING_BUILT', building);
        return true;
    }

    getRoadDistance(buildingA, buildingB) {
        const queue = [];
        const visited = new Set();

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
        return null;
    }

    getAdjacentRoads(x, y) {
        const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];
        return dirs
            .map(([dx, dy]) => this.getTile(x + dx, y + dy))
            .filter(t => t && t.hasRoad);
    }
}

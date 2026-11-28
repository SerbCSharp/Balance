export class LaborRules {
  static allocateWorkers(buildings) {
    const houses = buildings.filter((b) => b.type === "HOUSE");
    const workplaces = buildings.filter((b) => b.getSpec()?.workersNeeded > 0);

    let freeWorkers = houses.reduce(
      (sum, h) => sum + (h.getSpec().residents || 0),
      0,
    );
    const totalAvailable = freeWorkers;
    let totalNeeded = 0;

    const sorted = [...workplaces].sort(
      (a, b) =>
        this._distToNearestHouse(a, houses) -
        this._distToNearestHouse(b, houses),
    );

    for (const wp of sorted) {
      const needed = wp.getSpec().workersNeeded;
      totalNeeded += needed;
      const assigned = Math.min(needed, freeWorkers);
      wp.assignedWorkers = assigned;
      freeWorkers -= assigned;
    }

    return {
      employedWorkers: totalAvailable - freeWorkers,
      totalWorkersNeeded: totalNeeded,
    };
  }

  static _distToNearestHouse(building, houses) {
    if (houses.length === 0) return Infinity;
    let min = Infinity;
    for (const h of houses) {
      const d = Math.hypot(building.x - h.x, building.y - h.y);
      if (d < min) min = d;
    }
    return min;
  }
}

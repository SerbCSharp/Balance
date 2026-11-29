export class LaborRules {
  static allocateWorkers(buildings) {
    const tier1Houses = buildings.filter(
      (b) => b.type === "HOUSE" && b.tier === 1,
    );
    const tier2Houses = buildings.filter(
      (b) => b.type === "HOUSE" && b.tier >= 2,
    );
    const allHouses = [...tier1Houses, ...tier2Houses];

    let freeBasicWorkers = tier1Houses.reduce(
      (sum, h) => sum + h.getResidents(),
      0,
    );
    let freeEducatedWorkers = tier2Houses.reduce(
      (sum, h) => sum + h.getResidents(),
      0,
    );

    const totalAvailable = freeBasicWorkers + freeEducatedWorkers;
    let totalNeeded = 0;

    const workplaces = buildings.filter((b) => b.getSpec()?.workersNeeded > 0);
    const sorted = [...workplaces].sort(
      (a, b) =>
        this._distToNearestHouse(a, allHouses) -
        this._distToNearestHouse(b, allHouses),
    );

    // 1. Сначала назначаем горожан (Ур. 2) в здания, требующие образования (Университет)
    for (const wp of sorted) {
      const spec = wp.getSpec();
      if (!spec.requiresEducated) continue;
      const needed = spec.workersNeeded;
      totalNeeded += needed;

      const assigned = Math.min(needed, freeEducatedWorkers);
      wp.assignedWorkers = assigned;
      freeEducatedWorkers -= assigned;
    }

    // 2. Остальные предприятия берут любых свободных жителей (сначала базовых, затем оставшихся горожан)
    for (const wp of sorted) {
      const spec = wp.getSpec();
      if (spec.requiresEducated) continue;
      const needed = spec.workersNeeded;
      totalNeeded += needed;

      const fromBasic = Math.min(needed, freeBasicWorkers);
      freeBasicWorkers -= fromBasic;
      const remaining = needed - fromBasic;

      const fromEducated = Math.min(remaining, freeEducatedWorkers);
      freeEducatedWorkers -= fromEducated;

      wp.assignedWorkers = fromBasic + fromEducated;
    }

    return {
      employedWorkers:
        totalAvailable - (freeBasicWorkers + freeEducatedWorkers),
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

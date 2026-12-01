export class LaborRules {
  static allocateWorkers(buildings) {
    const tier1Houses = buildings.filter(
      (b) => b.type === "HOUSE" && b.tier === 1,
    );
    const tier2Houses = buildings.filter(
      (b) => b.type === "HOUSE" && b.tier >= 2,
    );
    const allHouses = [...tier1Houses, ...tier2Houses];

    let freeBasic = tier1Houses.reduce((sum, h) => sum + h.getResidents(), 0);
    let freeEducated = tier2Houses.reduce(
      (sum, h) => sum + h.getResidents(),
      0,
    );

    const workplaces = buildings.filter((b) => b.getSpec()?.workersNeeded > 0);
    const sorted = [...workplaces].sort(
      (a, b) =>
        this._distToNearestHouse(a, allHouses) -
        this._distToNearestHouse(b, allHouses),
    );

    for (const wp of sorted) {
      wp.assignedWorkers = 0;
    }

    // 1. Приоритет: здания, требующие образованных горожан (Университет)
    for (const wp of sorted) {
      const spec = wp.getSpec();
      if (!spec.requiresEducated) continue;

      const hire = Math.min(spec.workersNeeded, freeEducated);
      wp.assignedWorkers = hire;
      freeEducated -= hire;
    }

    // 2. Обычные предприятия: сначала нанимаем базовых рабочих (Ур. 1)
    for (const wp of sorted) {
      const spec = wp.getSpec();
      if (spec.requiresEducated) continue;

      const hireBasic = Math.min(spec.workersNeeded, freeBasic);
      wp.assignedWorkers = hireBasic;
      freeBasic -= hireBasic;
    }

    // 3. Обычные предприятия: свободные горожане (Ур. 2) закрывают оставшиеся вакансии
    for (const wp of sorted) {
      const spec = wp.getSpec();
      if (spec.requiresEducated || freeEducated <= 0) continue;

      const deficit = spec.workersNeeded - wp.assignedWorkers;
      if (deficit > 0) {
        const hireEdu = Math.min(deficit, freeEducated);
        wp.assignedWorkers += hireEdu;
        freeEducated -= hireEdu;
      }
    }

    let employedWorkers = 0;
    let totalWorkersNeeded = 0;

    for (const wp of sorted) {
      employedWorkers += wp.assignedWorkers;
      totalWorkersNeeded += wp.getSpec().workersNeeded;
    }

    return {
      employedWorkers,
      totalWorkersNeeded,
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


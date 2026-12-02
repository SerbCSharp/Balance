export const MAX_COMMUTE_DISTANCE = 10;

export class LaborRules {
  static allocateWorkers(buildings) {
    const houses = buildings.filter((b) => b.type === "HOUSE");
    const workplaces = buildings.filter((b) => b.getSpec()?.workersNeeded > 0);

    const housePools = houses.map((h) => ({
      x: h.x,
      y: h.y,
      isEducated: h.isEducatedHouse(),
      free: h.getResidents(),
    }));

    for (const wp of workplaces) {
      wp.assignedWorkers = 0;
    }

    const sorted = [...workplaces].sort(
      (a, b) =>
        this._distToNearestHouse(a, houses) -
        this._distToNearestHouse(b, houses),
    );

    const hireFromPools = (wp, onlyEducated) => {
      const spec = wp.getSpec();
      const needed = spec.workersNeeded - wp.assignedWorkers;
      if (needed <= 0) return;

      const reachable = [];
      for (const pool of housePools) {
        if (pool.free <= 0 || pool.isEducated !== onlyEducated) continue;
        const dist = Math.hypot(wp.x - pool.x, wp.y - pool.y);
        if (dist <= MAX_COMMUTE_DISTANCE) {
          reachable.push({ pool, dist });
        }
      }
      reachable.sort((a, b) => a.dist - b.dist);

      let left = needed;
      for (const { pool } of reachable) {
        const take = Math.min(left, pool.free);
        pool.free -= take;
        wp.assignedWorkers += take;
        left -= take;
        if (left <= 0) break;
      }
    };

    // 1. Приоритет: Университеты (только образованные горожане Ур. 2 с железом)
    for (const wp of sorted) {
      if (wp.getSpec().requiresEducated) {
        hireFromPools(wp, true);
      }
    }

    // 2. Обычные предприятия: сначала нанимаем базовых рабочих
    for (const wp of sorted) {
      if (!wp.getSpec().requiresEducated) {
        hireFromPools(wp, false);
      }
    }

    // 3. Обычные предприятия: свободные горожане закрывают оставшиеся вакансии
    for (const wp of sorted) {
      if (!wp.getSpec().requiresEducated) {
        hireFromPools(wp, true);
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

export class LaborRules {
  static allocateWorkers(buildings) {
    const tier1Houses = buildings.filter(
      (b) => b.type === "HOUSE" && b.tier === 1,
    );
    const tier2Houses = buildings.filter(
      (b) => b.type === "HOUSE" && b.tier >= 2,
    );
    const allHouses = [...tier1Houses, ...tier2Houses];

    const totalBasic = tier1Houses.reduce(
      (sum, h) => sum + h.getResidents(),
      0,
    );
    const totalEducated = tier2Houses.reduce(
      (sum, h) => sum + h.getResidents(),
      0,
    );

    const workplaces = buildings.filter((b) => b.getSpec()?.workersNeeded > 0);
    // Сортируем от ближайших к жилью до самых дальних
    const sorted = [...workplaces].sort(
      (a, b) =>
        this._distToNearestHouse(a, allHouses) -
        this._distToNearestHouse(b, allHouses),
    );

    // 1. Нормализуем текущий штат: если дом улучшился (Ур. 1 -> Ур. 2),
    // часть базовых рабочих на предприятиях могла стать горожанами
    let currentBasic = 0;
    let currentEducated = 0;

    for (const wp of sorted) {
      const spec = wp.getSpec();
      const needed = spec.workersNeeded;

      if (spec.requiresEducated) {
        wp.assignedBasic = 0;
        wp.assignedEducated = Math.min(wp.assignedEducated, needed);
      } else {
        const total = Math.min(wp.assignedBasic + wp.assignedEducated, needed);
        wp.assignedBasic = Math.min(wp.assignedBasic, total);
        wp.assignedEducated = total - wp.assignedBasic;
      }

      currentBasic += wp.assignedBasic;
      currentEducated += wp.assignedEducated;
    }

    // Если базовых жителей стало меньше (дом улучшился или снесён),
    // переводим часть штата в категорию горожан или сокращаем с самых дальних зданий
    if (currentBasic > totalBasic) {
      let overflowBasic = currentBasic - totalBasic;
      for (let i = sorted.length - 1; i >= 0 && overflowBasic > 0; i--) {
        const wp = sorted[i];
        if (wp.assignedBasic <= 0) continue;

        const shift = Math.min(wp.assignedBasic, overflowBasic);
        wp.assignedBasic -= shift;
        currentBasic -= shift;
        overflowBasic -= shift;

        const freeEduPool = Math.max(0, totalEducated - currentEducated);
        const keepAsEdu = Math.min(shift, freeEduPool);
        wp.assignedEducated += keepAsEdu;
        currentEducated += keepAsEdu;
      }
    }

    // Если горожан стало меньше (например, снесли каменный дом), сокращаем с дальних зданий
    if (currentEducated > totalEducated) {
      let overflowEdu = currentEducated - totalEducated;
      for (let i = sorted.length - 1; i >= 0 && overflowEdu > 0; i--) {
        const wp = sorted[i];
        if (wp.assignedEducated <= 0) continue;

        const drop = Math.min(wp.assignedEducated, overflowEdu);
        wp.assignedEducated -= drop;
        currentEducated -= drop;
        overflowEdu -= drop;
      }
    }

    // 2. Свободный резерв на рынке труда
    let freeBasicWorkers = Math.max(0, totalBasic - currentBasic);
    let freeEducatedWorkers = Math.max(0, totalEducated - currentEducated);

    // 2.5. Если появились свободные базовые рабочие, заменяем ими горожан на обычных предприятиях,
    // чтобы освободить образованные кадры для Университета
    for (let i = sorted.length - 1; i >= 0 && freeBasicWorkers > 0; i--) {
      const wp = sorted[i];
      if (wp.getSpec().requiresEducated || wp.assignedEducated <= 0) continue;

      const swap = Math.min(wp.assignedEducated, freeBasicWorkers);
      wp.assignedEducated -= swap;
      wp.assignedBasic += swap;
      freeBasicWorkers -= swap;
      freeEducatedWorkers += swap;
    }

    // 3. Нанимаем в здания с обязательным образованием (Университет):
    // сначала из свободного резерва, при нехватке — переманиваем горожан с обычных предприятий
    for (const wp of sorted) {
      const spec = wp.getSpec();
      if (!spec.requiresEducated) continue;
      let deficit = spec.workersNeeded - wp.assignedEducated;

      if (deficit > 0 && freeEducatedWorkers > 0) {
        const hire = Math.min(deficit, freeEducatedWorkers);
        wp.assignedEducated += hire;
        freeEducatedWorkers -= hire;
        deficit -= hire;
      }

      if (deficit > 0) {
        for (let i = sorted.length - 1; i >= 0 && deficit > 0; i--) {
          const donor = sorted[i];
          if (donor.getSpec().requiresEducated || donor.assignedEducated <= 0) {
            continue;
          }
          const poach = Math.min(deficit, donor.assignedEducated);
          donor.assignedEducated -= poach;
          wp.assignedEducated += poach;
          deficit -= poach;
        }
      }
    }

    // 4. Добираем на открытые вакансии обычных предприятий (сначала базовых, потом свободных горожан)
    for (const wp of sorted) {
      const spec = wp.getSpec();
      if (spec.requiresEducated) continue;
      let deficit =
        spec.workersNeeded - (wp.assignedBasic + wp.assignedEducated);

      if (deficit > 0 && freeBasicWorkers > 0) {
        const hireBasic = Math.min(deficit, freeBasicWorkers);
        wp.assignedBasic += hireBasic;
        freeBasicWorkers -= hireBasic;
        deficit -= hireBasic;
      }

      if (deficit > 0 && freeEducatedWorkers > 0) {
        const hireEdu = Math.min(deficit, freeEducatedWorkers);
        wp.assignedEducated += hireEdu;
        freeEducatedWorkers -= hireEdu;
      }
    }

    // 5. Итоговый подсчёт занятости
    let employedWorkers = 0;
    let totalWorkersNeeded = 0;

    for (const wp of sorted) {
      wp.assignedWorkers = wp.assignedBasic + wp.assignedEducated;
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

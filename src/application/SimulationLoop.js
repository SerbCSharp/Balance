import { PathfindingService } from "../domain/services/PathfindingService.js";
import { EconomyService } from "../domain/services/EconomyService.js";

export class SimulationLoop {
  constructor(gameState) {
    this.state = gameState;
    this.pathfinder = new PathfindingService(
      gameState.grid,
      gameState.balanceConfig.roads,
      gameState.balanceConfig.baseCartSpeed,
    );
    this.economy = new EconomyService(gameState.balanceConfig.consumerGoods);
  }

  update(dt) {
    const buildings = this.state.getBuildingsList();
    const warehouses = this.state.getWarehouses();

    // 1. Обновляем доступ к дорогам для всех зданий
    for (const b of buildings) {
      b.hasRoadAccess = this.state.grid.hasRoadAccess(b.x, b.y);
    }

    // 2. Двигаем виртуальные доставки ("невидимые тележки")
    this.#updateDeliveries(dt);

    // 3. Обновляем жилые дома (потребление с рынка, рост/уход крестьян)
    this.economy.updateResidential(buildings, dt);

    // 4. Распределяем рабочих по предприятиям и считаем КПД
    const totalPopulation = this.economy.getTotalPopulation(buildings);
    this.economy.distributeWorkers(buildings, totalPopulation);

    // 5. Износ, авторемонт и производство
    const effectiveDt = dt * this.state.globalProductionMultiplier;
    for (const b of buildings) {
      b.updateMaintenance(dt, this.state.storage);

      const produced = b.updateProduction(effectiveDt);
      if (produced) {
        for (const [res, qty] of Object.entries(produced)) {
          this.state.recordProduction(res, qty);
        }
      }
    }

    // 6. Диспетчеризация логистики (кто первый заказал — тот и забирает со склада)
    if (warehouses.length > 0) {
      this.#dispatchLogistics(buildings, warehouses);
    }

    // 7. Прогресс активного исследования
    this.#updateResearch(dt);
  }

  #updateDeliveries(dt) {
    const remaining = [];

    for (const delivery of this.state.deliveries) {
      delivery.remainingTime -= dt;

      if (delivery.remainingTime > 0) {
        remaining.push(delivery);
        continue;
      }

      // Тележка доехала до места назначения
      if (delivery.direction === "TO_STORAGE") {
        // Если на складе вдруг не хватило места, остаток возвращаем в буфер завода
        const added = this.state.storage.add(
          delivery.resourceId,
          delivery.amount,
        );
        const leftover = delivery.amount - added;
        if (leftover > 0) {
          const factory = this.state.buildings.get(delivery.targetBuildingId);
          if (factory) {
            factory.outputBuffer[delivery.resourceId] =
              (factory.outputBuffer[delivery.resourceId] || 0) + leftover;
          }
        }
      } else if (delivery.direction === "FROM_STORAGE") {
        const target = this.state.buildings.get(delivery.targetBuildingId);
        if (!target) continue;

        if (target.config.isMarket) {
          target.marketStalls[delivery.resourceId] =
            (target.marketStalls[delivery.resourceId] || 0) + delivery.amount;
        } else {
          target.inputBuffer[delivery.resourceId] =
            (target.inputBuffer[delivery.resourceId] || 0) + delivery.amount;
        }
      }
    }

    this.state.deliveries = remaining;
  }

  #dispatchLogistics(buildings, warehouses) {
    // Считаем товары, которые уже едут в конкретные здания, чтобы не заказывать лишнего
    const inTransitTo = new Map();
    for (const d of this.state.deliveries) {
      if (d.direction === "FROM_STORAGE") {
        if (!inTransitTo.has(d.targetBuildingId)) {
          inTransitTo.set(d.targetBuildingId, {});
        }
        const map = inTransitTo.get(d.targetBuildingId);
        map[d.resourceId] = (map[d.resourceId] || 0) + d.amount;
      }
    }

    for (const b of buildings) {
      if (!b.hasRoadAccess || b.config.isStorage || b.config.isResidential) {
        continue;
      }

      const travelTime = this.pathfinder.findFastestDeliveryTime(
        b.x,
        b.y,
        warehouses,
      );
      if (travelTime === null) continue; // Дорога есть, но не соединена со складом

      // А) Отправка готовой продукции с завода на склад
      if (b.isProduction) {
        const readyOutputs = b.getReadyOutputs();
        for (const [res, amount] of Object.entries(readyOutputs)) {
          const freeSpace = this.state.storage.getFreeSpace(res);
          const toSend = Math.min(amount, freeSpace);
          if (toSend > 0) {
            b.outputBuffer[res] -= toSend;
            this.#spawnDelivery("TO_STORAGE", b.id, res, toSend, travelTime);
          }
        }

        // Б) Заказ сырья со склада на завод
        const neededInputs = b.getNeededInputs(inTransitTo.get(b.id));
        for (const [res, neededQty] of Object.entries(neededInputs)) {
          const available = this.state.storage.getAmount(res);
          const toTake = Math.min(neededQty, available);
          if (toTake > 0) {
            this.state.storage.consume({ [res]: toTake });
            this.#spawnDelivery("FROM_STORAGE", b.id, res, toTake, travelTime);
          }
        }
      }

      // В) Пополнение прилавков рынка со склада (конкурирует за хлеб на общих правах)
      if (b.config.isMarket) {
        const restockNeeds = this.economy.getMarketRestockNeeds(
          b,
          inTransitTo.get(b.id),
        );
        for (const [good, neededQty] of Object.entries(restockNeeds)) {
          const available = this.state.storage.getAmount(good);
          const toTake = Math.min(neededQty, available);
          if (toTake > 0) {
            this.state.storage.consume({ [good]: toTake });
            this.#spawnDelivery("FROM_STORAGE", b.id, good, toTake, travelTime);
          }
        }
      }
    }
  }

  #spawnDelivery(direction, targetBuildingId, resourceId, amount, duration) {
    this.state.deliveries.push({
      id: this.state.nextDeliveryId++,
      direction,
      targetBuildingId,
      resourceId,
      amount,
      remainingTime: duration,
    });
  }

  #updateResearch(dt) {
    const research = this.state.activeResearch;
    if (!research) return;

    research.remainingTime -= dt;
    if (research.remainingTime <= 0) {
      this.state.applyTechUnlock(research.techId);
      this.state.activeResearch = null;
    }
  }
}

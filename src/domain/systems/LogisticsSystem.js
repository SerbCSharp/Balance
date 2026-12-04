export class LogisticsSystem {
    constructor(gridMap, eventBus, logisticsConfig) {
        this.gridMap = gridMap;
        this.eventBus = eventBus;
        this.buildings = [];
        this.activeDeliveries = []; // Грузы, которые сейчас "едут" по дорогам
        this.cartSpeed = logisticsConfig.baseCartSpeed; // Скорость из конфига домена
    }

    registerBuilding(building) {
        this.buildings.push(building);
    }

    update(dt) {
        // 1. Обновляем грузы в пути
        for (let i = this.activeDeliveries.length - 1; i >= 0; i--) {
            const delivery = this.activeDeliveries[i];
            delivery.remainingTime -= dt;

            if (delivery.remainingTime <= 0) {
                delivery.target.inputBuffer += delivery.amount;
                this.activeDeliveries.splice(i, 1);
                this.eventBus.emit('RESOURCE_DELIVERED', delivery);
            }
        }

        // 2. Создаем новые задачи на перевозку
        for (const producer of this.buildings) {
            if (producer.outputBuffer < 1) continue;

            // Ищем потребителя, которому нужен этот ресурс и у которого есть место
            const consumer = this.buildings.find(b => 
                b.inputResource === producer.outputResource && 
                b.inputBuffer < (b.maxBuffer - 1)
            );

            if (!consumer) continue;

            const distance = this.gridMap.getRoadDistance(producer, consumer);
            if (distance !== null) {
                producer.outputBuffer -= 1;
                const travelTime = distance / this.cartSpeed;

                this.activeDeliveries.push({
                    resource: producer.outputResource,
                    amount: 1,
                    source: producer,
                    target: consumer,
                    remainingTime: travelTime
                });
            }
        }
    }
}

export class LogisticsSystem {
    constructor(gridMap, eventBus, cartSpeed) {
        this.gridMap = gridMap;
        this.eventBus = eventBus;
        this.buildings = [];
        this.activeDeliveries = [];
        this.cartSpeed = cartSpeed;
    }

    registerBuilding(building) {
        this.buildings.push(building);
    }

    update(dt) {
        // 1. Доставка грузов в пути
        for (let i = this.activeDeliveries.length - 1; i >= 0; i--) {
            const delivery = this.activeDeliveries[i];
            delivery.remainingTime -= dt;

            if (delivery.remainingTime <= 0) {
                delivery.target.receiveResource(delivery.resource, delivery.amount);
                this.activeDeliveries.splice(i, 1);
                this.eventBus.emit('RESOURCE_DELIVERED', delivery);
            }
        }

        // 2. Поиск задач на перевозку
        for (const consumer of this.buildings) {
            const neededResource = consumer.getNeededResource();
            if (!neededResource) continue;

            const producer = this.buildings.find(b =>
                b.id !== consumer.id &&
                (b.outputBuffers[neededResource] || 0) >= 1
            );

            if (!producer) continue;

            const distance = this.gridMap.getRoadDistance(producer, consumer);
            if (distance !== null) {
                producer.outputBuffers[neededResource] -= 1;
                this.activeDeliveries.push({
                    resource: neededResource,
                    amount: 1,
                    source: producer,
                    target: consumer,
                    remainingTime: distance / this.cartSpeed
                });
            }
        }
    }
}

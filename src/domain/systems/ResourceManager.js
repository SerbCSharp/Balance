export class ResourceManager {
    constructor(startingResources, eventBus) {
        this.resources = { ...startingResources };
        this.eventBus = eventBus;
    }

    getAmount(resource) {
        return this.resources[resource] || 0;
    }

    canAfford(cost = {}) {
        return Object.entries(cost).every(([res, amount]) => this.getAmount(res) >= amount);
    }

    spend(cost = {}) {
        if (!this.canAfford(cost)) return false;
        for (const [res, amount] of Object.entries(cost)) {
            this.resources[res] -= amount;
        }
        this.eventBus.emit('RESOURCES_CHANGED', { ...this.resources });
        return true;
    }
}

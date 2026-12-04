import { BALANCE_CONFIG } from '../config/balanceConfig.js';

export class Building {
    constructor({
        id,
        type,
        x,
        y,
        inputs = {},
        outputs = {},
        cycleTime = 1,
        wearRate = 0,
        repairResource = null,
        isStorage = false,
        onProduceScience = null
    }) {
        this.id = id;
        this.type = type;
        this.x = x;
        this.y = y;

        this.inputs = inputs;
        this.outputs = outputs;
        this.cycleTime = cycleTime;
        this.wearRate = wearRate;
        this.repairResource = repairResource;
        this.isStorage = isStorage;
        this.onProduceScience = onProduceScience;

        this.inputBuffers = {};
        this.outputBuffers = {};
        this.durability = 100;
        this.progress = 0;
    }

    receiveResource(resource, amount) {
        const { routineThreshold, repairAmount } = BALANCE_CONFIG.maintenance;

        if (this.durability < routineThreshold && resource === this.repairResource) {
            this.durability = Math.min(100, this.durability + repairAmount * amount);
            return;
        }

        this.inputBuffers[resource] = (this.inputBuffers[resource] || 0) + amount;
    }

    getNeededResource() {
        const { routineThreshold, criticalThreshold } = BALANCE_CONFIG.maintenance;

        if (this.durability < criticalThreshold && this.repairResource) {
            return this.repairResource;
        }

        for (const [res, amount] of Object.entries(this.inputs)) {
            if ((this.inputBuffers[res] || 0) < amount * 3) {
                return res;
            }
        }

        if (this.durability < routineThreshold && this.repairResource) {
            return this.repairResource;
        }

        return null;
    }

    update(dt) {
        const { criticalThreshold, shutdownThreshold } = BALANCE_CONFIG.maintenance;

        if (this.durability <= shutdownThreshold) return;

        if (this.isStorage) {
            this._applyWear(dt);
            return;
        }

        for (const res of Object.keys(this.outputs)) {
            if (res !== 'science' && (this.outputBuffers[res] || 0) >= 5) return;
        }

        if (this.progress === 0) {
            for (const [res, amount] of Object.entries(this.inputs)) {
                if ((this.inputBuffers[res] || 0) < amount) return;
            }
            for (const [res, amount] of Object.entries(this.inputs)) {
                this.inputBuffers[res] -= amount;
            }
        }

        const efficiency = this.durability < criticalThreshold ? 0.7 : 1.0;
        this.progress += dt * efficiency;
        this._applyWear(dt);

        if (this.progress >= this.cycleTime) {
            this.progress = 0;
            for (const [res, amount] of Object.entries(this.outputs)) {
                if (res === 'science' && this.onProduceScience) {
                    this.onProduceScience(amount);
                } else {
                    this.outputBuffers[res] = (this.outputBuffers[res] || 0) + amount;
                }
            }
        }
    }

    _applyWear(dt) {
        if (this.wearRate > 0) {
            this.durability = Math.max(0, this.durability - this.wearRate * dt);
        }
    }
}
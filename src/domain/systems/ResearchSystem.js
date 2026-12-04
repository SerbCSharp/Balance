import { TECH_TREE_CONFIG } from '../config/techTreeConfig.js';

export class ResearchSystem {
    constructor(eventBus, startingScience = 0) {
        this.eventBus = eventBus;
        this.unlockedTechs = new Set();
        this.unlockedBuildings = new Set();

        this.currentTechId = null;
        this.availableScience = startingScience;
        this.currentProgress = 0;

        this._completeResearch('wood_and_stone', true);
    }

    canResearch(techId) {
        const tech = TECH_TREE_CONFIG[techId];
        if (!tech || this.unlockedTechs.has(techId)) return false;
        return tech.prerequisites.every(reqId => this.unlockedTechs.has(reqId));
    }

    getAvailableTechs() {
        return Object.values(TECH_TREE_CONFIG).filter(tech => this.canResearch(tech.id));
    }

    selectResearch(techId) {
        if (!this.canResearch(techId)) return false;
        this.currentTechId = techId;
        this.currentProgress = 0;
        this._processScience();
        this.eventBus.emit('RESEARCH_UPDATED', this.getState());
        return true;
    }

    addScience(points) {
        if (points <= 0) return;
        this.availableScience += points;
        this._processScience();
        this.eventBus.emit('RESEARCH_UPDATED', this.getState());
    }

    _processScience() {
        if (!this.currentTechId) return;
        const tech = TECH_TREE_CONFIG[this.currentTechId];
        const needed = tech.cost - this.currentProgress;

        if (this.availableScience >= needed) {
            this.availableScience -= needed;
            this._completeResearch(tech.id);
        } else {
            this.currentProgress += this.availableScience;
            this.availableScience = 0;
        }
    }

    _completeResearch(techId, isSilent = false) {
        const tech = TECH_TREE_CONFIG[techId];
        this.unlockedTechs.add(techId);
        this.currentTechId = null;
        this.currentProgress = 0;

        for (const effect of tech.effects) {
            if (effect.type === 'UNLOCK_BUILDING') {
                this.unlockedBuildings.add(effect.target);
            }
        }

        if (!isSilent) {
            this.eventBus.emit('TECH_RESEARCHED', tech);
            this.eventBus.emit('RESEARCH_UPDATED', this.getState());
        }
    }

    getState() {
        return {
            availableScience: Math.floor(this.availableScience),
            currentTech: this.currentTechId ? TECH_TREE_CONFIG[this.currentTechId] : null,
            currentProgress: Math.floor(this.currentProgress),
            availableTechs: this.getAvailableTechs()
        };
    }
}

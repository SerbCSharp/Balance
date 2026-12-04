import { TECH_TREE_CONFIG } from '../config/techTreeConfig.js';

export class ResearchSystem {
    constructor(eventBus) {
        this.eventBus = eventBus;
        this.unlockedTechs = new Set();
        this.unlockedBuildings = new Set();
        this.unlockedRoads = new Set();

        this.currentTechId = null;
        this.currentSciencePoints = 0;

        // Автоматически изучаем стартовую технологию (cost: 0)
        this._completeResearch('wood_and_stone', true);
    }

    // Проверка, можно ли начать изучать технологию
    canResearch(techId) {
        const tech = TECH_TREE_CONFIG[techId];
        if (!tech || this.unlockedTechs.has(techId)) return false;

        return tech.prerequisites.every(reqId => this.unlockedTechs.has(reqId));
    }

    // Получить список всех доступных для изучения технологий прямо сейчас
    getAvailableTechs() {
        return Object.values(TECH_TREE_CONFIG).filter(tech => this.canResearch(tech.id));
    }

    // Выбрать активное исследование
    selectResearch(techId) {
        if (!this.canResearch(techId)) return false;
        this.currentTechId = techId;
        this.eventBus.emit('RESEARCH_STARTED', TECH_TREE_CONFIG[techId]);
        return true;
    }

    // Начисление очков науки от школ, библиотек и НИИ
    addScience(points) {
        if (!this.currentTechId || points <= 0) return;

        const tech = TECH_TREE_CONFIG[this.currentTechId];
        this.currentSciencePoints += points;

        if (this.currentSciencePoints >= tech.cost) {
            const overflow = this.currentSciencePoints - tech.cost;
            this.currentSciencePoints = overflow; // Переносим излишек науки на следующую теху
            this._completeResearch(tech.id);
        }
    }

    _completeResearch(techId, isSilent = false) {
        const tech = TECH_TREE_CONFIG[techId];
        this.unlockedTechs.add(techId);
        this.currentTechId = null;

        // Применяем разблокировки зданий и дорог
        for (const effect of tech.effects) {
            if (effect.type === 'UNLOCK_BUILDING') {
                this.unlockedBuildings.add(effect.target);
            } else if (effect.type === 'UNLOCK_ROAD') {
                this.unlockedRoads.add(effect.target);
            }
        }

        if (!isSilent) {
            this.eventBus.emit('TECH_RESEARCHED', tech);
        }
    }
}
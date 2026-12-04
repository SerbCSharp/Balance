import { BALANCE_CONFIG } from '../../domain/config/balanceConfig.js';

export class HudView {
    constructor(eventBus, researchSystem, resourceManager) {
        this.research = researchSystem;
        this.resources = resourceManager;
        this.selectedTool = 'dirt_road';

        this._createDOM();
        this._bindEvents(eventBus);
        this.updateResources(this.resources.resources);
        this.updateResearch(this.research.getState());
        this.updateBuildBar();
    }

    _createDOM() {
        this.root = document.createElement('div');
        this.root.style.cssText = 'position:fixed;inset:0;pointer-events:none;font-family:sans-serif;color:#fff;user-select:none;';

        this.topBar = document.createElement('div');
        this.topBar.style.cssText = 'display:flex;gap:20px;padding:10px 16px;background:rgba(20,25,30,0.85);pointer-events:auto;align-items:center;';
        this.resBox = document.createElement('div');
        this.sciBox = document.createElement('div');
        this.topBar.append(this.resBox, this.sciBox);

        this.buildBar = document.createElement('div');
        this.buildBar.style.cssText = 'position:fixed;bottom:16px;left:50%;transform:translateX(-50%);display:flex;gap:8px;padding:10px;background:rgba(20,25,30,0.85);border-radius:8px;pointer-events:auto;flex-wrap:wrap;max-width:90vw;justify-content:center;';

        this.root.append(this.topBar, this.buildBar);
        document.body.appendChild(this.root);
    }

    _bindEvents(eventBus) {
        eventBus.on('RESOURCES_CHANGED', (res) => this.updateResources(res));
        eventBus.on('RESEARCH_UPDATED', (state) => {
            this.updateResearch(state);
            this.updateBuildBar();
        });
    }

    _getToolName(toolId) {
        if (BALANCE_CONFIG.roads[toolId]) return BALANCE_CONFIG.roads[toolId].name;
        if (BALANCE_CONFIG.buildings[toolId]) return BALANCE_CONFIG.buildings[toolId].name;
        return toolId;
    }

    updateResources(res) {
        this.resBox.textContent = `Брёвна: ${res.wood || 0} | Доски: ${res.planks || 0} | Камень: ${res.stone || 0}`;
    }

    updateResearch(state) {
        this.sciBox.innerHTML = ` | Очки науки: <b>${state.availableScience}</b> `;
        if (state.currentTech) {
            this.sciBox.innerHTML += `(Изучается: ${state.currentTech.name} ${state.currentProgress}/${state.currentTech.cost})`;
        } else if (state.availableTechs.length > 0) {
            const select = document.createElement('select');
            select.style.cssText = 'margin-left:8px;padding:4px;background:#2b2d42;color:#fff;border:1px solid #555;border-radius:4px;';
            select.innerHTML = `<option value="">-- Выбрать технологию --</option>` +
                state.availableTechs.map(t => `<option value="${t.id}">${t.name} (${t.cost} науки)</option>`).join('');
            select.onchange = (e) => {
                if (e.target.value) this.research.selectResearch(e.target.value);
            };
            this.sciBox.appendChild(select);
        }
    }

    updateBuildBar() {
        this.buildBar.innerHTML = '';
        const tools = ['dirt_road', ...this.research.unlockedBuildings];

        for (const tool of tools) {
            const btn = document.createElement('button');
            btn.textContent = this._getToolName(tool);
            btn.style.cssText = `padding:6px 12px;cursor:pointer;border:2px solid ${this.selectedTool === tool ? '#52b788' : '#555'};background:#2b2d42;color:#fff;border-radius:4px;font-size:13px;`;
            btn.onclick = () => {
                this.selectedTool = tool;
                this.updateBuildBar();
            };
            this.buildBar.appendChild(btn);
        }
    }
}

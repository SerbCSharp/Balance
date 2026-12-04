export class GameLoop {
    constructor(onLogicTick, onRender) {
        this.onLogicTick = onLogicTick;
        this.onRender = onRender;
        this.tickRate = 100; // 1 тик = 100 мс (10 тиков в секунду)
        this.accumulator = 0;
        this.lastTime = 0;
        this.isRunning = false;
    }

    start() {
        this.isRunning = true;
        this.lastTime = performance.now();
        requestAnimationFrame(this.loop.bind(this));
    }

    loop(currentTime) {
        if (!this.isRunning) return;

        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        this.accumulator += deltaTime;

        // Фиксированный шаг для экономики и логистики
        while (this.accumulator >= this.tickRate) {
            this.onLogicTick(this.tickRate / 1000); // передаем dt в секундах
            this.accumulator -= this.tickRate;
        }

        // Плавный рендер Three.js
        this.onRender();
        requestAnimationFrame(this.loop.bind(this));
    }
}

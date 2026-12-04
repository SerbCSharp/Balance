export class Building {
    constructor({ id, type, x, y, inputResource = null, outputResource, cycleTime, maxBuffer = 5 }) {
        this.id = id;
        this.type = type; // например: 'lumberjack' или 'sawmill'
        this.x = x;
        this.y = y;

        this.inputResource = inputResource;   // Что нужно для работы (null для добывающих)
        this.outputResource = outputResource; // Что производит
        this.cycleTime = cycleTime;           // Время цикла в секундах
        this.maxBuffer = maxBuffer;           // Максимальный размер внутреннего склада

        this.inputBuffer = 0;                 // Внутренний склад сырья
        this.outputBuffer = 0;                // Внутренний склад готовой продукции
        this.progress = 0;
    }

    update(dt) {
        if (this.outputBuffer >= this.maxBuffer) return; // Склад забит, производство стоит

        // Если нужно сырье, проверяем его наличие
        if (this.inputResource && this.inputBuffer < 1 && this.progress === 0) return;

        // Забираем сырье в начале цикла
        if (this.inputResource && this.progress === 0) {
            this.inputBuffer -= 1;
        }

        this.progress += dt;

        if (this.progress >= this.cycleTime) {
            this.progress = 0;
            this.outputBuffer += 1;
        }
    }
}

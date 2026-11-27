import { WorldGrid } from "../domain/entities/WorldGrid.js";
import { GameState } from "../domain/entities/GameState.js";

export class InitGame {
  build() {
    const grid = new WorldGrid(20, 20);
    const centerX = Math.floor(grid.width / 2);
    const centerY = Math.floor(grid.height / 2);

    grid.setAt(centerX, centerY, {
      id: "market_1",
      type: "MARKET",
      x: centerX,
      y: centerY,
    });

    return new GameState({ grid, money: 1000 });
  }
}

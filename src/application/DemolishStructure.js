export class DemolishStructure {
  constructor(gameState) {
    this.gameState = gameState;
  }

  execute(x, y) {
    const target = this.gameState.grid.getAt(x, y);
    if (!target) return false;

    const allBuildings = this.gameState.grid.getAll();
    const buildingsById = new Map(allBuildings.map((b) => [b.id, b]));
    const otherWarehouses = allBuildings
      .filter((b) => b.type === "WAREHOUSE" && b.id !== target.id)
      .sort(
        (a, b) =>
          Math.hypot(a.x - target.x, a.y - target.y) -
          Math.hypot(b.x - target.x, b.y - target.y),
      );

    // 1. Собираем ресурсы со складов сносимого здания и из его повозок в пути
    const totalStock = {};
    const addStock = (res, amt) => {
      if (amt > 0) {
        totalStock[res] = +((totalStock[res] || 0) + amt).toFixed(2);
      }
    };

    for (const buf of [target.inputBuffer, target.outputBuffer]) {
      for (const [res, amt] of Object.entries(buf || {})) {
        addStock(res, amt);
      }
    }

    this.gameState.carriers = this.gameState.carriers.filter((c) => {
      if (c.homeBuildingId === target.id) {
        if (c.cargo) {
          addStock(c.cargo.resource, c.cargo.amount);
          if (c.state === "TO_TARGET" && c.targetBuildingId) {
            buildingsById
              .get(c.targetBuildingId)
              ?.releaseReservation(c.cargo.resource, c.cargo.amount);
          }
        }
        return false;
      }

      if (c.targetBuildingId === target.id && c.state === "TO_TARGET") {
        c.startReturn(true);
      }
      return true;
    });

    // 2. Переносим спасённые ресурсы на ближайший Склад
    for (const [res, amt] of Object.entries(totalStock)) {
      let left = amt;
      for (const wh of otherWarehouses) {
        const space = wh.getFreeInputSpace(res);
        if (space <= 0) continue;
        const transfer = +Math.min(left, space).toFixed(2);
        wh.outputBuffer[res] = +(
          (wh.outputBuffer[res] || 0) + transfer
        ).toFixed(2);
        left = +(left - transfer).toFixed(2);
        if (left <= 0) break;
      }
    }

    if (this.gameState.selectedBuildingId === target.id) {
      this.gameState.selectedBuildingId = null;
    }

    this.gameState.grid.removeAt(x, y);
    return true;
  }
}


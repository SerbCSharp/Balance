export class DemolishStructure {
  constructor(gameState) {
    this.gameState = gameState;
  }

  execute(x, y) {
    const target = this.gameState.grid.getAt(x, y);
    if (!target) return false;

    const allBuildings = this.gameState.grid.getAll();
    const byId = new Map(allBuildings.map((b) => [b.id, b]));

    this.gameState.carriers = this.gameState.carriers.filter((c) => {
      if (c.homeBuildingId === target.id) {
        if (c.state === "TO_TARGET" && c.cargo && c.targetBuildingId) {
          const dest = byId.get(c.targetBuildingId);
          dest?.releaseReservation(c.cargo.resource, c.cargo.amount);
        }
        return false;
      }

      if (c.targetBuildingId === target.id && c.state === "TO_TARGET") {
        c.startReturn();
      }
      return true;
    });

    this.gameState.grid.removeAt(x, y);
    return true;
  }
}

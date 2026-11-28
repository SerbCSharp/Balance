export class Carrier {
  constructor({ id, homeBuildingId, x, y, speed = 3.5 }) {
    this.id = id;
    this.homeBuildingId = homeBuildingId;
    this.x = x;
    this.y = y;
    this.speed = speed;

    this.state = "IDLE";
    this.targetBuildingId = null;
    this.cargo = null;
    this.path = [];
    this.pathIndex = 0;
    this.segmentProgress = 0;
  }

  assignDelivery({ targetBuildingId, resource, amount, path }) {
    this.targetBuildingId = targetBuildingId;
    this.cargo = { resource, amount };
    this.path = path;
    this.pathIndex = 0;
    this.segmentProgress = 0;
    this.state = "TO_TARGET";
  }

  startReturn() {
    this.cargo = null;
    this.targetBuildingId = null;
    this.path = [...this.path].reverse();
    this.pathIndex = 0;
    this.segmentProgress = 0;
    this.state = "RETURNING";
  }

  resetToHome(homeX, homeY) {
    this.x = homeX;
    this.y = homeY;
    this.state = "IDLE";
    this.targetBuildingId = null;
    this.cargo = null;
    this.path = [];
    this.pathIndex = 0;
    this.segmentProgress = 0;
  }

  step(dt) {
    if (this.state === "IDLE" || this.path.length < 2) {
      if (this.state === "TO_TARGET") return "ARRIVED_TARGET";
      if (this.state === "RETURNING") return "ARRIVED_HOME";
      return null;
    }

    this.segmentProgress += this.speed * dt;
    while (this.segmentProgress >= 1 && this.pathIndex < this.path.length - 1) {
      this.segmentProgress -= 1;
      this.pathIndex++;
    }

    const curr = this.path[this.pathIndex];
    const next = this.path[Math.min(this.pathIndex + 1, this.path.length - 1)];
    this.x = curr.x + (next.x - curr.x) * this.segmentProgress;
    this.y = curr.y + (next.y - curr.y) * this.segmentProgress;

    if (this.pathIndex >= this.path.length - 1) {
      this.x = next.x;
      this.y = next.y;
      return this.state === "TO_TARGET" ? "ARRIVED_TARGET" : "ARRIVED_HOME";
    }

    return null;
  }
}

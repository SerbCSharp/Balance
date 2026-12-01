export class Carrier {
  constructor({ id, homeBuildingId, x, y, speed = 1.8 }) {
    this.id = id;
    this.homeBuildingId = homeBuildingId;
    this.x = x;
    this.y = y;
    this.dirX = 0;
    this.dirZ = 1;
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
    this._updateDirection();
  }

  startReturn(keepCargo = false) {
    if (!keepCargo) {
      this.cargo = null;
    }
    this.targetBuildingId = null;
    this.state = "RETURNING";

    const maxSegment = this.path.length - 2;
    if (maxSegment < 0 || (this.pathIndex === 0 && this.segmentProgress === 0)) {
      this.path = [];
      this.pathIndex = 0;
      this.segmentProgress = 0;
      return;
    }

    this.path = [...this.path].reverse();

    if (this.pathIndex > maxSegment) {
      this.pathIndex = 0;
      this.segmentProgress = 0;
    } else {
      this.pathIndex = maxSegment - this.pathIndex;
      this.segmentProgress = Math.max(0, 1 - this.segmentProgress);
    }

    this._updateDirection();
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

  _updateDirection() {
    if (this.path.length < 2) return null;
    const curr = this.path[this.pathIndex];
    const next = this.path[Math.min(this.pathIndex + 1, this.path.length - 1)];
    const dx = next.x - curr.x;
    const dz = next.y - curr.y;
    if (dx !== 0 || dz !== 0) {
      this.dirX = dx;
      this.dirZ = dz;
    }
    return { curr, next, dx, dz };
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

    const seg = this._updateDirection();
    this.x = seg.curr.x + seg.dx * this.segmentProgress;
    this.y = seg.curr.y + seg.dz * this.segmentProgress;

    if (this.pathIndex >= this.path.length - 1) {
      this.x = seg.next.x;
      this.y = seg.next.y;
      return this.state === "TO_TARGET" ? "ARRIVED_TARGET" : "ARRIVED_HOME";
    }

    return null;
  }
}

import * as THREE from "three";

const MAX_VISIBLE_CARTS = 16;
const LANE_OFFSET = 0.1;
const MIN_SPAWN_SPACING = 0.85;
const YARD_ENTRY_DEPTH = 0.42;

export class CartsView {
  constructor(scene, worldGrid) {
    this.scene = scene;
    this.grid = worldGrid;
    this.meshes = new Map();
    this.hiddenDeliveryIds = new Set();

    // Двуколка (старт)
    this.handcartBodyGeo = new THREE.BoxGeometry(0.13, 0.06, 0.17);
    this.shaftGeo = new THREE.BoxGeometry(0.016, 0.016, 0.1);
    this.packGeo = new THREE.BoxGeometry(0.095, 0.045, 0.11);
    this.smallWheelGeo = new THREE.CylinderGeometry(0.044, 0.044, 0.02, 8);
    this.smallWheelGeo.rotateZ(Math.PI / 2);

    // Крытый фургон (после post_stations_and_roads)
    this.wagonBodyGeo = new THREE.BoxGeometry(0.16, 0.08, 0.26);
    this.canopyGeo = new THREE.CylinderGeometry(
      0.075,
      0.075,
      0.19,
      8,
      1,
      false,
      0,
      Math.PI,
    );
    this.canopyGeo.rotateZ(Math.PI / 2);
    this.canopyGeo.rotateY(Math.PI / 2);
    this.wagonWheelGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.024, 8);
    this.wagonWheelGeo.rotateZ(Math.PI / 2);

    this.bodyMat = new THREE.MeshStandardMaterial({
      color: 0x6b4423,
      roughness: 0.9,
    });
    this.wheelMat = new THREE.MeshStandardMaterial({
      color: 0x3b2616,
      roughness: 0.92,
    });
    this.canvasMat = new THREE.MeshStandardMaterial({
      color: 0xe7dfd1,
      roughness: 0.88,
    });
  }

  sync(deliveries, buildings = [], { transportTier = "handcart" } = {}) {
    const activeIds = new Set();
    const visiblePoses = [];
    const byId = new Map();
    const warehouses = [];

    for (const b of buildings) {
      byId.set(b.id, b);
      if (b.config?.isStorage) warehouses.push(b);
    }

    // Сначала обновляем уже показанные — они не мигают и не исчезают
    const ordered = [...deliveries].sort((a, b) => {
      const aShown = this.meshes.has(a.id) ? 0 : 1;
      const bShown = this.meshes.has(b.id) ? 0 : 1;
      return aShown - bShown;
    });

    for (const d of ordered) {
      if (!d.path || d.path.length === 0 || !d.totalTime || d.totalTime <= 0) {
        continue;
      }

      activeIds.add(d.id);
      if (this.hiddenDeliveryIds.has(d.id)) continue;

      const rawProgress = Math.min(
        1,
        Math.max(0, 1 - d.remainingTime / d.totalTime),
      );
      const reversed = d.direction === "FROM_STORAGE";
      const t = reversed ? 1 - rawProgress : rawProgress;

      const factory = byId.get(d.targetBuildingId) || null;
      const warehouse = this.#findWarehouseAtRoadEnd(
        d.path[d.path.length - 1],
        warehouses,
      );
      const points = this.#buildWorldWaypoints(d.path, factory, warehouse);
      const jitter = ((d.id % 5) - 2) * 0.012;
      const pose = this.#samplePoints(
        points,
        t,
        reversed,
        LANE_OFFSET + jitter,
      );

      const alreadyShown = this.meshes.has(d.id);
      if (!alreadyShown) {
        if (
          this.meshes.size >= MAX_VISIBLE_CARTS ||
          this.#isCrowdedSameDir(pose, visiblePoses)
        ) {
          this.hiddenDeliveryIds.add(d.id);
          continue;
        }
      }

      const variantKey = `${transportTier}:${d.direction}`;
      let cart = this.meshes.get(d.id);
      if (cart && cart.userData.variantKey !== variantKey) {
        this.scene.remove(cart);
        cart = null;
      }

      if (!cart) {
        cart = this.#createCartMesh(transportTier, d.direction);
        cart.userData.variantKey = variantKey;
        this.scene.add(cart);
        this.meshes.set(d.id, cart);
      }

      visiblePoses.push(pose);

      const tile = this.grid.getTile(Math.floor(pose.x), Math.floor(pose.z));
      const roadTopY = tile?.isBeach ? 0.255 : 0.285;

      cart.position.set(pose.x, roadTopY, pose.z);
      cart.rotation.y = pose.yaw;
    }

    for (const [id, mesh] of this.meshes.entries()) {
      if (!activeIds.has(id)) {
        this.scene.remove(mesh);
        this.meshes.delete(id);
      }
    }

    for (const id of this.hiddenDeliveryIds) {
      if (!activeIds.has(id)) {
        this.hiddenDeliveryIds.delete(id);
      }
    }
  }

  #isCrowdedSameDir(pose, visiblePoses) {
    const fwdX = Math.sin(pose.yaw);
    const fwdZ = Math.cos(pose.yaw);

    for (const other of visiblePoses) {
      if (Math.hypot(other.x - pose.x, other.z - pose.z) >= MIN_SPAWN_SPACING) {
        continue;
      }
      const sameDir =
        fwdX * Math.sin(other.yaw) + fwdZ * Math.cos(other.yaw) > 0.5;
      if (sameDir) return true;
    }
    return false;
  }

  #findWarehouseAtRoadEnd(roadTile, warehouses) {
    let best = null;
    let bestDist = Infinity;

    for (const w of warehouses) {
      const dist = Math.abs(w.x - roadTile.x) + Math.abs(w.y - roadTile.y);
      if (dist === 1) return w;
      if (dist < bestDist) {
        best = w;
        bestDist = dist;
      }
    }
    return bestDist <= 2 ? best : null;
  }

  #buildWorldWaypoints(path, factory, warehouse) {
    const pts = path.map((p) => ({
      x: p.x + 0.5,
      z: p.y + 0.5,
      inYard: false,
    }));

    if (factory) {
      const entry = this.#yardPoint(pts[0], factory);
      if (entry) pts.unshift(entry);
    }

    if (warehouse) {
      const exit = this.#yardPoint(pts[pts.length - 1], warehouse);
      if (exit) pts.push(exit);
    }

    return pts;
  }

  #yardPoint(roadPt, building) {
    const dx = building.x + 0.5 - roadPt.x;
    const dz = building.y + 0.5 - roadPt.z;
    const len = Math.hypot(dx, dz);
    if (len < 0.01) return null;

    const step = Math.min(len, 0.5 + YARD_ENTRY_DEPTH);
    return {
      x: roadPt.x + (dx / len) * step,
      z: roadPt.z + (dz / len) * step,
      inYard: true,
    };
  }

  #createCartMesh(transportTier, direction) {
    return transportTier === "wagon"
      ? this.#buildWagon(direction)
      : this.#buildHandcart(direction);
  }

  #buildHandcart(direction) {
    const group = new THREE.Group();

    const body = new THREE.Mesh(this.handcartBodyGeo, this.bodyMat);
    body.position.y = 0.068;
    body.castShadow = true;
    group.add(body);

    const pack = new THREE.Mesh(this.packGeo, this.canvasMat);
    const loadScaleY = direction === "TO_STORAGE" ? 1.15 : 0.75;
    pack.scale.y = loadScaleY;
    pack.position.set(0, 0.098 + 0.0225 * loadScaleY, -0.01);
    pack.castShadow = true;
    group.add(pack);

    for (const sx of [-0.045, 0.045]) {
      const shaft = new THREE.Mesh(this.shaftGeo, this.wheelMat);
      shaft.position.set(sx, 0.06, 0.12);
      group.add(shaft);
    }

    for (const sx of [-0.075, 0.075]) {
      const wheel = new THREE.Mesh(this.smallWheelGeo, this.wheelMat);
      wheel.position.set(sx, 0.044, -0.01);
      group.add(wheel);
    }

    return group;
  }

  #buildWagon(direction) {
    const group = new THREE.Group();

    const body = new THREE.Mesh(this.wagonBodyGeo, this.bodyMat);
    body.position.y = 0.08;
    body.castShadow = true;
    group.add(body);

    const canopy = new THREE.Mesh(this.canopyGeo, this.canvasMat);
    canopy.scale.y = direction === "TO_STORAGE" ? 1.08 : 0.88;
    canopy.position.set(0, 0.12, -0.01);
    canopy.castShadow = true;
    group.add(canopy);

    for (const sx of [-0.09, 0.09]) {
      for (const sz of [-0.075, 0.075]) {
        const wheel = new THREE.Mesh(this.wagonWheelGeo, this.wheelMat);
        wheel.position.set(sx, 0.05, sz);
        group.add(wheel);
      }
    }

    return group;
  }

  #samplePoints(points, t, reversed, laneOffset) {
    if (points.length === 1) {
      return { x: points[0].x, z: points[0].z, yaw: 0 };
    }

    const lengths = [];
    let total = 0;
    for (let i = 0; i < points.length - 1; i++) {
      const len = Math.hypot(
        points[i + 1].x - points[i].x,
        points[i + 1].z - points[i].z,
      );
      lengths.push(len);
      total += len;
    }

    let dist = t * total;
    let idx = 0;
    while (idx < lengths.length - 1 && dist > lengths[idx]) {
      dist -= lengths[idx];
      idx++;
    }

    const segLen = lengths[idx] || 1;
    const localT = dist / segLen;
    const a = points[idx];
    const b = points[idx + 1];

    const from = reversed ? b : a;
    const to = reversed ? a : b;
    const dx = to.x - from.x;
    const dz = to.z - from.z;
    const len = Math.hypot(dx, dz) || 1;

    const startLane = a.inYard ? 0 : laneOffset;
    const endLane = b.inYard ? 0 : laneOffset;
    const activeLane = startLane + (endLane - startLane) * localT;

    const rightX = -dz / len;
    const rightZ = dx / len;

    return {
      x: a.x + (b.x - a.x) * localT + rightX * activeLane,
      z: a.z + (b.z - a.z) * localT + rightZ * activeLane,
      yaw: Math.atan2(dx, dz),
    };
  }
}

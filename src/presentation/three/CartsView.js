import { CartMeshBuilder } from "./CartMeshBuilder.js";

const MAX_VISIBLE_CARTS = 24;
const LANE_OFFSET = 0.1;
const MIN_SPAWN_SPACING = 0.85;
const YARD_ENTRY_DEPTH = 0.42;
const DRONE_ROTOR_SPEED = 38;

export class CartsView {
  constructor(scene, worldGrid) {
    this.scene = scene;
    this.grid = worldGrid;
    this.meshBuilder = new CartMeshBuilder();
    this.meshes = new Map();
    this.routeCache = new Map();
    this.hiddenDeliveryIds = new Set();
  }

  dispose() {
    for (const mesh of this.meshes.values()) {
      this.scene.remove(mesh);
    }
    this.meshes.clear();
    this.routeCache.clear();
    this.hiddenDeliveryIds.clear();
    this.meshBuilder.dispose();
  }

  sync(
    deliveries,
    buildings = [],
    { transportTier = "handcart", dt = 0.016 } = {},
  ) {
    const activeIds = new Set();
    const visiblePoses = [];
    let byId = null;
    let warehouses = null;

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
      const isDrone = Boolean(d.isDrone);

      let cachedRoute = this.routeCache.get(d.id);
      if (!cachedRoute) {
        if (!byId) {
          byId = new Map();
          warehouses = [];
          for (const b of buildings) {
            byId.set(b.id, b);
            if (b.kind === "storage") warehouses.push(b);
          }
        }
        cachedRoute = this.#buildCachedRoute(d, byId, warehouses);
        this.routeCache.set(d.id, cachedRoute);
      }

      const jitter = isDrone ? 0 : ((d.id % 5) - 2) * 0.012;
      const pose = this.#sampleRoute(
        cachedRoute,
        t,
        reversed,
        isDrone ? 0 : LANE_OFFSET + jitter,
      );

      const alreadyShown = this.meshes.has(d.id);
      if (!alreadyShown) {
        if (
          this.meshes.size >= MAX_VISIBLE_CARTS ||
          (!isDrone && this.#isCrowdedSameDir(pose, visiblePoses))
        ) {
          this.hiddenDeliveryIds.add(d.id);
          continue;
        }
      }

      const hasResCargo =
        transportTier === "handcart" ||
        transportTier === "wagon" ||
        transportTier === "steam_truck";
      const resKey = hasResCargo ? `:${d.resourceId || ""}` : "";
      const variantKey = isDrone
        ? `drone:${d.direction}`
        : `${transportTier}:${d.direction}${resKey}`;
      let cart = this.meshes.get(d.id);
      if (cart && cart.userData.variantKey !== variantKey) {
        this.scene.remove(cart);
        cart = null;
      }

      if (!cart) {
        cart = this.meshBuilder.createCart(
          transportTier,
          d.direction,
          isDrone,
          {
            resourceId: d.resourceId,
          },
        );
        cart.userData.variantKey = variantKey;
        cart.userData.stepPhase = (d.id * 1.7) % (Math.PI * 2);
        this.scene.add(cart);
        this.meshes.set(d.id, cart);
      }

      if (!isDrone) {
        visiblePoses.push(pose);
        this.#animateCartMotion(cart, cachedRoute, d, dt);
      } else if (dt > 0 && Array.isArray(cart.userData.rotors)) {
        for (const blade of cart.userData.rotors) {
          blade.rotation.y +=
            dt * DRONE_ROTOR_SPEED * (blade.userData.spinDir || 1);
        }
      }

      const tile = this.grid.getTile(Math.floor(pose.x), Math.floor(pose.z));
      const baseY = tile?.isBeach ? 0.255 : 0.285;
      const flightArc = isDrone
        ? 0.38 + Math.sin(rawProgress * Math.PI) * 1.15
        : 0;

      cart.position.set(pose.x, baseY + flightArc, pose.z);
      cart.rotation.y = pose.yaw;
      cart.rotation.x = isDrone ? 0.14 : 0;
    }

    for (const [id, mesh] of this.meshes.entries()) {
      if (!activeIds.has(id)) {
        this.scene.remove(mesh);
        this.meshes.delete(id);
      }
    }

    for (const id of this.routeCache.keys()) {
      if (!activeIds.has(id)) {
        this.routeCache.delete(id);
      }
    }

    for (const id of this.hiddenDeliveryIds) {
      if (!activeIds.has(id)) {
        this.hiddenDeliveryIds.delete(id);
      }
    }
  }

  #animateCartMotion(cart, cachedRoute, delivery, dt) {
    if (dt <= 0 || !cart.userData.bodyGroup) return;

    const speed =
      delivery.totalTime > 0 ? cachedRoute.totalLength / delivery.totalTime : 0;
    const distanceStep = speed * dt;

    cart.userData.stepPhase =
      (cart.userData.stepPhase || 0) + distanceStep * 24;
    const phase = cart.userData.stepPhase;
    cart.userData.bodyGroup.position.y = Math.abs(Math.sin(phase)) * 0.004;
    cart.userData.bodyGroup.rotation.z = Math.sin(phase) * 0.025;
  }

  #buildCachedRoute(delivery, byId, warehouses) {
    const isDrone = Boolean(delivery.isDrone);
    const points = isDrone
      ? delivery.path.map((p) => ({ x: p.x + 0.5, z: p.y + 0.5, inYard: true }))
      : this.#buildWorldWaypoints(
          delivery.path,
          byId.get(delivery.targetBuildingId) || null,
          this.#findWarehouseAtRoadEnd(
            delivery.path[delivery.path.length - 1],
            warehouses,
          ),
        );

    const cumLengths = new Float64Array(Math.max(0, points.length - 1));
    let totalLength = 0;
    for (let i = 0; i < points.length - 1; i++) {
      totalLength += Math.hypot(
        points[i + 1].x - points[i].x,
        points[i + 1].z - points[i].z,
      );
      cumLengths[i] = totalLength;
    }

    return { points, cumLengths, totalLength };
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
      if (dist <= 1) return w;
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

  #sampleRoute(cachedRoute, t, reversed, laneOffset) {
    const { points, cumLengths, totalLength } = cachedRoute;
    if (points.length <= 1 || totalLength <= 0) {
      return { x: points[0].x, z: points[0].z, yaw: 0 };
    }

    const dist = t * totalLength;
    let lo = 0;
    let hi = cumLengths.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cumLengths[mid] < dist) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }

    const prevCum = lo > 0 ? cumLengths[lo - 1] : 0;
    const segLen = cumLengths[lo] - prevCum || 1;
    const localT = (dist - prevCum) / segLen;
    const a = points[lo];
    const b = points[lo + 1];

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

import * as THREE from "three";
import {
  CART_MATERIALS,
  CART_GEOMETRIES,
  CART_BLUEPRINTS,
} from "./cartBlueprints.js";

const TIMBER_RESOURCES = new Set(["wood", "planks"]);
const SACK_RESOURCES = new Set([
  "grain",
  "flour",
  "bread",
  "saltpeter",
  "sand",
  "clay",
]);
const COAL_RESOURCES = new Set(["coal", "charcoal", "gunpowder", "coke"]);
const ORE_RESOURCES = new Set(["iron_ore"]);
const STONE_RESOURCES = new Set(["stone"]);
const SULFUR_RESOURCES = new Set(["sulfur"]);
const BRICK_RESOURCES = new Set(["bricks"]);
const METAL_RESOURCES = new Set([
  "iron",
  "pig_iron",
  "cast_iron_goods",
  "steel",
  "iron_tools",
]);
const BARREL_RESOURCES = new Set(["oil", "chemicals", "fertilizer"]);

function createGeometryFromSpec([kind, a, b, c, d]) {
  if (kind === "box") return new THREE.BoxGeometry(a, b, c);
  if (kind === "canopy") {
    const g = new THREE.CylinderGeometry(a, a, b, c, 1, false, 0, Math.PI);
    g.rotateZ(Math.PI / 2);
    g.rotateY(Math.PI / 2);
    return g;
  }
  const g = new THREE.CylinderGeometry(a, b, c, d);
  if (kind === "cylX") g.rotateX(Math.PI / 2);
  if (kind === "cylZ") g.rotateZ(Math.PI / 2);
  return g;
}

export class CartMeshBuilder {
  constructor() {
    this.geos = {};
    this.mats = {};

    for (const [key, spec] of Object.entries(CART_GEOMETRIES)) {
      this.geos[key] = createGeometryFromSpec(spec);
    }
    for (const [key, props] of Object.entries(CART_MATERIALS)) {
      this.mats[key] = new THREE.MeshStandardMaterial(props);
    }
  }

  dispose() {
    for (const g of Object.values(this.geos)) g.dispose();
    for (const m of Object.values(this.mats)) m.dispose();
    this.geos = {};
    this.mats = {};
  }

  createCart(
    transportTier,
    direction,
    isDrone = false,
    { resourceId = null } = {},
  ) {
    if (isDrone) return this.#buildDrone(direction);
    const bp = CART_BLUEPRINTS[transportTier] || CART_BLUEPRINTS.handcart;
    const isLoaded = direction === "TO_STORAGE";

    if (bp.customBuilder === "handcart") {
      return this.#buildHandcart(isLoaded, resourceId);
    }
    if (bp.customBuilder === "wagon") {
      return this.#buildWagon(isLoaded, resourceId);
    }
    if (bp.customBuilder === "steam_truck") {
      return this.#buildSteamTruck(bp, isLoaded, resourceId);
    }
    return this.#buildFromBlueprint(bp, isLoaded);
  }

  #addMesh(parent, geoKey, matKey, [x, y, z], shadow = false) {
    const mesh = new THREE.Mesh(this.geos[geoKey], this.mats[matKey]);
    mesh.position.set(x, y, z);
    if (shadow) mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  }

  #buildHandcart(isLoaded, resourceId) {
    const group = new THREE.Group();
    const bodyGroup = new THREE.Group();
    group.add(bodyGroup);
    group.userData.bodyGroup = bodyGroup;

    const cartZ = 0;
    const floorY = 0.068;

    this.#addMesh(bodyGroup, "handcartAxle", "iron", [0, 0.052, cartZ]);
    this.#addMesh(
      bodyGroup,
      "handcartFloor",
      "plank",
      [0, floorY, cartZ],
      true,
    );

    for (const sx of [-0.058, 0.058]) {
      for (const sz of [cartZ - 0.082, cartZ + 0.082]) {
        this.#addMesh(
          bodyGroup,
          "handcartPost",
          "darkWood",
          [sx, floorY + 0.032, sz],
          true,
        );
      }
      for (const ry of [floorY + 0.022, floorY + 0.048]) {
        this.#addMesh(
          bodyGroup,
          "handcartSideRail",
          "body",
          [sx, ry, cartZ],
          true,
        );
      }
    }

    for (const sz of [cartZ - 0.082, cartZ + 0.082]) {
      for (const ry of [floorY + 0.022, floorY + 0.048]) {
        this.#addMesh(bodyGroup, "handcartEndRail", "body", [0, ry, sz], true);
      }
    }

    for (const wx of [-0.078, 0.078]) {
      this.#addMesh(group, "handWheelRim", "wheel", [wx, 0.052, cartZ], true);
      this.#addMesh(group, "handWheelInner", "plank", [wx, 0.052, cartZ]);
      this.#addMesh(group, "handWheelHub", "iron", [wx, 0.052, cartZ]);
      this.#addMesh(group, "handWheelSpokeV", "darkWood", [wx, 0.052, cartZ]);
      this.#addMesh(group, "handWheelSpokeH", "darkWood", [wx, 0.052, cartZ]);
    }

    if (isLoaded || resourceId) {
      this.#addCargoToBed(bodyGroup, floorY + 0.008, cartZ, resourceId);
    }

    return group;
  }

  #buildWagon(isLoaded, resourceId) {
    const group = new THREE.Group();
    const bodyGroup = new THREE.Group();
    group.add(bodyGroup);
    group.userData.bodyGroup = bodyGroup;

    // 1. Рама, оси и разноразмерные колёса (передние поворотные меньше, задние больше)
    this.#addMesh(bodyGroup, "wagonChassis", "darkWood", [0, 0.056, 0], true);
    this.#addMesh(bodyGroup, "wagonAxle", "iron", [0, 0.044, 0.088]);
    this.#addMesh(bodyGroup, "wagonAxle", "iron", [0, 0.058, -0.085]);

    for (const wx of [-0.092, 0.092]) {
      this.#addMesh(group, "wagonFrontRim", "wheel", [wx, 0.044, 0.088], true);
      this.#addMesh(group, "wagonFrontInner", "plank", [wx, 0.044, 0.088]);
      this.#addMesh(group, "wagonHub", "iron", [wx, 0.044, 0.088]);

      this.#addMesh(group, "wagonRearRim", "wheel", [wx, 0.058, -0.085], true);
      this.#addMesh(group, "wagonRearInner", "plank", [wx, 0.058, -0.085]);
      this.#addMesh(group, "wagonHub", "iron", [wx, 0.058, -0.085]);
    }

    // 2. Открытый дощатый кузов с решётчатыми бортами (как у ручной тележки)
    const floorY = 0.074;
    const bedZ = -0.03;
    this.#addMesh(bodyGroup, "wagonBedFloor", "plank", [0, floorY, bedZ], true);

    for (const sx of [-0.077, 0.077]) {
      for (const rz of [-0.133, -0.064, 0.004, 0.073]) {
        this.#addMesh(
          bodyGroup,
          "wagonRibPost",
          "darkWood",
          [sx, floorY + 0.035, rz],
          true,
        );
      }
      for (const ry of [floorY + 0.024, floorY + 0.052]) {
        this.#addMesh(bodyGroup, "wagonSideRail", "body", [sx, ry, bedZ], true);
      }
    }

    // Передний и задний дощатые борта с просветами
    for (const ez of [-0.133, 0.073]) {
      for (const ry of [floorY + 0.024, floorY + 0.052]) {
        this.#addMesh(bodyGroup, "wagonEndRail", "body", [0, ry, ez], true);
      }
    }

    // Боковой инструментальный ящик слева
    this.#addMesh(
      bodyGroup,
      "wagonToolBox",
      "darkWood",
      [-0.092, floorY + 0.015, 0.01],
      true,
    );

    // 3. Козлы возницы спереди, подножка и латунный фонарик
    this.#addMesh(bodyGroup, "wagonFootboard", "darkWood", [
      0,
      floorY + 0.006,
      0.145,
    ]);
    this.#addMesh(
      bodyGroup,
      "wagonSeat",
      "plank",
      [0, floorY + 0.052, 0.112],
      true,
    );
    this.#addMesh(bodyGroup, "wagonSeatBack", "darkWood", [
      0,
      floorY + 0.074,
      0.096,
    ]);
    this.#addMesh(bodyGroup, "wagonLantern", "light", [
      0.082,
      floorY + 0.072,
      0.125,
    ]);

    // 4. Видимый груз в открытом кузове фургона
    if (isLoaded || resourceId) {
      const cargoGroup = new THREE.Group();
      this.#addCargoToBed(cargoGroup, 0, 0, resourceId);
      cargoGroup.scale.set(1.24, 1.15, 1.26);
      cargoGroup.position.set(0, floorY + 0.008, bedZ);
      bodyGroup.add(cargoGroup);
    }

    return group;
  }

  #buildSteamTruck(bp, isLoaded, resourceId) {
    const group = new THREE.Group();
    const bodyGroup = new THREE.Group();
    group.add(bodyGroup);
    group.userData.bodyGroup = bodyGroup;

    // 1. Тяжёлое клёпаное шасси и бампер
    this.#addMesh(bodyGroup, "truckChassis", "iron", [0, 0.068, 0], true);
    this.#addMesh(bodyGroup, "truckBumper", "steel", [0, 0.068, 0.182], true);

    // 2. Паровой котёл с передней дверцей дымовой коробки, латунными обручами, топкой, маховиком и трубой с устьем
    this.#addMesh(bodyGroup, "truckBoiler", "steel", [0, 0.126, 0.105], true);
    this.#addMesh(bodyGroup, "truckBoilerCap", "iron", [0, 0.126, 0.164]);
    for (const bz of [0.068, 0.105, 0.142]) {
      this.#addMesh(bodyGroup, "truckBoilerBand", "brass", [0, 0.126, bz]);
    }
    this.#addMesh(bodyGroup, "truckFirebox", "iron", [0, 0.088, 0.095], true);
    this.#addMesh(bodyGroup, "truckFireGlow", "firebox", [0, 0.084, 0.095]);

    // Боковой латунный маховик паровой машины справа
    this.#addMesh(bodyGroup, "truckFlywheel", "brass", [0.064, 0.128, 0.072]);
    this.#addMesh(bodyGroup, "truckFlywheelHub", "iron", [0.064, 0.128, 0.072]);

    // Дымовая труба с латунным раструбом и тёмным устьем сверху
    this.#addMesh(bodyGroup, "truckStack", "iron", [0, 0.205, 0.135], true);
    this.#addMesh(bodyGroup, "truckStackCap", "brass", [0, 0.268, 0.135]);
    this.#addMesh(bodyGroup, "truckStackFlue", "tire", [0, 0.278, 0.135]);

    for (const lx of [-0.06, 0.06]) {
      this.#addMesh(bodyGroup, "truckHeadlight", "light", [lx, 0.096, 0.178]);
    }

    // 3. Кабина машиниста с лобовым окном, красными бортами и крышей с козырьком
    this.#addMesh(bodyGroup, "truckCabFloor", "darkWood", [0, 0.09, 0.014]);
    this.#addMesh(bodyGroup, "truckCabBack", "cab", [0, 0.138, -0.024], true);
    this.#addMesh(bodyGroup, "truckCabFront", "cab", [0, 0.114, 0.052], true);
    this.#addMesh(bodyGroup, "truckCabWindshield", "glass", [0, 0.158, 0.052]);
    for (const sx of [-0.072, 0.072]) {
      this.#addMesh(bodyGroup, "truckCabSide", "cab", [sx, 0.114, 0.014], true);
      this.#addMesh(bodyGroup, "truckCabPost", "brass", [sx, 0.138, 0.052]);
      this.#addMesh(bodyGroup, "truckCabPost", "iron", [sx, 0.138, -0.024]);
    }
    this.#addMesh(bodyGroup, "truckCabRoof", "iron", [0, 0.192, 0.016], true);

    // 4. Решётчатый деревянный кузов с просветами между рейками (чтобы груз читался сбоку)
    const bedZ = -0.108;
    const bedFloorY = 0.09;
    this.#addMesh(
      bodyGroup,
      "truckBedFloor",
      "plank",
      [0, bedFloorY, bedZ],
      true,
    );
    for (const sx of [-0.076, 0.076]) {
      for (const ry of [bedFloorY + 0.022, bedFloorY + 0.048]) {
        this.#addMesh(
          bodyGroup,
          "truckBedSideRail",
          "body",
          [sx, ry, bedZ],
          true,
        );
      }
      for (const pz of [bedZ - 0.072, bedZ, bedZ + 0.072]) {
        this.#addMesh(bodyGroup, "truckBedPost", "iron", [
          sx,
          bedFloorY + 0.036,
          pz,
        ]);
      }
    }
    for (const ry of [bedFloorY + 0.022, bedFloorY + 0.048]) {
      this.#addMesh(
        bodyGroup,
        "truckBedEndRail",
        "body",
        [0, ry, bedZ - 0.074],
        true,
      );
    }

    // 5. Литые колёса со светлыми ободами и латунными ступицами
    for (const wx of [-0.092, 0.092]) {
      this.#addMesh(group, "truckFrontWheel", "tire", [wx, 0.046, 0.112], true);
      this.#addMesh(group, "truckFrontRim", "steel", [wx, 0.046, 0.112]);
      this.#addMesh(group, "truckFrontHub", "brass", [wx, 0.046, 0.112]);

      this.#addMesh(group, "truckRearWheel", "tire", [wx, 0.062, -0.096], true);
      this.#addMesh(group, "truckRearRim", "steel", [wx, 0.062, -0.096]);
      this.#addMesh(group, "truckRearHub", "brass", [wx, 0.062, -0.096]);
    }

    // 6. Груз в кузове
    if (isLoaded || resourceId) {
      this.#addCargoToBed(bodyGroup, bedFloorY + 0.008, bedZ, resourceId);
    }

    if (bp.chimneys) {
      group.userData.chimneys = bp.chimneys.map((ch) => ({ ...ch }));
    }

    return group;
  }

  #addCargoToBed(parent, baseY, bedZ, resourceId) {
    if (TIMBER_RESOURCES.has(resourceId)) {
      const logs = [
        [-0.024, baseY + 0.02],
        [0.024, baseY + 0.02],
        [0, baseY + 0.052],
      ];
      for (const [lx, ly] of logs) {
        this.#addMesh(parent, "cargoLog", "logBark", [lx, ly, bedZ], true);
        this.#addMesh(parent, "cargoLogEnd", "logCut", [lx, ly, bedZ]);
      }
      return;
    }
    if (SACK_RESOURCES.has(resourceId)) {
      for (const sz of [bedZ - 0.036, bedZ + 0.036]) {
        this.#addMesh(
          parent,
          "cargoSack",
          "sack",
          [0, baseY + 0.034, sz],
          true,
        );
        this.#addMesh(parent, "cargoSackTie", "darkWood", [
          0,
          baseY + 0.054,
          sz,
        ]);
      }
      return;
    }
    if (
      COAL_RESOURCES.has(resourceId) ||
      ORE_RESOURCES.has(resourceId) ||
      STONE_RESOURCES.has(resourceId) ||
      SULFUR_RESOURCES.has(resourceId)
    ) {
      const mat = COAL_RESOURCES.has(resourceId)
        ? "coalChunk"
        : ORE_RESOURCES.has(resourceId)
          ? "oreChunk"
          : SULFUR_RESOURCES.has(resourceId)
            ? "sulfurChunk"
            : "stoneChunk";
      this.#addMesh(
        parent,
        "cargoHeapBase",
        mat,
        [0, baseY + 0.018, bedZ],
        true,
      );
      this.#addMesh(
        parent,
        "cargoHeapTop",
        mat,
        [0, baseY + 0.048, bedZ],
        true,
      );
      return;
    }
    if (BRICK_RESOURCES.has(resourceId) || METAL_RESOURCES.has(resourceId)) {
      const mat = BRICK_RESOURCES.has(resourceId) ? "brickStack" : "metalStack";
      this.#addMesh(
        parent,
        "cargoStackLower",
        mat,
        [0, baseY + 0.014, bedZ],
        true,
      );
      this.#addMesh(
        parent,
        "cargoStackUpper",
        mat,
        [0, baseY + 0.04, bedZ],
        true,
      );
      return;
    }
    if (BARREL_RESOURCES.has(resourceId)) {
      this.#addMesh(
        parent,
        "cargoBarrel",
        "body",
        [0, baseY + 0.032, bedZ],
        true,
      );
      for (const bz of [bedZ - 0.035, bedZ + 0.035]) {
        this.#addMesh(parent, "cargoBarrelBand", "iron", [
          0,
          baseY + 0.032,
          bz,
        ]);
      }
      return;
    }
    this.#addMesh(
      parent,
      "cargoCrate",
      "canvas",
      [0, baseY + 0.028, bedZ],
      true,
    );
    this.#addMesh(parent, "cargoCrateBand", "darkWood", [
      0,
      baseY + 0.028,
      bedZ,
    ]);
  }
  #buildFromBlueprint(bp, isLoaded) {
    const group = new THREE.Group();
    for (const p of bp.parts) {
      const mesh = new THREE.Mesh(this.geos[p.geo], this.mats[p.mat]);
      mesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
      if (p.shadow) mesh.castShadow = true;
      group.add(mesh);
    }
    if (bp.cargo) {
      const c = bp.cargo;
      const scaleY = isLoaded ? c.scales[0] : c.scales[1];
      const mesh = new THREE.Mesh(this.geos[c.geo], this.mats[c.mat]);
      mesh.scale.y = scaleY;
      mesh.position.set(0, c.baseY + c.halfH * scaleY, c.z);
      mesh.castShadow = true;
      group.add(mesh);
    }
    if (bp.boxPod) {
      const pod = bp.boxPod;
      const matKey = isLoaded ? pod.mats[0] : pod.mats[1];
      const mesh = new THREE.Mesh(this.geos[pod.geo], this.mats[matKey]);
      mesh.position.set(pod.pos[0], pod.pos[1], pod.pos[2]);
      mesh.castShadow = true;
      group.add(mesh);
    }
    if (bp.chimneys) {
      group.userData.chimneys = bp.chimneys.map((ch) => ({ ...ch }));
    }
    return group;
  }
  #buildDrone(direction) {
    const group = new THREE.Group();
    const body = new THREE.Mesh(this.geos.droneBody, this.mats.dieselBoxLoaded);
    body.position.y = 0.04;
    body.castShadow = true;
    group.add(body);
    for (const rot of [Math.PI / 4, -Math.PI / 4]) {
      const arm = new THREE.Mesh(this.geos.droneArm, this.mats.iron);
      arm.position.y = 0.045;
      arm.rotation.y = rot;
      group.add(arm);
    }
    const rotors = [];
    const mounts = [
      [-0.085, -0.085, 1],
      [0.085, -0.085, -1],
      [-0.085, 0.085, -1],
      [0.085, 0.085, 1],
    ];
    for (let i = 0; i < mounts.length; i++) {
      const [rx, rz, dir] = mounts[i];
      const hub = new THREE.Mesh(this.geos.droneHub, this.mats.iron);
      hub.position.set(rx, 0.052, rz);
      group.add(hub);
      const blade = new THREE.Mesh(this.geos.droneBlade, this.mats.droneRotor);
      blade.position.set(rx, 0.058, rz);
      blade.rotation.y = i * 0.7;
      blade.userData.spinDir = dir;
      group.add(blade);
      rotors.push(blade);
    }
    group.userData.rotors = rotors;
    const pod = new THREE.Mesh(
      this.geos.dronePod,
      direction === "TO_STORAGE"
        ? this.mats.dronePod
        : this.mats.dieselBoxEmpty,
    );
    pod.castShadow = true;
    group.add(pod);
    return group;
  }
}

import * as THREE from "three";

export class CartMeshBuilder {
  constructor() {
    // 1. Двуколка (старт)
    this.handcartBodyGeo = new THREE.BoxGeometry(0.13, 0.06, 0.17);
    this.shaftGeo = new THREE.BoxGeometry(0.016, 0.016, 0.1);
    this.packGeo = new THREE.BoxGeometry(0.095, 0.045, 0.11);
    this.smallWheelGeo = new THREE.CylinderGeometry(0.044, 0.044, 0.02, 8);
    this.smallWheelGeo.rotateZ(Math.PI / 2);

    // 2. Крытый фургон (после stone_roads)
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

    // 3. Паровой грузовик / локомобиль (после steam_power)
    this.truckChassisGeo = new THREE.BoxGeometry(0.16, 0.045, 0.31);
    this.truckBoilerGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.11, 10);
    this.truckBoilerGeo.rotateX(Math.PI / 2);
    this.truckStackGeo = new THREE.CylinderGeometry(0.015, 0.019, 0.11, 8);
    this.truckStackCapGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.016, 8);
    this.truckCabGeo = new THREE.BoxGeometry(0.145, 0.085, 0.075);
    this.truckCabRoofGeo = new THREE.BoxGeometry(0.16, 0.016, 0.09);
    this.truckBedSideGeo = new THREE.BoxGeometry(0.016, 0.045, 0.13);
    this.truckCargoGeo = new THREE.BoxGeometry(0.125, 0.055, 0.115);
    this.truckFrontWheelGeo = new THREE.CylinderGeometry(
      0.044,
      0.044,
      0.024,
      10,
    );
    this.truckFrontWheelGeo.rotateZ(Math.PI / 2);
    this.truckRearWheelGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.028, 10);
    this.truckRearWheelGeo.rotateZ(Math.PI / 2);

    // 4. Дизельный грузовик (после petrochemistry)
    this.dieselChassisGeo = new THREE.BoxGeometry(0.165, 0.036, 0.35);
    this.dieselCabGeo = new THREE.BoxGeometry(0.165, 0.105, 0.095);
    this.dieselWindshieldGeo = new THREE.BoxGeometry(0.145, 0.045, 0.012);
    this.dieselHeadlightGeo = new THREE.BoxGeometry(0.024, 0.016, 0.012);
    this.dieselBoxGeo = new THREE.BoxGeometry(0.175, 0.125, 0.22);
    this.dieselTireGeo = new THREE.CylinderGeometry(0.046, 0.046, 0.028, 12);
    this.dieselTireGeo.rotateZ(Math.PI / 2);
    this.dieselRimGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.03, 10);
    this.dieselRimGeo.rotateZ(Math.PI / 2);

    // 5. Грузовой дрон-квадрокоптер (после green_energy_and_drones)
    this.droneBodyGeo = new THREE.BoxGeometry(0.11, 0.035, 0.13);
    this.droneArmGeo = new THREE.BoxGeometry(0.24, 0.014, 0.016);
    this.droneBladeGeo = new THREE.BoxGeometry(0.088, 0.005, 0.014);
    this.droneHubGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.01, 8);
    this.dronePodGeo = new THREE.BoxGeometry(0.085, 0.055, 0.095);

    // Общие материалы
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
    this.ironMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.72,
      metalness: 0.35,
    });
    this.steelMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.65,
      metalness: 0.4,
    });
    this.brassMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.45,
      metalness: 0.6,
    });
    this.cabMat = new THREE.MeshStandardMaterial({
      color: 0x991b1b,
      roughness: 0.82,
    });
    this.dieselCabMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      roughness: 0.55,
      metalness: 0.25,
    });
    this.dieselBoxLoadedMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.65,
    });
    this.dieselBoxEmptyMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.75,
    });
    this.glassMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      roughness: 0.25,
      metalness: 0.3,
    });
    this.lightMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.5,
    });
    this.tireMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.88,
    });
    this.rimMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.45,
      metalness: 0.6,
    });
    this.droneRotorMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.65,
    });
    this.dronePodMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      roughness: 0.5,
    });
  }

  createCart(transportTier, direction, isDrone = false) {
    if (isDrone) {
      return this.#buildDrone(direction);
    }
    if (transportTier === "diesel_truck") {
      return this.#buildDieselTruck(direction);
    }
    if (transportTier === "steam_truck") {
      return this.#buildSteamTruck(direction);
    }
    if (transportTier === "wagon") {
      return this.#buildWagon(direction);
    }
    return this.#buildHandcart(direction);
  }

  #buildDrone(direction) {
    const group = new THREE.Group();

    const body = new THREE.Mesh(this.droneBodyGeo, this.dieselBoxLoadedMat);
    body.position.y = 0.04;
    body.castShadow = true;
    group.add(body);

    for (const rot of [Math.PI / 4, -Math.PI / 4]) {
      const arm = new THREE.Mesh(this.droneArmGeo, this.ironMat);
      arm.position.y = 0.045;
      arm.rotation.y = rot;
      group.add(arm);
    }

    const rotors = [];
    const motorMounts = [
      [-0.085, -0.085, 1],
      [0.085, -0.085, -1],
      [-0.085, 0.085, -1],
      [0.085, 0.085, 1],
    ];

    for (let i = 0; i < motorMounts.length; i++) {
      const [rx, rz, dir] = motorMounts[i];
      const hub = new THREE.Mesh(this.droneHubGeo, this.ironMat);
      hub.position.set(rx, 0.052, rz);
      group.add(hub);

      const blade = new THREE.Mesh(this.droneBladeGeo, this.droneRotorMat);
      blade.position.set(rx, 0.058, rz);
      blade.rotation.y = i * 0.7;
      blade.userData.spinDir = dir;
      group.add(blade);
      rotors.push(blade);
    }
    group.userData.rotors = rotors;

    const pod = new THREE.Mesh(
      this.dronePodGeo,
      direction === "TO_STORAGE" ? this.dronePodMat : this.dieselBoxEmptyMat,
    );
    pod.position.y = 0.0;
    pod.castShadow = true;
    group.add(pod);

    return group;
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

  #buildSteamTruck(direction) {
    const group = new THREE.Group();

    const chassis = new THREE.Mesh(this.truckChassisGeo, this.ironMat);
    chassis.position.set(0, 0.068, 0);
    chassis.castShadow = true;
    group.add(chassis);

    const boiler = new THREE.Mesh(this.truckBoilerGeo, this.steelMat);
    boiler.position.set(0, 0.12, 0.095);
    boiler.castShadow = true;
    group.add(boiler);

    const stack = new THREE.Mesh(this.truckStackGeo, this.ironMat);
    stack.position.set(0, 0.195, 0.125);
    stack.castShadow = true;
    group.add(stack);

    const stackCap = new THREE.Mesh(this.truckStackCapGeo, this.brassMat);
    stackCap.position.set(0, 0.252, 0.125);
    group.add(stackCap);

    const cab = new THREE.Mesh(this.truckCabGeo, this.cabMat);
    cab.position.set(0, 0.132, 0.005);
    cab.castShadow = true;
    group.add(cab);

    const cabRoof = new THREE.Mesh(this.truckCabRoofGeo, this.ironMat);
    cabRoof.position.set(0, 0.18, 0.005);
    cabRoof.castShadow = true;
    group.add(cabRoof);

    for (const sx of [-0.072, 0.072]) {
      const side = new THREE.Mesh(this.truckBedSideGeo, this.bodyMat);
      side.position.set(sx, 0.112, -0.09);
      side.castShadow = true;
      group.add(side);
    }

    const cargo = new THREE.Mesh(this.truckCargoGeo, this.canvasMat);
    const loadScaleY = direction === "TO_STORAGE" ? 1.15 : 0.72;
    cargo.scale.y = loadScaleY;
    cargo.position.set(0, 0.09 + 0.0275 * loadScaleY, -0.09);
    cargo.castShadow = true;
    group.add(cargo);

    for (const sx of [-0.09, 0.09]) {
      const frontWheel = new THREE.Mesh(this.truckFrontWheelGeo, this.ironMat);
      frontWheel.position.set(sx, 0.044, 0.095);
      frontWheel.castShadow = true;
      group.add(frontWheel);
      const rearWheel = new THREE.Mesh(this.truckRearWheelGeo, this.ironMat);
      rearWheel.position.set(sx, 0.06, -0.085);
      rearWheel.castShadow = true;
      group.add(rearWheel);
    }
    group.userData.chimneys = [
      {
        x: 0,
        y: 0.27,
        z: 0.125,
        color: "steam",
        scale: 0.42,
        maxAge: 1.05,
      },
    ];
    return group;
  }
  #buildDieselTruck(direction) {
    const group = new THREE.Group();
    const chassis = new THREE.Mesh(this.dieselChassisGeo, this.ironMat);
    chassis.position.set(0, 0.058, 0);
    chassis.castShadow = true;
    group.add(chassis);
    const cab = new THREE.Mesh(this.dieselCabGeo, this.dieselCabMat);
    cab.position.set(0, 0.125, 0.115);
    cab.castShadow = true;
    group.add(cab);
    const windshield = new THREE.Mesh(this.dieselWindshieldGeo, this.glassMat);
    windshield.position.set(0, 0.14, 0.162);
    group.add(windshield);
    for (const sx of [-0.055, 0.055]) {
      const light = new THREE.Mesh(this.dieselHeadlightGeo, this.lightMat);
      light.position.set(sx, 0.088, 0.163);
      group.add(light);
    }
    const boxMat =
      direction === "TO_STORAGE"
        ? this.dieselBoxLoadedMat
        : this.dieselBoxEmptyMat;
    const cargoBox = new THREE.Mesh(this.dieselBoxGeo, boxMat);
    cargoBox.position.set(0, 0.138, -0.055);
    cargoBox.castShadow = true;
    group.add(cargoBox);
    for (const sx of [-0.092, 0.092]) {
      for (const sz of [0.115, -0.095]) {
        const tire = new THREE.Mesh(this.dieselTireGeo, this.tireMat);
        tire.position.set(sx, 0.046, sz);
        tire.castShadow = true;
        group.add(tire);
        const rim = new THREE.Mesh(this.dieselRimGeo, this.rimMat);
        rim.position.set(sx, 0.046, sz);
        group.add(rim);
      }
    }
    return group;
  }
}

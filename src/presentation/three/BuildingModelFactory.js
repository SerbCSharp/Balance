import * as THREE from "three";

const MATS = {
  road: new THREE.MeshStandardMaterial({ color: 0x7f8c8d, roughness: 0.85 }),
  roadEdge: new THREE.MeshStandardMaterial({ color: 0x636e72, roughness: 0.9 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x8d6e63, roughness: 0.75 }),
  darkWood: new THREE.MeshStandardMaterial({ color: 0x4e342e, roughness: 0.8 }),
  plaster: new THREE.MeshStandardMaterial({ color: 0xf7f1e3, roughness: 0.72 }),
  warmStone: new THREE.MeshStandardMaterial({
    color: 0xd1ccc0,
    roughness: 0.8,
  }),
  stone: new THREE.MeshStandardMaterial({ color: 0x7f8fa6, roughness: 0.85 }),
  brick: new THREE.MeshStandardMaterial({ color: 0xb33939, roughness: 0.72 }),
  roofRed: new THREE.MeshStandardMaterial({ color: 0xcd6133, roughness: 0.65 }),
  roofTile: new THREE.MeshStandardMaterial({
    color: 0xc0392b,
    roughness: 0.65,
  }),
  roofSlate: new THREE.MeshStandardMaterial({
    color: 0x34495e,
    roughness: 0.7,
  }),
  roofPurple: new THREE.MeshStandardMaterial({
    color: 0x8e44ad,
    roughness: 0.6,
  }),
  goldTent: new THREE.MeshStandardMaterial({ color: 0xf39c12, roughness: 0.6 }),
  breadLoaf: new THREE.MeshStandardMaterial({
    color: 0xe67e22,
    roughness: 0.55,
  }),
  windowWarm: new THREE.MeshStandardMaterial({
    color: 0xffeaa7,
    emissive: 0xfdcb6e,
    emissiveIntensity: 0.35,
    roughness: 0.3,
  }),
  bush: new THREE.MeshStandardMaterial({ color: 0x2ecc71, roughness: 0.8 }),
  wheat: new THREE.MeshStandardMaterial({ color: 0xf1c40f, roughness: 0.75 }),
  soil: new THREE.MeshStandardMaterial({ color: 0x6e472b, roughness: 0.95 }),
  sail: new THREE.MeshStandardMaterial({
    color: 0xfdfefe,
    roughness: 0.5,
    side: THREE.DoubleSide,
  }),
  smoke: new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.55,
  }),
};

export class BuildingModelFactory {
  static create(type, tier = 1) {
    if (tier >= 2) {
      if (type === "HOUSE") return this._createStoneHouse();
      if (type === "MILL") return this._createMechanicalMill();
      if (type === "FARM") return this._createUpgradedFarm();
      if (type === "BAKERY") return this._createUpgradedBakery();
      if (type === "MARKET") return this._createUpgradedMarket();
    }

    switch (type) {
      case "ROAD":
        return this._createRoad();
      case "MARKET":
        return this._createMarket();
      case "HOUSE":
        return this._createHouse();
      case "FARM":
        return this._createFarm();
      case "MILL":
        return this._createMill();
      case "BAKERY":
        return this._createBakery();
      case "UNIVERSITY":
        return this._createUniversity();
      case "CLAY_PIT":
        return this._createClayPit();
      case "BRICKWORKS":
        return this._createBrickworks();
      case "IRON_MINE":
        return this._createIronMine();
      case "SMITHY":
        return this._createSmithy();
      default:
        return this._createFallback();
    }
  }

  static _box(w, h, d, mat, x = 0, y = h / 2, z = 0, castShadow = true) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    return mesh;
  }

  static _createPitchedRoof(
    width,
    length,
    height,
    mat,
    yBase,
    xOffset = 0,
    zOffset = 0,
  ) {
    const roofGroup = new THREE.Group();
    roofGroup.position.set(xOffset, yBase, zOffset);

    const halfW = width / 2;
    const slopeAngle = Math.atan2(height, halfW);
    const slopeLen = Math.hypot(halfW, height) + 0.12;
    const thickness = 0.08;

    const leftSlope = new THREE.Mesh(
      new THREE.BoxGeometry(slopeLen, thickness, length + 0.16),
      mat,
    );
    leftSlope.position.set(-halfW / 2 - 0.03, height / 2, 0);
    leftSlope.rotation.z = slopeAngle;
    leftSlope.castShadow = true;
    leftSlope.receiveShadow = true;

    const rightSlope = new THREE.Mesh(
      new THREE.BoxGeometry(slopeLen, thickness, length + 0.16),
      mat,
    );
    rightSlope.position.set(halfW / 2 + 0.03, height / 2, 0);
    rightSlope.rotation.z = -slopeAngle;
    rightSlope.castShadow = true;
    rightSlope.receiveShadow = true;

    const ridge = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.1, length + 0.18),
      MATS.darkWood,
    );
    ridge.position.set(0, height + 0.02, 0);
    ridge.castShadow = true;

    const gableShape = new THREE.Shape();
    gableShape.moveTo(-halfW, 0);
    gableShape.lineTo(halfW, 0);
    gableShape.lineTo(0, height);
    gableShape.closePath();

    const gableGeo = new THREE.ExtrudeGeometry(gableShape, {
      depth: length - 0.04,
      bevelEnabled: false,
    });
    const gable = new THREE.Mesh(gableGeo, MATS.plaster);
    gable.position.set(0, 0, -(length - 0.04) / 2);
    gable.castShadow = true;
    gable.receiveShadow = true;

    roofGroup.add(gable, leftSlope, rightSlope, ridge);
    return roofGroup;
  }

  static _createRoad() {
    const group = new THREE.Group();
    group.add(this._box(1.96, 0.05, 1.96, MATS.roadEdge, 0, 0.025, 0, false));
    group.add(this._box(1.78, 0.07, 1.78, MATS.road, 0, 0.035, 0, false));
    return { mesh: group, height: 0.1, animate: null };
  }

  static _createMarket() {
    const group = new THREE.Group();
    group.add(this._box(1.85, 0.14, 1.85, MATS.stone, 0, 0.07, 0));
    group.add(this._box(1.15, 0.75, 1.15, MATS.plaster, 0, 0.51, 0));

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(1.05, 0.65, 4),
      MATS.roofPurple,
    );
    roof.position.set(0, 1.2, 0);
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    group.add(roof);

    group.add(this._box(0.35, 0.32, 0.9, MATS.wood, 0.72, 0.3, 0));
    group.add(this._box(0.45, 0.06, 0.95, MATS.goldTent, 0.72, 0.65, 0));
    group.add(this._box(0.32, 0.3, 0.32, MATS.goldTent, -0.68, 0.29, 0.45));
    group.add(this._box(0.28, 0.26, 0.28, MATS.darkWood, -0.68, 0.27, -0.35));

    return { mesh: group, height: 1.55, animate: null };
  }

  static _createUpgradedMarket() {
    const group = new THREE.Group();
    group.add(this._box(1.92, 0.16, 1.92, MATS.stone, 0, 0.08, 0));
    group.add(this._box(1.45, 0.85, 1.25, MATS.warmStone, 0, 0.58, -0.1));
    group.add(
      this._createPitchedRoof(1.48, 1.28, 0.48, MATS.roofPurple, 1.0, 0, -0.1),
    );

    group.add(this._box(0.45, 0.5, 0.45, MATS.brick, 0, 1.55, -0.1));
    const spire = new THREE.Mesh(
      new THREE.ConeGeometry(0.36, 0.48, 4),
      MATS.goldTent,
    );
    spire.position.set(0, 2.02, -0.1);
    spire.rotation.y = Math.PI / 4;
    spire.castShadow = true;
    group.add(spire);

    group.add(this._box(1.55, 0.3, 0.38, MATS.wood, 0, 0.31, 0.68));
    group.add(this._box(1.65, 0.06, 0.46, MATS.goldTent, 0, 0.68, 0.68));

    return { mesh: group, height: 2.25, animate: null };
  }

  static _createHouse() {
    const group = new THREE.Group();

    group.add(this._box(1.26, 0.12, 1.06, MATS.stone, 0, 0.06, 0));
    group.add(this._box(1.2, 0.62, 1.0, MATS.plaster, 0, 0.43, 0));

    const corners = [
      [-0.58, -0.48],
      [0.58, -0.48],
      [-0.58, 0.48],
      [0.58, 0.48],
    ];
    for (const [cx, cz] of corners) {
      group.add(this._box(0.08, 0.64, 0.08, MATS.darkWood, cx, 0.43, cz));
    }
    group.add(this._box(1.24, 0.07, 1.04, MATS.darkWood, 0, 0.73, 0));

    group.add(this._createPitchedRoof(1.24, 1.04, 0.48, MATS.roofTile, 0.75));

    group.add(this._box(0.36, 0.08, 0.22, MATS.stone, -0.22, 0.04, 0.56));
    group.add(this._box(0.24, 0.42, 0.05, MATS.darkWood, -0.22, 0.31, 0.51));

    group.add(this._box(0.26, 0.24, 0.05, MATS.darkWood, 0.26, 0.44, 0.51));
    group.add(this._box(0.2, 0.18, 0.06, MATS.windowWarm, 0.26, 0.44, 0.515));
    group.add(this._box(0.05, 0.24, 0.26, MATS.windowWarm, 0.61, 0.44, 0));

    group.add(this._box(0.18, 0.45, 0.18, MATS.brick, -0.35, 1.08, -0.22));
    group.add(this._box(0.24, 0.05, 0.24, MATS.stone, -0.35, 1.32, -0.22));

    const bush = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.18, 0),
      MATS.bush,
    );
    bush.position.set(0.68, 0.16, 0.42);
    bush.castShadow = true;
    group.add(bush);

    return { mesh: group, height: 1.4, animate: null };
  }

  static _createStoneHouse() {
    const group = new THREE.Group();

    group.add(this._box(1.38, 0.58, 1.18, MATS.stone, 0, 0.29, 0));
    group.add(this._box(1.34, 0.58, 1.14, MATS.brick, 0, 0.87, 0));
    group.add(this._box(1.4, 0.08, 1.2, MATS.darkWood, 0, 0.58, 0));

    group.add(this._createPitchedRoof(1.38, 1.18, 0.52, MATS.roofSlate, 1.16));

    group.add(this._box(0.4, 0.08, 0.24, MATS.warmStone, -0.26, 0.04, 0.65));
    group.add(this._box(0.26, 0.44, 0.05, MATS.darkWood, -0.26, 0.26, 0.6));

    group.add(this._box(0.24, 0.22, 0.06, MATS.windowWarm, 0.28, 0.34, 0.6));
    group.add(this._box(0.24, 0.22, 0.06, MATS.windowWarm, -0.26, 0.88, 0.58));
    group.add(this._box(0.24, 0.22, 0.06, MATS.windowWarm, 0.28, 0.88, 0.58));

    group.add(this._box(0.22, 0.52, 0.22, MATS.stone, -0.4, 1.48, -0.25));

    return { mesh: group, height: 1.85, animate: null };
  }

  static _createFarm() {
    const group = new THREE.Group();
    group.add(this._box(1.88, 0.06, 1.88, MATS.soil, 0, 0.03, 0, false));

    group.add(this._box(0.65, 0.55, 0.65, MATS.wood, -0.52, 0.33, -0.52));
    const barnRoof = new THREE.Mesh(
      new THREE.ConeGeometry(0.55, 0.38, 4),
      MATS.roofRed,
    );
    barnRoof.position.set(-0.52, 0.79, -0.52);
    barnRoof.rotation.y = Math.PI / 4;
    barnRoof.castShadow = true;
    group.add(barnRoof);

    const rows = [
      { x: 0.35, z: -0.45, w: 0.85, d: 0.32 },
      { x: 0.35, z: 0.05, w: 0.85, d: 0.32 },
      { x: 0.05, z: 0.55, w: 1.45, d: 0.34 },
    ];
    for (const r of rows) {
      group.add(this._box(r.w, 0.24, r.d, MATS.wheat, r.x, 0.18, r.z));
    }

    return { mesh: group, height: 1.0, animate: null };
  }

  static _createUpgradedFarm() {
    const group = new THREE.Group();
    group.add(this._box(1.92, 0.06, 1.92, MATS.soil, 0, 0.03, 0, false));
    group.add(this._box(0.85, 0.68, 0.72, MATS.brick, -0.45, 0.4, -0.48));
    group.add(
      this._createPitchedRoof(
        0.88,
        0.75,
        0.36,
        MATS.roofSlate,
        0.74,
        -0.45,
        -0.48,
      ),
    );
    const silo = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 1.05, 10),
      MATS.warmStone,
    );
    silo.position.set(0.22, 0.58, -0.52);
    silo.castShadow = true;
    const siloCap = new THREE.Mesh(
      new THREE.ConeGeometry(0.26, 0.25, 10),
      MATS.roofRed,
    );
    siloCap.position.set(0.22, 1.22, -0.52);
    group.add(silo, siloCap);
    const rows = [
      { x: 0.62, z: -0.35, w: 0.42, d: 0.65 },
      { x: -0.1, z: 0.32, w: 1.55, d: 0.36 },
      { x: -0.1, z: 0.74, w: 1.55, d: 0.36 },
    ];
    for (const r of rows) {
      group.add(this._box(r.w, 0.32, r.d, MATS.wheat, r.x, 0.22, r.z));
    }
    return { mesh: group, height: 1.4, animate: null };
  }
  static _createMill() {
    const group = new THREE.Group();
    group.add(this._box(1.2, 0.25, 1.2, MATS.stone, 0, 0.125, 0));
    const tower = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.58, 1.15, 8),
      MATS.plaster,
    );
    tower.position.set(0, 0.82, 0);
    tower.castShadow = true;
    tower.receiveShadow = true;
    group.add(tower);
    const cap = new THREE.Mesh(
      new THREE.ConeGeometry(0.52, 0.5, 8),
      MATS.roofRed,
    );
    cap.position.set(0, 1.64, 0);
    cap.castShadow = true;
    group.add(cap);
    const rotor = new THREE.Group();
    rotor.position.set(0, 1.25, 0.52);
    const hub = this._box(0.16, 0.16, 0.22, MATS.darkWood, 0, 0, 0);
    rotor.add(hub);
    for (let i = 0; i < 4; i++) {
      const blade = new THREE.Group();
      blade.rotation.z = (i * Math.PI) / 2;
      const beam = this._box(0.06, 0.82, 0.06, MATS.darkWood, 0, 0.42, 0.04);
      const sail = new THREE.Mesh(
        new THREE.PlaneGeometry(0.24, 0.56),
        MATS.sail,
      );
      sail.position.set(0.12, 0.52, 0.05);
      blade.add(beam, sail);
      rotor.add(blade);
    }
    group.add(rotor);
    return {
      mesh: group,
      height: 1.9,
      animate: (dt, isWorking) => {
        if (isWorking) {
          rotor.rotation.z -= dt * 1.8;
        }
      },
    };
  }
  static _createMechanicalMill() {
    const group = new THREE.Group();
    const ironMat = new THREE.MeshStandardMaterial({
      color: 0x576574,
      roughness: 0.4,
      metalness: 0.6,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xe67e22,
      roughness: 0.35,
      metalness: 0.7,
    });
    group.add(this._box(1.55, 0.16, 1.45, MATS.stone, 0, 0.08, 0));
    group.add(this._box(1.25, 1.05, 1.15, MATS.brick, -0.1, 0.68, 0));
    group.add(
      this._createPitchedRoof(1.28, 1.18, 0.48, MATS.roofSlate, 1.2, -0.1, 0),
    );
    const boiler = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.7, 10),
      brassMat,
    );
    boiler.rotation.x = Math.PI / 2;
    boiler.position.set(0.62, 0.42, 0.1);
    boiler.castShadow = true;
    group.add(boiler);
    group.add(this._box(0.2, 1.45, 0.2, ironMat, 0.62, 0.88, -0.25));
    const wheel = new THREE.Group();
    wheel.position.set(-0.1, 0.75, 0.62);
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.05, 8, 16),
      ironMat,
    );
    wheel.add(rim);
    for (let i = 0; i < 4; i++) {
      const spoke = this._box(0.06, 0.82, 0.05, brassMat, 0, 0, 0);
      spoke.rotation.z = (i * Math.PI) / 4;
      wheel.add(spoke);
    }
    group.add(wheel);
    return {
      mesh: group,
      height: 1.75,
      animate: (dt, isWorking) => {
        if (isWorking) {
          wheel.rotation.z -= dt * 3.2;
        }
      },
    };
  }
  static _createBakery() {
    const group = new THREE.Group();
    group.add(this._box(1.5, 0.12, 1.25, MATS.stone, -0.05, 0.06, 0));
    group.add(this._box(1.15, 0.68, 1.05, MATS.warmStone, -0.18, 0.46, -0.05));
    group.add(
      this._createPitchedRoof(
        1.18,
        1.08,
        0.46,
        MATS.roofSlate,
        0.78,
        -0.18,
        -0.05,
      ),
    );
    const ovenBase = this._box(0.54, 0.52, 0.65, MATS.brick, 0.58, 0.38, -0.15);
    const ovenDome = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.32, 0.54, 10),
      MATS.brick,
    );
    ovenDome.rotation.z = Math.PI / 2;
    ovenDome.position.set(0.58, 0.64, -0.15);
    ovenDome.castShadow = true;
    group.add(ovenBase, ovenDome);
    group.add(this._box(0.26, 1.38, 0.26, MATS.brick, 0.62, 0.72, -0.25));
    group.add(this._box(0.34, 0.06, 0.34, MATS.stone, 0.62, 1.42, -0.25));
    group.add(this._box(0.85, 0.28, 0.32, MATS.wood, -0.2, 0.26, 0.6));
    const awning = this._box(0.95, 0.05, 0.44, MATS.roofRed, -0.2, 0.62, 0.62);
    awning.rotation.x = 0.22;
    group.add(awning);
    const loafPositions = [-0.42, -0.2, 0.02];
    for (const lx of loafPositions) {
      const loaf = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.06, 0.08, 4, 6),
        MATS.breadLoaf,
      );
      loaf.rotation.z = Math.PI / 2;
      loaf.position.set(lx, 0.44, 0.6);
      group.add(loaf);
    }
    group.add(this._box(0.32, 0.26, 0.42, MATS.darkWood, 0.62, 0.25, 0.42));
    const puffs = [];
    for (let i = 0; i < 3; i++) {
      const puff = new THREE.Mesh(
        new THREE.SphereGeometry(0.11 + i * 0.03, 7, 6),
        MATS.smoke,
      );
      puff.position.set(0.62, 1.5 + i * 0.25, -0.25);
      group.add(puff);
      puffs.push({ mesh: puff, phase: i / 3 });
    }
    return {
      mesh: group,
      height: 1.55,
      animate: (dt, isWorking) => {
        for (const p of puffs) {
          p.mesh.visible = isWorking;
          if (!isWorking) continue;
          p.phase = (p.phase + dt * 0.55) % 1;
          p.mesh.position.y = 1.48 + p.phase * 0.75;
          p.mesh.position.x = 0.62 + Math.sin(p.phase * Math.PI * 2) * 0.08;
          const scale = 0.6 + p.phase * 0.9;
          p.mesh.scale.setScalar(scale);
        }
      },
    };
  }
  static _createUpgradedBakery() {
    const group = new THREE.Group();
    group.add(this._box(1.75, 0.14, 1.45, MATS.stone, 0, 0.07, 0));
    group.add(this._box(1.25, 0.92, 1.15, MATS.brick, -0.2, 0.6, -0.05));
    group.add(
      this._createPitchedRoof(
        1.28,
        1.18,
        0.48,
        MATS.roofTile,
        1.06,
        -0.2,
        -0.05,
      ),
    );
    for (const oz of [-0.32, 0.22]) {
      const dome = new THREE.Mesh(
        new THREE.CylinderGeometry(0.25, 0.28, 0.5, 10),
        MATS.warmStone,
      );
      dome.rotation.z = Math.PI / 2;
      dome.position.set(0.58, 0.48, oz);
      dome.castShadow = true;
      group.add(dome);
    }
    group.add(this._box(0.32, 1.58, 0.32, MATS.brick, 0.62, 0.85, -0.28));
    group.add(this._box(0.4, 0.06, 0.4, MATS.stone, 0.62, 1.65, -0.28));
    group.add(this._box(1.05, 0.3, 0.34, MATS.wood, -0.2, 0.29, 0.65));
    const awning = this._box(1.15, 0.06, 0.48, MATS.goldTent, -0.2, 0.68, 0.67);
    awning.rotation.x = 0.22;
    group.add(awning);
    for (const lx of [-0.52, -0.3, -0.08, 0.14]) {
      const loaf = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.06, 0.08, 4, 6),
        MATS.breadLoaf,
      );
      loaf.rotation.z = Math.PI / 2;
      loaf.position.set(lx, 0.48, 0.65);
      group.add(loaf);
    }
    const puffs = [];
    for (let i = 0; i < 3; i++) {
      const puff = new THREE.Mesh(
        new THREE.SphereGeometry(0.13 + i * 0.03, 7, 6),
        MATS.smoke,
      );
      puff.position.set(0.62, 1.72 + i * 0.25, -0.28);
      group.add(puff);
      puffs.push({ mesh: puff, phase: i / 3 });
    }
    return {
      mesh: group,
      height: 1.75,
      animate: (dt, isWorking) => {
        for (const p of puffs) {
          p.mesh.visible = isWorking;
          if (!isWorking) continue;
          p.phase = (p.phase + dt * 0.65) % 1;
          p.mesh.position.y = 1.7 + p.phase * 0.8;
          p.mesh.position.x = 0.62 + Math.sin(p.phase * Math.PI * 2) * 0.09;
          p.mesh.scale.setScalar(0.65 + p.phase * 0.95);
        }
      },
    };
  }
  static _createUniversity() {
    const group = new THREE.Group();
    group.add(this._box(1.85, 0.16, 1.65, MATS.stone, 0, 0.08, 0));
    group.add(this._box(1.65, 0.78, 1.15, MATS.plaster, 0, 0.55, -0.1));
    group.add(
      this._createPitchedRoof(1.68, 1.18, 0.45, MATS.roofSlate, 0.94, 0, -0.1),
    );
    for (const cx of [-0.55, -0.2, 0.2, 0.55]) {
      const col = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.065, 0.72, 8),
        MATS.warmStone,
      );
      col.position.set(cx, 0.52, 0.54);
      col.castShadow = true;
      group.add(col);
    }
    group.add(this._box(1.35, 0.12, 0.24, MATS.warmStone, 0, 0.92, 0.54));
    group.add(this._box(0.46, 0.45, 0.46, MATS.warmStone, 0, 1.45, 0.1));
    group.add(this._box(0.28, 0.28, 0.04, MATS.windowWarm, 0, 1.46, 0.34));
    const spireMat = new THREE.MeshStandardMaterial({
      color: 0x1abc9c,
      roughness: 0.4,
    });
    const spire = new THREE.Mesh(
      new THREE.ConeGeometry(0.36, 0.48, 4),
      spireMat,
    );
    spire.position.set(0, 1.91, 0.1);
    spire.rotation.y = Math.PI / 4;
    spire.castShadow = true;
    group.add(spire);
    return { mesh: group, height: 2.15, animate: null };
  }
  static _createClayPit() {
    const group = new THREE.Group();
    const clayMat = new THREE.MeshStandardMaterial({
      color: 0xb5651d,
      roughness: 0.9,
    });
    group.add(this._box(1.82, 0.08, 1.82, clayMat, 0, 0.04, 0, false));
    group.add(this._box(0.75, 0.52, 0.65, MATS.wood, -0.42, 0.3, -0.42));
    group.add(this._box(0.85, 0.06, 0.75, MATS.roofRed, -0.42, 0.58, -0.42));
    group.add(this._box(0.55, 0.32, 0.55, clayMat, 0.38, 0.2, 0.32));
    group.add(this._box(0.42, 0.24, 0.42, clayMat, 0.42, 0.16, -0.35));
    return { mesh: group, height: 0.75, animate: null };
  }
  static _createBrickworks() {
    const group = new THREE.Group();
    group.add(this._box(1.6, 0.12, 1.4, MATS.stone, 0, 0.06, 0));
    group.add(this._box(1.25, 0.68, 0.95, MATS.brick, -0.1, 0.46, -0.1));
    group.add(
      this._createPitchedRoof(
        1.28,
        0.98,
        0.4,
        MATS.roofSlate,
        0.78,
        -0.1,
        -0.1,
      ),
    );
    const stack = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.2, 1.45, 10),
      MATS.brick,
    );
    stack.position.set(0.55, 0.82, -0.25);
    stack.castShadow = true;
    group.add(stack);
    group.add(this._box(0.38, 0.28, 0.28, MATS.brick, -0.35, 0.26, 0.55));
    group.add(this._box(0.38, 0.24, 0.28, MATS.brick, 0.12, 0.24, 0.55));
    return { mesh: group, height: 1.6, animate: null };
  }
  static _createIronMine() {
    const group = new THREE.Group();
    const oreMat = new THREE.MeshStandardMaterial({
      color: 0x4b5563,
      roughness: 0.75,
      metalness: 0.3,
    });
    const rock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.75, 0),
      oreMat,
    );
    rock.position.set(-0.15, 0.55, -0.2);
    rock.castShadow = true;
    group.add(rock);
    group.add(this._box(0.58, 0.56, 0.52, MATS.darkWood, 0.25, 0.28, 0.25));
    group.add(this._box(0.42, 0.38, 0.08, MATS.roofSlate, 0.25, 0.22, 0.52));
    group.add(this._box(0.34, 0.24, 0.42, oreMat, -0.45, 0.16, 0.48));
    return { mesh: group, height: 1.35, animate: null };
  }
  static _createSmithy() {
    const group = new THREE.Group();
    const ironMat = new THREE.MeshStandardMaterial({
      color: 0x718093,
      roughness: 0.35,
      metalness: 0.7,
    });
    group.add(this._box(1.55, 0.12, 1.35, MATS.stone, 0, 0.06, 0));
    group.add(this._box(1.15, 0.68, 0.95, MATS.warmStone, -0.15, 0.46, -0.1));
    group.add(
      this._createPitchedRoof(
        1.18,
        0.98,
        0.44,
        MATS.roofSlate,
        0.78,
        -0.15,
        -0.1,
      ),
    );
    group.add(this._box(0.46, 1.35, 0.46, MATS.stone, 0.52, 0.72, -0.2));
    group.add(this._box(0.24, 0.26, 0.18, ironMat, 0.45, 0.25, 0.42));
    group.add(this._box(0.45, 0.2, 0.28, ironMat, -0.25, 0.22, 0.52));
    return { mesh: group, height: 1.45, animate: null };
  }
  static _createFallback() {
    const mesh = this._box(1.4, 0.9, 1.4, MATS.stone);
    return { mesh, height: 0.9, animate: null };
  }
}

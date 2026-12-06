import * as THREE from "three";

export class BuildingMeshFactory {
  static create(type) {
    const group = new THREE.Group();
    let topHeight = 0.9;

    switch (type) {
      case "warehouse":
        topHeight = this.#buildWarehouse(group);
        break;
      case "market":
        topHeight = this.#buildMarket(group);
        break;
      case "peasant_house":
        topHeight = this.#buildHouse(group);
        break;
      case "lumberjack":
        topHeight = this.#buildLumberjack(group);
        break;
      case "saw_pit":
        topHeight = this.#buildSawPit(group);
        break;
      case "quarry":
      case "iron_mine":
      case "clay_pit":
        topHeight = this.#buildQuarryOrMine(group, type);
        break;
      case "grain_farm":
        topHeight = this.#buildGrainFarm(group);
        break;
      case "water_mill":
        topHeight = this.#buildMill(group);
        break;
      case "bakery":
      case "brick_kiln":
      case "bloomery":
      case "blacksmith":
        topHeight = this.#buildFurnaceBuilding(group, type);
        break;
      case "charcoal_burners":
        topHeight = this.#buildCharcoal(group);
        break;
      case "sheep_farm":
        topHeight = this.#buildSheepFarm(group);
        break;
      case "parchment_maker":
        topHeight = this.#buildWorkshop(group, 0xfde68a);
        break;
      case "monastery_scriptorium":
        topHeight = this.#buildMonastery(group);
        break;
      default:
        topHeight = this.#buildWorkshop(group, 0x94a3b8);
        break;
    }

    group.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    return { group, topHeight };
  }

  static #box(w, h, d, color, x = 0, y = 0, z = 0) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness: 0.8 }),
    );
    mesh.position.set(x, y, z);
    return mesh;
  }

  static #pitchedRoof(w, h, d, color, x = 0, y = 0, z = 0) {
    // Трехгранная призма для двускатной крыши
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2, 0);
    shape.lineTo(w / 2, 0);
    shape.lineTo(0, h);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: d,
      bevelEnabled: false,
    });
    geo.translate(0, 0, -d / 2);

    const mesh = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({ color, roughness: 0.75 }),
    );
    mesh.position.set(x, y, z);
    return mesh;
  }

  static #buildWarehouse(g) {
    // Большой амбар
    g.add(this.#box(0.84, 0.55, 0.76, 0xd97706, 0, 0.275, 0));
    g.add(this.#pitchedRoof(0.92, 0.42, 0.82, 0x991b1b, 0, 0.55, 0));
    // Ворота склада
    g.add(this.#box(0.32, 0.38, 0.04, 0x451a03, 0, 0.19, 0.38));
    return 1.05;
  }

  static #buildMarket(g) {
    // Мощеная площадка + 3 разноцветных торговых шатра
    g.add(this.#box(0.88, 0.06, 0.88, 0xcbd5e1, 0, 0.03, 0));
    g.add(this.#box(0.32, 0.28, 0.28, 0xec4899, -0.2, 0.2, -0.18));
    g.add(this.#box(0.32, 0.28, 0.28, 0xf59e0b, 0.2, 0.2, -0.18));
    g.add(this.#box(0.36, 0.26, 0.28, 0x3b82f6, 0, 0.19, 0.22));
    return 0.65;
  }

  static #buildHouse(g) {
    // Беленые стены + коричневая крыша + труба
    g.add(this.#box(0.66, 0.45, 0.62, 0xf1f5f9, 0, 0.225, 0));
    g.add(this.#pitchedRoof(0.74, 0.35, 0.68, 0x78350f, 0, 0.45, 0));
    g.add(this.#box(0.12, 0.35, 0.12, 0x64748b, 0.2, 0.62, -0.15));
    return 0.9;
  }

  static #buildLumberjack(g) {
    // Сруб + поленница брёвен рядом
    g.add(this.#box(0.54, 0.42, 0.5, 0x78350f, -0.12, 0.21, 0));
    g.add(this.#pitchedRoof(0.62, 0.3, 0.56, 0x166534, -0.12, 0.42, 0));
    g.add(this.#box(0.22, 0.18, 0.44, 0xb45309, 0.28, 0.09, 0));
    return 0.8;
  }

  static #buildSawPit(g) {
    // Навес на столбах + бревно на козлах
    g.add(this.#box(0.76, 0.06, 0.66, 0x92400e, 0, 0.48, 0));
    g.add(this.#box(0.08, 0.48, 0.08, 0x451a03, -0.3, 0.24, -0.25));
    g.add(this.#box(0.08, 0.48, 0.08, 0x451a03, 0.3, 0.24, -0.25));
    g.add(this.#box(0.08, 0.48, 0.08, 0x451a03, -0.3, 0.24, 0.25));
    g.add(this.#box(0.08, 0.48, 0.08, 0x451a03, 0.3, 0.24, 0.25));
    g.add(this.#box(0.55, 0.16, 0.16, 0xfbbf24, 0, 0.18, 0));
    return 0.65;
  }

  static #buildQuarryOrMine(g, type) {
    const rockColor =
      type === "iron_mine"
        ? 0x334155
        : type === "clay_pit"
          ? 0xb45309
          : 0x64748b;
    // Скала + деревянная крепежная арка входа
    g.add(this.#box(0.82, 0.55, 0.65, rockColor, 0, 0.275, -0.08));
    g.add(this.#box(0.52, 0.35, 0.45, rockColor, -0.12, 0.65, -0.12));
    g.add(this.#box(0.36, 0.36, 0.22, 0x1e293b, 0.05, 0.18, 0.26));
    return 0.9;
  }

  static #buildGrainFarm(g) {
    // Грядки золотой пшеницы
    g.add(this.#box(0.88, 0.05, 0.88, 0x713f12, 0, 0.025, 0));
    for (let i = -0.3; i <= 0.31; i += 0.2) {
      g.add(this.#box(0.76, 0.14, 0.11, 0xfacc15, 0, 0.11, i));
    }
    return 0.35;
  }

  static #buildMill(g) {
    // Каменная башня мельницы
    const tower = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.36, 0.85, 10),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.8 }),
    );
    tower.position.y = 0.425;
    g.add(tower);

    // Конусная крыша
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(0.34, 0.35, 10),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.7 }),
    );
    roof.position.y = 1.02;
    g.add(roof);

    // Вращающийся ротор с 4 лопастями
    const rotor = new THREE.Group();
    rotor.position.set(0, 0.72, 0.34);

    const blade1 = this.#box(0.1, 0.88, 0.03, 0xfef3c7, 0, 0, 0);
    const blade2 = this.#box(0.88, 0.1, 0.03, 0xfef3c7, 0, 0, 0);
    rotor.add(blade1, blade2);

    g.add(rotor);
    g.userData.rotor = rotor; // Ссылка для анимации вращения
    return 1.25;
  }

  static #buildFurnaceBuilding(g, type) {
    const wallColor =
      type === "bakery"
        ? 0xfed7aa
        : type === "brick_kiln"
          ? 0xdc2626
          : 0x475569;
    g.add(this.#box(0.74, 0.46, 0.68, wallColor, 0, 0.23, 0));
    g.add(this.#pitchedRoof(0.8, 0.3, 0.74, 0x334155, 0, 0.46, 0));
    // Высокая печная труба
    g.add(this.#box(0.18, 0.65, 0.18, 0x991b1b, 0.22, 0.65, -0.18));
    return 1.05;
  }

  static #buildCharcoal(g) {
    // Купол углежога (конусная куча дров под дерном)
    const dome = new THREE.Mesh(
      new THREE.ConeGeometry(0.4, 0.55, 12),
      new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.95 }),
    );
    dome.position.y = 0.275;
    g.add(dome);
    return 0.65;
  }

  static #buildSheepFarm(g) {
    // Загон + сарай + белые овечки
    g.add(this.#box(0.86, 0.04, 0.86, 0x65a30d, 0, 0.02, 0));
    g.add(this.#box(0.42, 0.32, 0.36, 0x92400e, -0.18, 0.18, -0.2));
    g.add(this.#pitchedRoof(0.48, 0.22, 0.42, 0xb45309, -0.18, 0.34, -0.2));
    // Пара овечек
    g.add(this.#box(0.16, 0.12, 0.1, 0xffffff, 0.18, 0.1, 0.12));
    g.add(this.#box(0.16, 0.12, 0.1, 0xffffff, 0.05, 0.1, 0.25));
    return 0.65;
  }

  static #buildMonastery(g) {
    // Каменный скрипторий с башней и фиолетовой крышей
    g.add(this.#box(0.78, 0.52, 0.62, 0xe2e8f0, 0.05, 0.26, 0));
    g.add(this.#pitchedRoof(0.84, 0.34, 0.68, 0x6b21a8, 0.05, 0.52, 0));
    // Башня скриптория
    g.add(this.#box(0.28, 0.92, 0.28, 0xcbd5e1, -0.26, 0.46, 0.16));
    const spire = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 0.32, 4),
      new THREE.MeshStandardMaterial({ color: 0x581c87 }),
    );
    spire.rotation.y = Math.PI / 4;
    spire.position.set(-0.26, 1.08, 0.16);
    g.add(spire);
    return 1.3;
  }

  static #buildWorkshop(g, roofColor) {
    g.add(this.#box(0.7, 0.44, 0.64, 0xe2e8f0, 0, 0.22, 0));
    g.add(this.#pitchedRoof(0.76, 0.32, 0.7, roofColor, 0, 0.44, 0));
    return 0.85;
  }
}

import * as THREE from "three";

export class BuildingMeshFactory {
  static create(type, seed = 0) {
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
        topHeight = this.#buildHouse(group, seed);
        break;
      case "lumberjack":
        topHeight = this.#buildLumberjack(group);
        break;
      case "saw_pit":
        topHeight = this.#buildSawPit(group);
        break;
      case "quarry":
        topHeight = this.#buildQuarry(group);
        break;
      case "grain_farm":
        topHeight = this.#buildGrainFarm(group);
        break;
      case "water_mill":
        topHeight = this.#buildMill(group);
        break;
      case "bakery":
        topHeight = this.#buildBakery(group);
        break;
      case "clay_pit":
        topHeight = this.#buildClayPit(group);
        break;
      case "brick_kiln":
        topHeight = this.#buildBrickKiln(group);
        break;
      case "charcoal_burners":
        topHeight = this.#buildCharcoal(group);
        break;
      case "iron_mine":
        topHeight = this.#buildIronMine(group);
        break;
      case "bloomery":
        topHeight = this.#buildBloomery(group);
        break;
      case "blacksmith":
        topHeight = this.#buildBlacksmith(group);
        break;
      case "sheep_farm":
        topHeight = this.#buildSheepFarm(group);
        break;
      case "parchment_maker":
        topHeight = this.#buildParchmentMaker(group);
        break;
      case "monastery_scriptorium":
        topHeight = this.#buildMonastery(group);
        break;
      default:
        topHeight = this.#buildHouse(group, seed);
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

  static #box(w, h, d, color, x = 0, y = 0, z = 0, emissive = 0x000000) {
    const mat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.8,
      emissive,
      emissiveIntensity: emissive ? 0.55 : 0,
    });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    return mesh;
  }

  static #cyl(rt, rb, h, seg, color, x = 0, y = 0, z = 0) {
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(rt, rb, h, seg),
      new THREE.MeshStandardMaterial({ color, roughness: 0.8 }),
    );
    mesh.position.set(x, y, z);
    return mesh;
  }

  static #cone(r, h, seg, color, x = 0, y = 0, z = 0) {
    const mesh = new THREE.Mesh(
      new THREE.ConeGeometry(r, h, seg),
      new THREE.MeshStandardMaterial({ color, roughness: 0.78 }),
    );
    mesh.position.set(x, y, z);
    return mesh;
  }

  static #pitchedRoof(w, h, d, color, x = 0, y = 0, z = 0) {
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
      new THREE.MeshStandardMaterial({ color, roughness: 0.78 }),
    );
    mesh.position.set(x, y, z);
    return mesh;
  }

  // 1. АМБАР И СКЛАД
  static #buildWarehouse(g) {
    // Каменный цоколь
    g.add(this.#box(0.86, 0.1, 0.78, 0x64748b, 0, 0.05, 0));

    // Основной сруб амбара (теплое дерево)
    g.add(this.#box(0.8, 0.46, 0.72, 0xd97706, 0, 0.33, 0));

    // 4 угловые стойки (не перекрывают боковые стены)
    for (const dx of [-0.39, 0.39]) {
      for (const dz of [-0.35, 0.35]) {
        g.add(this.#box(0.05, 0.46, 0.05, 0x451a03, dx, 0.33, dz));
      }
    }

    // Промежуточные балки только спереди и сзади (по бокам от ворот)
    for (const dx of [-0.2, 0.2]) {
      g.add(this.#box(0.04, 0.46, 0.74, 0x451a03, dx, 0.33, 0));
    }

    // Боковые стойки по центру боковых стен (выступают на 0.015 по X, не перекрывая стену)
    for (const dx of [-0.405, 0.405]) {
      g.add(this.#box(0.02, 0.46, 0.05, 0x451a03, dx, 0.33, 0));
    }

    // Горизонтальная обвязка под крышей
    g.add(this.#box(0.84, 0.04, 0.76, 0x451a03, 0, 0.54, 0));

    // Двускатная крыша + коньковый брус
    g.add(this.#pitchedRoof(0.92, 0.42, 0.82, 0x991b1b, 0, 0.56, 0));
    g.add(this.#box(0.04, 0.04, 0.84, 0x451a03, 0, 0.98, 0));

    // Выносная балка лебёдки на фронтоне (вместо пересекающего крышу окна)
    g.add(this.#box(0.05, 0.05, 0.18, 0x451a03, 0, 0.82, 0.44));

    // Двустворчатые ворота (строго перед стеной z = 0.36) + щель створок
    g.add(this.#box(0.32, 0.36, 0.02, 0x78350f, 0, 0.23, 0.37));
    g.add(this.#box(0.02, 0.36, 0.025, 0x451a03, 0, 0.23, 0.375));

    // Козырёк над воротами (выше ворот, без пересечений)
    g.add(this.#box(0.38, 0.035, 0.14, 0x451a03, 0, 0.43, 0.43));

    // Бочки и ящики у входа (разнесены, чтобы не задевать ворота)
    g.add(this.#cyl(0.065, 0.065, 0.16, 8, 0x78350f, -0.32, 0.13, 0.43));
    g.add(this.#cyl(0.065, 0.065, 0.16, 8, 0x92400e, -0.21, 0.13, 0.44));
    g.add(this.#box(0.15, 0.14, 0.15, 0xf59e0b, 0.3, 0.12, 0.43));

    return 1.08;
  }

  // 2. РЫНОЧНАЯ ПЛОЩАДЬ
  static #buildMarket(g) {
    // Брусчатка площади + каменный колодец в центре
    g.add(this.#box(0.92, 0.05, 0.92, 0x94a3b8, 0, 0.025, 0));
    g.add(this.#cyl(0.11, 0.12, 0.14, 10, 0x475569, 0, 0.12, 0.05));
    g.add(this.#pitchedRoof(0.26, 0.12, 0.24, 0x78350f, 0, 0.32, 0.05));

    // Три торговых шатра со стойками и товарами на прилавках
    const stalls = [
      { x: -0.24, z: -0.24, roof: 0xec4899, goods: 0xfacc15 },
      { x: 0.24, z: -0.24, roof: 0x2563eb, goods: 0xdc2626 },
      { x: -0.24, z: 0.24, roof: 0xd97706, goods: 0x4ade80 },
    ];
    for (const s of stalls) {
      g.add(this.#box(0.32, 0.12, 0.24, 0x78350f, s.x, 0.11, s.z));
      g.add(this.#box(0.26, 0.05, 0.18, s.goods, s.x, 0.19, s.z));
      g.add(this.#pitchedRoof(0.36, 0.16, 0.3, s.roof, s.x, 0.34, s.z));
      for (const ox of [-0.14, 0.14]) {
        for (const oz of [-0.1, 0.1]) {
          g.add(
            this.#box(0.025, 0.28, 0.025, 0x451a03, s.x + ox, 0.2, s.z + oz),
          );
        }
      }
    }
    // Тележка с товаром
    g.add(this.#box(0.24, 0.1, 0.16, 0x92400e, 0.24, 0.12, 0.24));
    g.add(
      this.#cyl(0.07, 0.07, 0.03, 10, 0x451a03, 0.24, 0.08, 0.33).rotateX(
        Math.PI / 2,
      ),
    );
    return 0.65;
  }

  // 3. КРЕСТЬЯНСКИЙ ДВОР (3 варианта усадьбы)
  static #buildHouse(g, seed = 0) {
    const variant = seed % 3;
    const houseGroup = new THREE.Group();
    const roofColors = [0xa16207, 0x9a3412, 0x78350f];
    const roofColor = roofColors[variant];

    houseGroup.add(this.#box(0.56, 0.1, 0.48, 0x64748b, -0.06, 0.05, -0.08));
    houseGroup.add(this.#box(0.52, 0.36, 0.44, 0xf8fafc, -0.06, 0.28, -0.08));

    const beamColor = 0x451a03;
    houseGroup.add(this.#box(0.54, 0.035, 0.46, beamColor, -0.06, 0.28, -0.08));
    houseGroup.add(this.#box(0.54, 0.035, 0.46, beamColor, -0.06, 0.44, -0.08));
    for (const dx of [-0.31, -0.06, 0.19]) {
      for (const dz of [-0.29, 0.13]) {
        houseGroup.add(this.#box(0.035, 0.36, 0.035, beamColor, dx, 0.28, dz));
      }
    }

    houseGroup.add(
      this.#pitchedRoof(0.62, 0.32, 0.54, roofColor, -0.06, 0.46, -0.08),
    );
    houseGroup.add(this.#box(0.04, 0.04, 0.56, beamColor, -0.06, 0.78, -0.08));

    houseGroup.add(this.#box(0.11, 0.34, 0.11, 0x475569, 0.12, 0.65, -0.18));
    houseGroup.add(this.#box(0.14, 0.03, 0.14, 0x334155, 0.12, 0.82, -0.18));

    houseGroup.add(this.#box(0.12, 0.24, 0.03, 0x78350f, -0.14, 0.22, 0.14));
    houseGroup.add(this.#box(0.18, 0.05, 0.1, 0x94a3b8, -0.14, 0.05, 0.19));

    houseGroup.add(
      this.#box(0.1, 0.1, 0.03, 0xfef08a, 0.06, 0.32, 0.14, 0xf59e0b),
    );
    houseGroup.add(
      this.#box(0.03, 0.11, 0.1, 0xfef08a, -0.32, 0.32, -0.08, 0xf59e0b),
    );

    houseGroup.add(this.#box(0.2, 0.24, 0.32, 0x92400e, 0.28, 0.12, -0.1));
    houseGroup.add(this.#box(0.24, 0.03, 0.36, 0x57534e, 0.28, 0.25, -0.1));

    houseGroup.add(this.#box(0.32, 0.04, 0.2, 0x713f12, 0.16, 0.02, 0.28));
    houseGroup.add(this.#box(0.26, 0.05, 0.05, 0x4d7c0f, 0.16, 0.05, 0.24));
    houseGroup.add(this.#box(0.26, 0.05, 0.05, 0x4d7c0f, 0.16, 0.05, 0.33));
    houseGroup.add(this.#box(0.76, 0.09, 0.025, 0x92400e, 0, 0.045, 0.41));
    houseGroup.add(this.#box(0.025, 0.09, 0.34, 0x92400e, 0.38, 0.045, 0.24));

    const rotations = [0, Math.PI / 2, -Math.PI / 2];
    houseGroup.rotation.y = rotations[variant];
    g.add(houseGroup);
    return 0.92;
  }

  // 4. ХИЖИНА ДРОВОСЕКА
  static #buildLumberjack(g) {
    // Бревенчатая изба с зеленой крышей
    g.add(this.#box(0.5, 0.38, 0.46, 0x78350f, -0.14, 0.19, -0.1));
    g.add(this.#pitchedRoof(0.58, 0.28, 0.52, 0x166534, -0.14, 0.38, -0.1));
    g.add(this.#box(0.1, 0.22, 0.03, 0x451a03, -0.14, 0.12, 0.13));
    // Колода с топором и щепой
    g.add(this.#cyl(0.09, 0.1, 0.14, 8, 0xb45309, -0.14, 0.07, 0.28));
    g.add(this.#box(0.02, 0.16, 0.08, 0x94a3b8, -0.14, 0.18, 0.28));
    // Штабель сложенных бревен справа
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3 - row; col++) {
        const log = this.#cyl(
          0.045,
          0.045,
          0.44,
          6,
          0x92400e,
          0.22 + col * 0.09 + row * 0.045,
          0.05 + row * 0.08,
          0.05,
        );
        log.rotation.x = Math.PI / 2;
        g.add(log);
      }
    }
    return 0.78;
  }

  // 5. ПИЛЬНАЯ ЯМА
  static #buildSawPit(g) {
    // Опилочный настил и яма
    g.add(this.#box(0.84, 0.04, 0.78, 0xd97706, 0, 0.02, 0));
    g.add(this.#box(0.46, 0.05, 0.26, 0x27272a, 0, 0.03, 0));
    // Высокие козлы и навес на 4 столбах
    for (const dx of [-0.32, 0.32]) {
      for (const dz of [-0.26, 0.26]) {
        g.add(this.#box(0.06, 0.52, 0.06, 0x451a03, dx, 0.26, dz));
      }
    }
    g.add(this.#pitchedRoof(0.78, 0.24, 0.68, 0x92400e, 0, 0.52, 0));
    // Распиливаемое бревно и стопка готовых досок рядом
    const log = this.#cyl(0.07, 0.07, 0.58, 8, 0xb45309, 0, 0.24, 0);
    log.rotation.z = Math.PI / 2;
    g.add(log);
    g.add(this.#box(0.42, 0.14, 0.18, 0xfef08a, 0, 0.1, 0.28));
    return 0.85;
  }

  // 6. КАМЕНОЛОМНЯ
  static #buildQuarry(g) {
    // Ступенчатый скальный уступ
    g.add(this.#box(0.86, 0.45, 0.62, 0x64748b, 0, 0.225, -0.12));
    g.add(this.#box(0.62, 0.36, 0.42, 0x475569, -0.08, 0.55, -0.18));
    g.add(this.#box(0.34, 0.25, 0.28, 0x94a3b8, 0.18, 0.48, -0.15));
    // Деревянный подъемный кран-стрела
    g.add(this.#box(0.07, 0.68, 0.07, 0x78350f, 0.26, 0.34, 0.18));
    const boom = this.#box(0.42, 0.05, 0.05, 0x92400e, 0.12, 0.62, 0.18);
    boom.rotation.z = 0.35;
    g.add(boom);
    // Тесаные каменные блоки на паллете
    g.add(this.#box(0.18, 0.16, 0.18, 0xcbd5e1, -0.22, 0.09, 0.28));
    g.add(this.#box(0.16, 0.14, 0.16, 0x94a3b8, -0.02, 0.08, 0.3));
    return 0.88;
  }
  // 7. ПАХОТНОЕ ПОЛЕ
  static #buildGrainFarm(g) {
    // Вспаханная земля с плетнем по краям и пугалом
    g.add(this.#box(0.9, 0.04, 0.9, 0x713f12, 0, 0.02, 0));
    for (let i = -0.32; i <= 0.33; i += 0.16) {
      g.add(this.#box(0.78, 0.14, 0.09, 0xfacc15, 0, 0.1, i));
    }
    // Плетень
    g.add(this.#box(0.88, 0.08, 0.025, 0x92400e, 0, 0.05, -0.42));
    g.add(this.#box(0.025, 0.08, 0.88, 0x92400e, -0.42, 0.05, 0));
    // Сноп и огородное пугало
    g.add(this.#box(0.04, 0.34, 0.04, 0x451a03, 0.3, 0.17, 0.3));
    g.add(this.#box(0.24, 0.04, 0.04, 0x3b82f6, 0.3, 0.24, 0.3));
    g.add(this.#box(0.09, 0.09, 0.09, 0xfde047, 0.3, 0.34, 0.3));
    return 0.45;
  }
  // 8. ВОДЯНАЯ / ВЕТРЯНАЯ МЕЛЬНИЦА
  static #buildMill(g) {
    // Каменный цоколь + оштукатуренная башня с фахверковым поясом
    g.add(this.#cyl(0.36, 0.4, 0.16, 12, 0x64748b, 0, 0.08, 0));
    g.add(this.#cyl(0.28, 0.35, 0.72, 12, 0xf1f5f9, 0, 0.52, 0));
    g.add(this.#cyl(0.31, 0.31, 0.05, 12, 0x451a03, 0, 0.55, 0));
    // Конусная черепичная крыша
    g.add(this.#cone(0.36, 0.36, 12, 0x0284c7, 0, 1.06, 0));
    // Мешки с мукой у входа
    g.add(this.#box(0.14, 0.12, 0.1, 0xfef3c7, -0.26, 0.08, 0.32));
    g.add(this.#box(0.14, 0.12, 0.1, 0xfde68a, -0.14, 0.08, 0.35));
    // Вращающийся ротор с 4 решетчатыми лопастями
    const rotor = new THREE.Group();
    rotor.position.set(0, 0.74, 0.35);
    rotor.add(this.#box(0.08, 0.92, 0.03, 0x78350f, 0, 0, 0));
    rotor.add(this.#box(0.92, 0.08, 0.03, 0x78350f, 0, 0, 0));
    rotor.add(this.#box(0.14, 0.34, 0.02, 0xfef3c7, 0.06, 0.26, 0.01));
    rotor.add(this.#box(0.14, 0.34, 0.02, 0xfef3c7, -0.06, -0.26, 0.01));
    rotor.add(this.#box(0.34, 0.14, 0.02, 0xfef3c7, 0.26, -0.06, 0.01));
    rotor.add(this.#box(0.34, 0.14, 0.02, 0xfef3c7, -0.26, 0.06, 0.01));
    g.add(rotor);
    g.userData.rotor = rotor;
    return 1.32;
  }
  // 9. ПЕКАРНЯ
  static #buildBakery(g) {
    // Дом пекаря с фахверком + купольная каменная печь сбоку
    g.add(this.#box(0.58, 0.42, 0.56, 0xfef3c7, -0.1, 0.21, -0.06));
    g.add(this.#box(0.6, 0.035, 0.58, 0x78350f, -0.1, 0.25, -0.06));
    g.add(this.#pitchedRoof(0.66, 0.3, 0.62, 0xc2410c, -0.1, 0.42, -0.06));
    // Кирпичная печь с пылающим устьем и высокой трубой
    g.add(this.#box(0.28, 0.32, 0.34, 0x991b1b, 0.28, 0.16, 0.02));
    g.add(this.#box(0.14, 0.12, 0.04, 0xf97316, 0.28, 0.14, 0.19, 0xf59e0b));
    g.add(this.#box(0.16, 0.64, 0.16, 0x7f1d1d, 0.28, 0.54, -0.06));
    // Поленница дров у печи
    g.add(this.#box(0.24, 0.14, 0.16, 0x78350f, -0.2, 0.07, 0.32));
    return 0.96;
  }
  // 10. ГЛИНЯНЫЙ КАРЬЕР
  static #buildClayPit(g) {
    g.add(this.#box(0.86, 0.08, 0.86, 0xb45309, 0, 0.04, 0));
    g.add(this.#box(0.54, 0.26, 0.42, 0x92400e, -0.14, 0.17, -0.18));
    // Навес для сушки глины и тачка
    g.add(this.#pitchedRoof(0.46, 0.18, 0.38, 0x78350f, 0.18, 0.32, 0.14));
    for (const dx of [0.02, 0.34]) {
      for (const dz of [0.0, 0.28]) {
        g.add(this.#box(0.04, 0.28, 0.04, 0x451a03, dx, 0.16, dz));
      }
    }
    g.add(this.#box(0.32, 0.1, 0.22, 0xd97706, 0.18, 0.1, 0.14));
    return 0.62;
  }
  // 11. КИРПИЧНАЯ ПЕЧЬ
  static #buildBrickKiln(g) {
    // Сводчатая обжиговая печь из красного кирпича + навес-сушилка
    g.add(this.#box(0.62, 0.42, 0.54, 0xb91c1c, -0.1, 0.21, -0.08));
    g.add(this.#pitchedRoof(0.68, 0.24, 0.6, 0x475569, -0.1, 0.42, -0.08));
    // Пылающая топка
    g.add(this.#box(0.2, 0.2, 0.04, 0xf97316, -0.1, 0.12, 0.19, 0xef4444));
    // Высокая дымовая труба
    g.add(this.#box(0.18, 0.78, 0.18, 0x7f1d1d, 0.26, 0.39, -0.18));
    // Штабели готового кирпича
    g.add(this.#box(0.22, 0.16, 0.18, 0xdc2626, 0.26, 0.08, 0.24));
    g.add(this.#box(0.18, 0.12, 0.16, 0xef4444, 0.02, 0.06, 0.32));
    return 0.9;
  }
  // 12. УГЛЕЖОГИ
  static #buildCharcoal(g) {
    // Площадка с золой + большая куча под дерном + поленницы
    g.add(this.#cyl(0.44, 0.46, 0.04, 14, 0x3f3f46, 0, 0.02, 0));
    g.add(this.#cone(0.34, 0.52, 12, 0x27272a, -0.06, 0.28, -0.06));
    // Вытяжная труба в центре кучи
    g.add(this.#cyl(0.05, 0.06, 0.62, 8, 0x18181b, -0.06, 0.33, -0.06));
    // Запас дров и мешки с углем
    g.add(this.#box(0.24, 0.18, 0.2, 0x78350f, 0.28, 0.1, 0.2));
    g.add(this.#box(0.14, 0.14, 0.14, 0x09090b, -0.26, 0.08, 0.28));
    return 0.72;
  }
  // 13. ЖЕЛЕЗНЫЙ РУДНИК
  static #buildIronMine(g) {
    // Темная рудная скала + укрепленный бревнами портал штольни + вагонетка
    g.add(this.#box(0.86, 0.58, 0.56, 0x334155, 0, 0.29, -0.14));
    g.add(this.#box(0.56, 0.34, 0.4, 0x1e293b, -0.1, 0.66, -0.18));
    // Портал шахты
    g.add(this.#box(0.34, 0.34, 0.18, 0x0f172a, 0.04, 0.17, 0.16));
    g.add(this.#box(0.38, 0.05, 0.22, 0x78350f, 0.04, 0.35, 0.16));
    g.add(this.#box(0.05, 0.34, 0.22, 0x78350f, -0.13, 0.17, 0.16));
    g.add(this.#box(0.05, 0.34, 0.22, 0x78350f, 0.21, 0.17, 0.16));
    // Вагонетка с рудой на рельсах
    g.add(this.#box(0.18, 0.14, 0.22, 0x475569, 0.04, 0.1, 0.34));
    g.add(this.#box(0.14, 0.06, 0.18, 0xb45309, 0.04, 0.18, 0.34));
    return 0.92;
  }
  // 14. СЫРОДУТНАЯ ПЕЧЬ (ДОМНИЦА)
  static #buildBloomery(g) {
    // Навес над глинобитной шахтной печью + куча руды и угля
    g.add(this.#box(0.84, 0.05, 0.82, 0x475569, 0, 0.025, 0));
    // Конусная шахта домницы с раскаленным горном
    g.add(this.#cyl(0.16, 0.26, 0.76, 10, 0x7f1d1d, -0.12, 0.4, -0.1));
    g.add(this.#box(0.14, 0.14, 0.06, 0xf97316, -0.12, 0.16, 0.14, 0xef4444));
    // Ручные кожаные мехи сбоку
    g.add(this.#box(0.22, 0.18, 0.24, 0x78350f, 0.16, 0.14, -0.06));
    // Навес
    g.add(this.#pitchedRoof(0.76, 0.22, 0.66, 0x334155, 0, 0.62, -0.04));
    // Кучи руды и кричного железа
    g.add(this.#box(0.2, 0.12, 0.18, 0x9a3412, -0.26, 0.08, 0.28));
    g.add(this.#box(0.2, 0.1, 0.16, 0x94a3b8, 0.24, 0.07, 0.28));
    return 0.94;
  }
  // 15. КУЗНИЦА
  static #buildBlacksmith(g) {
    // Каменно-фахверковая кузня с открытым горном, наковальней и бочкой воды
    g.add(this.#box(0.62, 0.42, 0.56, 0xcbd5e1, -0.1, 0.21, -0.08));
    g.add(this.#box(0.64, 0.035, 0.58, 0x451a03, -0.1, 0.26, -0.08));
    g.add(this.#pitchedRoof(0.7, 0.3, 0.62, 0x1e293b, -0.1, 0.42, -0.08));
    // Каменный горн с огнем и трубой
    g.add(this.#box(0.24, 0.72, 0.24, 0x475569, 0.26, 0.36, -0.14));
    g.add(this.#box(0.14, 0.12, 0.04, 0xf97316, 0.26, 0.2, -0.01, 0xf59e0b));
    // Наковальня на колоде + кадка с водой
    g.add(this.#cyl(0.08, 0.09, 0.14, 8, 0x78350f, 0.14, 0.07, 0.24));
    g.add(this.#box(0.16, 0.08, 0.08, 0x0f172a, 0.14, 0.18, 0.24));
    g.add(this.#cyl(0.08, 0.08, 0.16, 8, 0x0284c7, -0.24, 0.08, 0.28));
    return 0.85;
  }
  // 16. ОВЧАРНЯ
  static #buildSheepFarm(g) {
    // Луг + хлев с сеновалом + забор загона + овечки
    g.add(this.#box(0.88, 0.04, 0.88, 0x65a30d, 0, 0.02, 0));
    g.add(this.#box(0.46, 0.34, 0.4, 0x92400e, -0.18, 0.19, -0.2));
    g.add(this.#pitchedRoof(0.52, 0.24, 0.46, 0xb45309, -0.18, 0.36, -0.2));
    // Забор загона
    g.add(this.#box(0.84, 0.1, 0.025, 0x78350f, 0, 0.06, 0.41));
    g.add(this.#box(0.025, 0.1, 0.84, 0x78350f, 0.41, 0.06, 0));
    // Три пушистые овечки с темными мордочками
    const sheepPos = [
      { x: 0.18, z: 0.08 },
      { x: 0.04, z: 0.26 },
      { x: 0.24, z: 0.28 },
    ];
    for (const s of sheepPos) {
      g.add(this.#box(0.15, 0.12, 0.1, 0xf8fafc, s.x, 0.1, s.z));
      g.add(this.#box(0.06, 0.08, 0.07, 0x334155, s.x + 0.08, 0.12, s.z));
    }
    return 0.68;
  }
  // 17. МАСТЕРСКАЯ ПЕРГАМЕНТА
  static #buildParchmentMaker(g) {
    // Фахверковая мастерская + деревянные рамы с натянутыми шкурами во дворе
    g.add(this.#box(0.62, 0.42, 0.52, 0xf8fafc, -0.08, 0.21, -0.12));
    g.add(this.#box(0.64, 0.035, 0.54, 0x78350f, -0.08, 0.26, -0.12));
    g.add(this.#pitchedRoof(0.7, 0.3, 0.58, 0xd97706, -0.08, 0.42, -0.12));
    // Две рамы для растяжки и сушки пергамента
    for (const dx of [-0.18, 0.16]) {
      g.add(this.#box(0.24, 0.28, 0.03, 0x78350f, dx, 0.16, 0.28));
      g.add(this.#box(0.18, 0.2, 0.04, 0xfef3c7, dx, 0.16, 0.28));
    }
    // Чан для вымачивания шкур
    g.add(this.#cyl(0.1, 0.1, 0.15, 8, 0x0ea5e9, 0.32, 0.08, 0.02));
    return 0.82;
  }
  // 18. МОНАСТЫРСКИЙ СКРИПТОРИЙ
  static #buildMonastery(g) {
    // Каменный зал скриптория с контрфорсами и фиолетовой крышей
    g.add(this.#box(0.78, 0.52, 0.58, 0xe2e8f0, 0.06, 0.26, -0.04));
    g.add(this.#pitchedRoof(0.84, 0.34, 0.64, 0x6b21a8, 0.06, 0.52, -0.04));
    // Стрельчатые светящиеся окна
    for (const dx of [-0.1, 0.1, 0.28]) {
      g.add(this.#box(0.07, 0.2, 0.03, 0xfef08a, dx, 0.28, 0.26, 0xf59e0b));
    }
    // Башня с шатровым шпилем
    g.add(this.#box(0.28, 0.94, 0.28, 0xcbd5e1, -0.26, 0.47, 0.14));
    const spire = this.#cone(0.22, 0.36, 4, 0x581c87, -0.26, 1.12, 0.14);
    spire.rotation.y = Math.PI / 4;
    g.add(spire);
    return 1.35;
  }
}

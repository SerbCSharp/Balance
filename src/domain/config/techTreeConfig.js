export const ERAS = {
  1: "Неолит и Бронзовый век",
  2: "Железный век и Античность",
  3: "Эпоха Возрождения и Мануфактур",
  4: "Промышленная революция",
  5: "Эпоха Электричества и Электроники",
  6: "Современность и Ближайшее будущее",
};

export const TECH_TREE_CONFIG = {
  // --- ЭПОХА I: Неолит и Бронзовый век ---
  wood_and_stone: {
    id: "wood_and_stone",
    name: "Обработка дерева и камня",
    era: 1,
    cost: 0, // Стартовая технология
    prerequisites: [],
    effects: [
      { type: "UNLOCK_BUILDING", target: "lumberjack" },
      { type: "UNLOCK_BUILDING", target: "sawmill" },
      { type: "UNLOCK_BUILDING", target: "quarry" },
      { type: "UNLOCK_ROAD", target: "dirt_road" },
    ],
  },
  agriculture: {
    id: "agriculture",
    name: "Земледелие и ирригация",
    era: 1,
    cost: 30,
    prerequisites: ["wood_and_stone"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "grain_farm" },
      { type: "UNLOCK_BUILDING", target: "mill" },
      { type: "UNLOCK_BUILDING", target: "bakery" },
    ],
  },
  pottery: {
    id: "pottery",
    name: "Гончарное дело и обжиг",
    era: 1,
    cost: 45,
    prerequisites: ["agriculture"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "clay_pit" },
      { type: "UNLOCK_BUILDING", target: "kiln" },
    ],
  },
  wheel: {
    id: "wheel",
    name: "Гончарный круг и Колесо",
    era: 1,
    cost: 60,
    prerequisites: ["pottery", "wood_and_stone"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "warehouse" },
      {
        type: "MODIFY_STAT",
        target: "logistics",
        stat: "cartSpeed",
        multiplier: 1.25,
      },
    ],
  },
  bronze_metallurgy: {
    id: "bronze_metallurgy",
    name: "Металлургия бронзы",
    era: 1,
    cost: 80,
    prerequisites: ["pottery"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "charcoal_pit" },
      { type: "UNLOCK_BUILDING", target: "copper_mine" },
      { type: "UNLOCK_BUILDING", target: "tin_mine" },
      { type: "UNLOCK_BUILDING", target: "bronze_foundry" },
    ],
  },
  writing: {
    id: "writing",
    name: "Письменность и Архивы",
    era: 1,
    cost: 70,
    prerequisites: ["pottery", "agriculture"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "scriptorium" },
      { type: "UNLOCK_BUILDING", target: "scribe_school" },
    ],
  },

  // --- ЭПОХА II: Железный век и Античность ---
  bloomery_iron: {
    id: "bloomery_iron",
    name: "Сыродутная металлургия железа",
    era: 2,
    cost: 120,
    prerequisites: ["bronze_metallurgy"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "iron_mine" },
      { type: "UNLOCK_BUILDING", target: "bloomery" },
    ],
  },
  roman_concrete: {
    id: "roman_concrete",
    name: "Римский бетон и Мощеные дороги",
    era: 2,
    cost: 150,
    prerequisites: ["pottery", "bloomery_iron"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "lime_kiln" },
      { type: "UNLOCK_ROAD", target: "paved_road" },
      {
        type: "MODIFY_STAT",
        target: "logistics",
        stat: "cartSpeed",
        multiplier: 2.0,
      },
    ],
  },
  textiles: {
    id: "textiles",
    name: "Текстильное производство",
    era: 2,
    cost: 130,
    prerequisites: ["agriculture", "wheel"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "flax_farm" },
      { type: "UNLOCK_BUILDING", target: "spinning_mill" },
      { type: "UNLOCK_BUILDING", target: "weaver" },
    ],
  },
  waterwheel_mechanics: {
    id: "waterwheel_mechanics",
    name: "Водяное колесо и Механика",
    era: 2,
    cost: 180,
    prerequisites: ["bloomery_iron", "roman_concrete"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "water_sawmill" },
      { type: "UNLOCK_BUILDING", target: "mechanic_workshop" },
      {
        type: "MODIFY_STAT",
        target: "workshops",
        stat: "cycleTime",
        multiplier: 0.8,
      },
    ],
  },
  paper_and_libraries: {
    id: "paper_and_libraries",
    name: "Бумага и Библиотеки",
    era: 2,
    cost: 170,
    prerequisites: ["writing", "textiles"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "paper_mill" },
      { type: "UNLOCK_BUILDING", target: "library" },
    ],
  },

  // --- ЭПОХА III: Эпоха Возрождения и Мануфактур ---
  blast_furnace: {
    id: "blast_furnace",
    name: "Доменный процесс и Чугун",
    era: 3,
    cost: 260,
    prerequisites: ["waterwheel_mechanics"],
    effects: [{ type: "UNLOCK_BUILDING", target: "blast_furnace" }],
  },
  glassmaking_optics: {
    id: "glassmaking_optics",
    name: "Стекловарение и Оптика",
    era: 3,
    cost: 300,
    prerequisites: ["blast_furnace", "roman_concrete"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "sand_quarry" },
      { type: "UNLOCK_BUILDING", target: "glassworks" },
      { type: "UNLOCK_BUILDING", target: "optician" },
    ],
  },
  printing_press: {
    id: "printing_press",
    name: "Книгопечатание",
    era: 3,
    cost: 320,
    prerequisites: ["paper_and_libraries", "waterwheel_mechanics"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "printing_press" },
      { type: "UNLOCK_BUILDING", target: "university" },
    ],
  },
  gunpowder_chemistry: {
    id: "gunpowder_chemistry",
    name: "Порох и Базовая химия",
    era: 3,
    cost: 350,
    prerequisites: ["blast_furnace", "glassmaking_optics"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "sulfur_mine" },
      { type: "UNLOCK_BUILDING", target: "chemical_works" },
      {
        type: "MODIFY_STAT",
        target: "mines",
        stat: "cycleTime",
        multiplier: 0.7,
      },
    ],
  },

  // --- ЭПОХА IV: Промышленная революция ---
  coal_and_coking: {
    id: "coal_and_coking",
    name: "Добыча каменного угля и Коксование",
    era: 4,
    cost: 480,
    prerequisites: ["gunpowder_chemistry"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "coal_mine" },
      { type: "UNLOCK_BUILDING", target: "coking_plant" },
    ],
  },
  steam_engine: {
    id: "steam_engine",
    name: "Паровая машина (Двигатель Уатта)",
    era: 4,
    cost: 550,
    prerequisites: ["coal_and_coking", "waterwheel_mechanics"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "steam_engine_factory" },
      {
        type: "MODIFY_STAT",
        target: "all_buildings",
        stat: "cycleTime",
        multiplier: 0.75,
      },
    ],
  },
  bessemer_steel: {
    id: "bessemer_steel",
    name: "Конвертерная выплавка стали",
    era: 4,
    cost: 650,
    prerequisites: ["steam_engine", "coal_and_coking"],
    effects: [{ type: "UNLOCK_BUILDING", target: "steelworks" }],
  },
  railways: {
    id: "railways",
    name: "Железные дороги и Паровозы",
    era: 4,
    cost: 750,
    prerequisites: ["bessemer_steel", "steam_engine"],
    effects: [
      { type: "UNLOCK_ROAD", target: "railway" },
      { type: "UNLOCK_BUILDING", target: "train_depot" },
      {
        type: "MODIFY_STAT",
        target: "logistics",
        stat: "cartSpeed",
        multiplier: 4.0,
      },
      {
        type: "MODIFY_STAT",
        target: "logistics",
        stat: "cargoCapacity",
        value: 10,
      },
    ],
  },
  organic_chemistry: {
    id: "organic_chemistry",
    name: "Органическая химия и Удобрения",
    era: 4,
    cost: 700,
    prerequisites: ["gunpowder_chemistry", "steam_engine"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "fertilizer_plant" },
      {
        type: "MODIFY_STAT",
        target: "farms",
        stat: "cycleTime",
        multiplier: 0.4,
      },
    ],
  },

  // --- ЭПОХА V: Эпоха Электричества и Электроники ---
  electrification: {
    id: "electrification",
    name: "Электрогенерация и Электродвигатели",
    era: 5,
    cost: 1000,
    prerequisites: ["bessemer_steel", "glassmaking_optics"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "coal_power_plant" },
      { type: "UNLOCK_BUILDING", target: "electric_motor_plant" },
      {
        type: "MODIFY_STAT",
        target: "all_buildings",
        stat: "cycleTime",
        multiplier: 0.65,
      },
    ],
  },
  petrochemistry: {
    id: "petrochemistry",
    name: "Нефтепереработка и Полимеры",
    era: 5,
    cost: 1150,
    prerequisites: ["organic_chemistry", "railways"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "oil_well" },
      { type: "UNLOCK_BUILDING", target: "oil_refinery" },
      { type: "UNLOCK_BUILDING", target: "truck_depot" },
    ],
  },
  assembly_line: {
    id: "assembly_line",
    name: "Конвейерная сборка",
    era: 5,
    cost: 1300,
    prerequisites: ["electrification", "petrochemistry"],
    effects: [
      {
        type: "MODIFY_STAT",
        target: "all_buildings",
        stat: "maxBuffer",
        multiplier: 2.0,
      },
      {
        type: "MODIFY_STAT",
        target: "factories",
        stat: "cycleTime",
        multiplier: 0.7,
      },
    ],
  },
  semiconductors: {
    id: "semiconductors",
    name: "Полупроводники и Микроэлектроника",
    era: 5,
    cost: 1500,
    prerequisites: ["electrification", "glassmaking_optics", "petrochemistry"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "silicon_plant" },
      { type: "UNLOCK_BUILDING", target: "microchip_fab" },
    ],
  },
  computing_centers: {
    id: "computing_centers",
    name: "Вычислительные центры и АСУ",
    era: 5,
    cost: 1800,
    prerequisites: ["semiconductors"],
    effects: [{ type: "UNLOCK_BUILDING", target: "data_center" }],
  },
  // --- ЭПОХА VI: Современность и Ближайшее будущее ---
  nuclear_power: {
    id: "nuclear_power",
    name: "Атомная энергетика",
    era: 6,
    cost: 2400,
    prerequisites: ["computing_centers", "organic_chemistry"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "uranium_mine" },
      { type: "UNLOCK_BUILDING", target: "enrichment_plant" },
      { type: "UNLOCK_BUILDING", target: "nuclear_power_plant" },
    ],
  },
  industrial_robotics: {
    id: "industrial_robotics",
    name: "Промышленная робототехника и ЧПУ",
    era: 6,
    cost: 2600,
    prerequisites: ["computing_centers", "assembly_line"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "robotics_factory" },
      {
        type: "MODIFY_STAT",
        target: "all_buildings",
        stat: "cycleTime",
        multiplier: 0.6,
      },
    ],
  },
  composite_materials: {
    id: "composite_materials",
    name: "Композитные материалы и Углеволокно",
    era: 6,
    cost: 2800,
    prerequisites: ["petrochemistry", "nuclear_power"],
    effects: [{ type: "UNLOCK_BUILDING", target: "composites_plant" }],
  },
  renewables_and_storage: {
    id: "renewables_and_storage",
    name: "Возобновляемая энергетика и Накопители",
    era: 6,
    cost: 3000,
    prerequisites: ["semiconductors", "composite_materials"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "lithium_mine" },
      { type: "UNLOCK_BUILDING", target: "solar_plant" },
      { type: "UNLOCK_BUILDING", target: "wind_turbine" },
    ],
  },
  autonomous_logistics: {
    id: "autonomous_logistics",
    name: "Автономная логистика и ИИ-оптимизация",
    era: 6,
    cost: 3500,
    prerequisites: ["industrial_robotics", "composite_materials"],
    effects: [
      { type: "UNLOCK_BUILDING", target: "drone_hub" },
      {
        type: "MODIFY_STAT",
        target: "logistics",
        stat: "useAirDelivery",
        value: true,
      },
      {
        type: "MODIFY_STAT",
        target: "logistics",
        stat: "cartSpeed",
        multiplier: 15.0,
      },
    ],
  },
};

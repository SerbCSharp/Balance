export const TRADING_PIER_OFFERS = [
  // Эпоха I: ранний бартер (устаревает с выходом в океан)
  {
    id: "planks_to_grain",
    give: { planks: 12 },
    receive: { grain: 8 },
    obsoleteAfterTech: "ocean_navigation_carracks",
  },
  {
    id: "stone_to_iron_ore",
    give: { stone: 12 },
    receive: { iron_ore: 4 },
    obsoleteAfterTech: "ocean_navigation_carracks",
  },
  {
    id: "bricks_to_iron_ore",
    give: { bricks: 10 },
    receive: { iron_ore: 5 },
    obsoleteAfterTech: "ocean_navigation_carracks",
  },
  {
    id: "hides_to_grain_early",
    give: { hides: 6 },
    receive: { grain: 6 },
    obsoleteAfterTech: "ocean_navigation_carracks",
  },

  // Постоянный экспорт шкур в обмен на зерно (со II эпохи до конца игры)
  {
    id: "hides_to_grain",
    give: { hides: 8 },
    receive: { grain: 10 },
    requiredTech: "ocean_navigation_carracks",
  },

  // Импорт хлопка для мануфактур (не растёт на острове)
  {
    id: "bricks_to_cotton",
    give: { bricks: 10 },
    receive: { cotton: 8 },
    requiredTech: "textile_manufactories",
  },
  {
    id: "planks_to_cotton",
    give: { planks: 14 },
    receive: { cotton: 8 },
    requiredTech: "textile_manufactories",
  },

  // Импорт вулканической серы
  {
    id: "broadcloth_to_sulfur",
    give: { broadcloth: 6 },
    receive: { sulfur: 4 },
    requiredTech: "gunpowder_and_alchemy",
  },
  {
    id: "books_to_sulfur",
    give: { books: 4 },
    receive: { sulfur: 5 },
    requiredTech: "gunpowder_and_alchemy",
  },
  {
    id: "glass_to_sulfur",
    give: { glass: 4 },
    receive: { sulfur: 4 },
    requiredTech: "gunpowder_and_alchemy",
  },

  // Сбыт устаревающих запасов Эпохи I–III в обмен на сырьё
  {
    id: "parchment_to_grain",
    give: { parchment: 6 },
    receive: { grain: 10 },
    requiredTech: "papermaking_and_printing",
  },
  {
    id: "manuscripts_to_iron_ore",
    give: { manuscripts: 4 },
    receive: { iron_ore: 8 },
    requiredTech: "papermaking_and_printing",
  },
  {
    id: "charcoal_to_coal",
    give: { charcoal: 10 },
    receive: { coal: 6 },
    requiredTech: "coal_and_coking",
  },
  {
    id: "gunpowder_to_coal",
    give: { gunpowder: 4 },
    receive: { coal: 8 },
    requiredTech: "industrial_chemistry",
  },
  {
    id: "gunpowder_to_sulfur",
    give: { gunpowder: 4 },
    receive: { sulfur: 6 },
    requiredTech: "industrial_chemistry",
  },
  {
    id: "steam_engines_to_coal",
    give: { steam_engines: 2 },
    receive: { coal: 14 },
    requiredTech: "bessemer_steel",
  },
  {
    id: "steam_engines_to_iron_ore",
    give: { steam_engines: 2 },
    receive: { iron_ore: 16 },
    requiredTech: "bessemer_steel",
  },
  {
    id: "steam_engines_to_oil",
    give: { steam_engines: 2 },
    receive: { oil: 14 },
    requiredTech: "petrochemistry",
  },

  // Океанская торговля каракками (Эпоха II)
  {
    id: "glass_to_cotton",
    give: { glass: 4 },
    receive: { cotton: 10 },
    requiredTech: "ocean_navigation_carracks",
  },
  {
    id: "books_to_grain",
    give: { books: 4 },
    receive: { grain: 24 },
    requiredTech: "ocean_navigation_carracks",
  },
  {
    id: "casting_to_iron_ore",
    give: { cast_iron_goods: 4 },
    receive: { iron_ore: 12 },
    requiredTech: "ocean_navigation_carracks",
  },
  {
    id: "gunpowder_to_cotton",
    give: { gunpowder: 4 },
    receive: { cotton: 12 },
    requiredTech: "ocean_navigation_carracks",
    obsoleteAfterTech: "industrial_chemistry",
  },

  // Индустриальный и современный экспорт камня (щебень и известняк)
  {
    id: "stone_to_coal",
    give: { stone: 14 },
    receive: { coal: 6 },
    requiredTech: "coal_and_coking",
  },
  {
    id: "stone_to_oil",
    give: { stone: 14 },
    receive: { oil: 6 },
    requiredTech: "petrochemistry",
    obsoleteAfterTech: "atmospheric_carbon_capture",
  },
  {
    id: "stone_to_lithium",
    give: { stone: 16 },
    receive: { lithium: 6 },
    requiredTech: "green_energy_and_drones",
  },

  // Индустриальная торговля: импорт каменного угля и железной руды (Эпоха III)
  {
    id: "pig_iron_to_coal",
    give: { pig_iron: 4 },
    receive: { coal: 8 },
    requiredTech: "coal_and_coking",
  },
  {
    id: "bricks_to_coal",
    give: { bricks: 10 },
    receive: { coal: 6 },
    requiredTech: "coal_and_coking",
  },
  {
    id: "steel_to_coal",
    give: { steel: 3 },
    receive: { coal: 10 },
    requiredTech: "bessemer_steel",
  },
  {
    id: "steel_to_iron_ore",
    give: { steel: 3 },
    receive: { iron_ore: 12 },
    requiredTech: "bessemer_steel",
  },
  {
    id: "fertilizer_to_grain",
    give: { fertilizer: 4 },
    receive: { grain: 32 },
    requiredTech: "industrial_chemistry",
  },
  {
    id: "fertilizer_to_cotton",
    give: { fertilizer: 4 },
    receive: { cotton: 16 },
    requiredTech: "industrial_chemistry",
  },

  // Современная торговля: импорт нефти, угля, хлопка и руд (Эпохи IV–V)
  {
    id: "glass_to_oil",
    give: { glass: 5 },
    receive: { oil: 10 },
    requiredTech: "petrochemistry",
  },
  {
    id: "lenses_to_oil",
    give: { lenses: 3 },
    receive: { oil: 12 },
    requiredTech: "petrochemistry",
  },
  {
    id: "polymers_to_cotton",
    give: { polymers: 3 },
    receive: { cotton: 18 },
    requiredTech: "petrochemistry",
  },
  {
    id: "motors_to_oil",
    give: { electric_motors: 2 },
    receive: { oil: 16 },
    requiredTech: "petrochemistry",
  },
  {
    id: "motors_to_grain",
    give: { electric_motors: 2 },
    receive: { grain: 40 },
    requiredTech: "electrification",
  },
  {
    id: "composites_to_cotton",
    give: { composites: 2 },
    receive: { cotton: 20 },
    requiredTech: "robotics_and_composites",
  },
  {
    id: "composites_to_uranium",
    give: { composites: 3 },
    receive: { uranium_ore: 8 },
    requiredTech: "nuclear_energy",
  },
  {
    id: "lenses_to_lithium",
    give: { lenses: 3 },
    receive: { lithium: 12 },
    requiredTech: "green_energy_and_drones",
  },
  {
    id: "robots_to_lithium",
    give: { robots: 1 },
    receive: { lithium: 10 },
    requiredTech: "green_energy_and_drones",
  },
  {
    id: "robots_to_grain",
    give: { robots: 1 },
    receive: { grain: 48 },
    requiredTech: "robotics_and_composites",
  },
  {
    id: "lithium_to_oil",
    give: { lithium: 3 },
    receive: { oil: 16 },
    requiredTech: "green_energy_and_drones",
    obsoleteAfterTech: "atmospheric_carbon_capture",
  },

  // Сбыт устаревающих инструментов, ископаемых и бумажных носителей (Эпохи V–VI -> литий)
  {
    id: "iron_tools_to_lithium",
    give: { iron_tools: 8 },
    receive: { lithium: 8 },
    requiredTech: "robotics_and_composites",
  },
  {
    id: "coke_to_lithium",
    give: { coke: 6 },
    receive: { lithium: 10 },
    requiredTech: "hydrogen_metallurgy",
  },
  {
    id: "oil_to_lithium",
    give: { oil: 6 },
    receive: { lithium: 10 },
    requiredTech: "atmospheric_carbon_capture",
  },
  {
    id: "paper_to_lithium",
    give: { paper: 8 },
    receive: { lithium: 8 },
    requiredTech: "hydrogen_metallurgy",
  },
  {
    id: "books_to_lithium",
    give: { books: 6 },
    receive: { lithium: 10 },
    requiredTech: "hydrogen_metallurgy",
  },
];

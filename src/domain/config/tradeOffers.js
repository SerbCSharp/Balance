export const TRADING_PIER_OFFERS = [
  // Ранний средневековый бартер (устаревает с выходом в океан)
  {
    id: "planks_to_bread",
    give: { planks: 15 },
    receive: { bread: 4 },
    obsoleteAfterTech: "ocean_navigation_carracks",
  },
  {
    id: "stone_to_tools",
    give: { stone: 12 },
    receive: { iron_tools: 2 },
    obsoleteAfterTech: "ocean_navigation_carracks",
  },
  {
    id: "bricks_to_iron",
    give: { bricks: 10 },
    receive: { iron: 2 },
    obsoleteAfterTech: "ocean_navigation_carracks",
  },
  {
    id: "wool_to_parchment",
    give: { wool: 8 },
    receive: { parchment: 3 },
    obsoleteAfterTech: "papermaking_and_printing",
  },
  {
    id: "hides_to_bread",
    give: { hides: 8 },
    receive: { bread: 3 },
    obsoleteAfterTech: "ocean_navigation_carracks",
  },

  // Постоянный экспорт шкур в обмен на зерно (со II эпохи до конца игры)
  {
    id: "hides_to_grain",
    give: { hides: 8 },
    receive: { grain: 10 },
    requiredTech: "ocean_navigation_carracks",
  },

  // Импорт хлопка для мануфактур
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

  // Импорт вулканической серы (Сицилия / Исландия)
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

  // Утилизация устаревающих запасов Эпохи I–II
  {
    id: "parchment_to_bread",
    give: { parchment: 6 },
    receive: { bread: 5 },
    requiredTech: "papermaking_and_printing",
  },
  {
    id: "manuscripts_to_books",
    give: { manuscripts: 4 },
    receive: { books: 2 },
    requiredTech: "papermaking_and_printing",
  },
  {
    id: "charcoal_to_grain",
    give: { charcoal: 10 },
    receive: { grain: 12 },
    requiredTech: "coal_and_coking",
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
    id: "casting_to_tools",
    give: { cast_iron_goods: 4 },
    receive: { iron_tools: 6 },
    requiredTech: "ocean_navigation_carracks",
  },
  {
    id: "gunpowder_to_cotton",
    give: { gunpowder: 4 },
    receive: { cotton: 12 },
    requiredTech: "ocean_navigation_carracks",
  },

  // Индустриальная торговля (Эпоха III)
  {
    id: "pig_iron_to_tools",
    give: { pig_iron: 4 },
    receive: { iron_tools: 5 },
    requiredTech: "bessemer_steel",
  },
  {
    id: "steel_to_coal",
    give: { steel: 3 },
    receive: { coal: 8 },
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

  // Современная торговля (Эпохи IV–V)
  {
    id: "polymers_to_cotton",
    give: { polymers: 3 },
    receive: { cotton: 18 },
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
    id: "robots_to_bread",
    give: { robots: 1 },
    receive: { bread: 28 },
    requiredTech: "robotics_and_composites",
  },
  {
    id: "lithium_to_oil",
    give: { lithium: 3 },
    receive: { oil: 16 },
    requiredTech: "green_energy_and_drones",
  },
];

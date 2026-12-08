import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildMarket(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const timberWood = 0x92400e;
  const cobbleLight = 0xcbd5e1;
  const cobbleBorder = 0x94a3b8;
  const stoneGray = 0x64748b;

  // 1. Мощёная рыночная площадь с каменной окантовкой
  g.add(box(0.9, 0.03, 0.9, cobbleBorder, 0, 0.015, 0));
  g.add(box(0.84, 0.012, 0.84, cobbleLight, 0, 0.036, 0));

  // 2. Центральный каменный колодец с воротом и черепичным навесом
  g.add(cyl(0.115, 0.125, 0.13, 12, stoneGray, 0.02, 0.1, 0.02));
  g.add(cyl(0.088, 0.088, 0.008, 12, 0x0ea5e9, 0.02, 0.168, 0.02));

  // Стойки навеса колодца и деревянный ворот с ведром
  g.add(box(0.024, 0.24, 0.024, darkWood, -0.08, 0.25, 0.02));
  g.add(box(0.024, 0.24, 0.024, darkWood, 0.12, 0.25, 0.02));
  const windlass = cyl(0.016, 0.016, 0.18, 8, oakWood, 0.02, 0.26, 0.02);
  windlass.rotation.z = Math.PI / 2;
  g.add(windlass);

  g.add(pitchedRoof(0.28, 0.12, 0.24, 0xb45309, 0.02, 0.36, 0.02));
  g.add(box(0.025, 0.025, 0.26, darkWood, 0.02, 0.48, 0.02));

  // 3. Три торговых шатра с прилавками и товарами
  const stalls = [
    {
      x: -0.25,
      z: -0.24,
      roofMain: 0xdc2626,
      roofStripe: 0xfef3c7,
      goods: [
        { ox: -0.07, color: 0xf59e0b },
        { ox: 0.0, color: 0xd97706 },
        { ox: 0.07, color: 0xfde047 },
      ],
    },
    {
      x: 0.25,
      z: -0.24,
      roofMain: 0x2563eb,
      roofStripe: 0xf8fafc,
      goods: [
        { ox: -0.07, color: 0xec4899 },
        { ox: 0.0, color: 0xa855f7 },
        { ox: 0.07, color: 0x38bdf8 },
      ],
    },
    {
      x: -0.25,
      z: 0.25,
      roofMain: 0xd97706,
      roofStripe: 0xfef08a,
      goods: [
        { ox: -0.07, color: 0xef4444 },
        { ox: 0.0, color: 0x65a30d },
        { ox: 0.07, color: 0xf97316 },
      ],
    },
  ];

  for (const s of stalls) {
    // Деревянный прилавок со столешницей
    g.add(box(0.32, 0.11, 0.22, oakWood, s.x, 0.095, s.z));
    g.add(box(0.34, 0.02, 0.24, timberWood, s.x, 0.158, s.z));

    // Три лотка/тюка с товарами на столешнице (чётко выше столешницы)
    for (const item of s.goods) {
      g.add(box(0.06, 0.045, 0.14, item.color, s.x + item.ox, 0.19, s.z));
    }

    // 4 стойки шатра
    for (const ox of [-0.14, 0.14]) {
      for (const oz of [-0.09, 0.09]) {
        g.add(box(0.022, 0.28, 0.022, darkWood, s.x + ox, 0.23, s.z + oz));
      }
    }

    // Двускатный шатёр со светлой центральной полосой и коньком
    g.add(pitchedRoof(0.36, 0.15, 0.28, s.roofMain, s.x, 0.36, s.z));
    g.add(pitchedRoof(0.366, 0.153, 0.09, s.roofStripe, s.x, 0.361, s.z));
    g.add(box(0.025, 0.025, 0.3, darkWood, s.x, 0.515, s.z));
  }

  // 4. Мешки с зерном и дубовые бочки возле шатров
  g.add(cyl(0.042, 0.048, 0.1, 8, 0xfef3c7, -0.04, 0.09, -0.28));
  g.add(cyl(0.042, 0.048, 0.095, 8, 0xfde68a, 0.05, 0.088, -0.26));

  g.add(cyl(0.045, 0.045, 0.12, 8, oakWood, 0.04, 0.1, 0.33));
  g.add(cyl(0.045, 0.045, 0.12, 8, timberWood, -0.05, 0.1, 0.35));

  // 5. Купеческая тележка с товаром и уличный фонарный столб (справа спереди)
  g.add(box(0.22, 0.08, 0.15, timberWood, 0.26, 0.12, 0.22));
  // Груз в кузове тележки (ящик и мешок)
  g.add(box(0.09, 0.06, 0.11, 0xf59e0b, 0.22, 0.185, 0.22));
  g.add(cyl(0.04, 0.045, 0.08, 8, 0xfef3c7, 0.31, 0.19, 0.22));

  // Два колеса тележки
  for (const oz of [0.135, 0.305]) {
    const wheel = cyl(0.055, 0.055, 0.02, 10, darkWood, 0.26, 0.095, oz);
    wheel.rotation.x = Math.PI / 2;
    g.add(wheel);
  }
  // Оглобли повозки
  g.add(box(0.14, 0.016, 0.016, darkWood, 0.11, 0.1, 0.18));
  g.add(box(0.14, 0.016, 0.016, darkWood, 0.11, 0.1, 0.26));

  // Рыночный столб с тёплым светящимся фонарём
  g.add(box(0.03, 0.42, 0.03, darkWood, 0.37, 0.25, 0.36));
  g.add(box(0.08, 0.025, 0.025, darkWood, 0.34, 0.45, 0.36));
  g.add(box(0.05, 0.06, 0.05, 0xfef08a, 0.31, 0.41, 0.36, 0xf59e0b));

  return 0.62;
}

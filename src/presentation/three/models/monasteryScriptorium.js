import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, stonePlinth } from "../meshPrimitives.js";
import { buildTimberRoof, buildStreetLantern } from "../prefabs/era1Prefabs.js";

export function buildMonasteryScriptorium(g) {
  const wallPlaster = 0xdfd6c5;
  const wallWarm = 0xd4c7b0;
  const trimStone = 0xb8b2a6;
  const darkStone = 0x78736a;
  const roofDark = 0x7a6248;
  const darkWood = 0x3d3126;
  const agedWood = 0x6b533b;
  const goldAccent = 0xc98a2c;
  const yardCobble = 0x9c968b;
  const gardenGrass = 0x6b8e4e;
  const iron = 0x262626;

  // 1. Мощёный монастырский двор с каменным поребриком
  g.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0, 0, "stone"));
  g.add(box(0.84, 0.01, 0.84, yardCobble, 0, 0.035, 0, 0, "cobblestone"));

  // 2. Главный зал скриптория: бутовый цоколь с плитой + светлые оштукатуренные стены (справа-сзади)
  const hx = 0.11;
  const hz = -0.11;

  g.add(
    stonePlinth(
      0.7,
      0.08,
      0.56,
      trimStone,
      darkStone,
      hx,
      0.075,
      hz,
      0.016,
      0.01,
    ),
  );
  g.add(box(0.66, 0.44, 0.52, wallPlaster, hx, 0.335, hz, 0, "plaster"));
  g.add(box(0.71, 0.035, 0.57, trimStone, hx, 0.555, hz, 0, "soil"));

  // Боковые контрфорсы из тёсаного известняка с каменными пинаклями (не пересекают центральный портал)
  for (const dx of Array.of(-0.19, 0.41)) {
    g.add(box(0.05, 0.46, 0.58, trimStone, dx, 0.315, hz, 0, "soil"));
    g.add(box(0.065, 0.22, 0.61, darkStone, dx, 0.19, hz, 0, "soil"));
    g.add(cone(0.03, 0.075, 4, trimStone, dx, 0.59, hz + 0.285));
  }
  // Задний центральный контрфорс
  g.add(box(0.05, 0.46, 0.06, trimStone, hx, 0.315, hz - 0.26, 0, "soil"));
  g.add(box(0.065, 0.22, 0.08, darkStone, hx, 0.19, hz - 0.265, 0, "soil"));

  // Крутая двускатная тёсовая кровля (префаб buildTimberRoof) с золочёным гребнем
  g.add(
    buildTimberRoof({
      spanX: 0.74,
      height: 0.34,
      lengthZ: 0.6,
      gableSurface: "plaster",
      gableInsetX: 0.06,
      gableInsetZ: 0.06,
      ridgeColor: darkWood,
      ridgeRadius: 0.02,
      x: hx,
      y: 0.572,
      z: hz,
    }),
  );
  g.add(box(0.014, 0.022, 0.54, goldAccent, hx, 0.944, hz));

  // Слуховое окно-люкарна строго по центру фронтона зала (lx = hx = 0.11)
  const lx = hx;
  const lz = 0.155;
  g.add(box(0.125, 0.11, 0.12, wallPlaster, lx, 0.635, lz, 0, "plaster"));
  g.add(pitchedRoof(0.155, 0.07, 0.145, roofDark, lx, 0.69, lz, "wood"));
  g.add(box(0.018, 0.018, 0.155, darkWood, lx, 0.76, lz));
  g.add(box(0.072, 0.072, 0.022, trimStone, lx, 0.635, lz + 0.062));
  g.add(box(0.05, 0.05, 0.026, 0xe8b86b, lx, 0.635, lz + 0.065, 0x8a5219));

  // Два симметричных романских окна-ланцета с чистым зазором от козырька портала
  for (const dx of Array.of(-0.048, 0.268)) {
    g.add(box(0.102, 0.24, 0.024, trimStone, dx, 0.31, 0.154));
    g.add(box(0.116, 0.022, 0.036, darkStone, dx, 0.185, 0.156, 0, "soil"));
    g.add(box(0.068, 0.2, 0.028, 0xe8b86b, dx, 0.31, 0.158, 0x8a5219));
    const archTop = cone(0.052, 0.062, 4, trimStone, dx, 0.452, 0.154);
    archTop.rotation.y = Math.PI / 4;
    g.add(archTop);
  }

  // Парные узкие окна-ланцеты на правом торце скриптория
  for (const dz of Array.of(-0.17, -0.05)) {
    g.add(box(0.024, 0.23, 0.06, trimStone, 0.442, 0.33, dz));
    g.add(box(0.028, 0.195, 0.038, 0xe8b86b, 0.445, 0.33, dz, 0x8a5219));
  }

  // 3. Романская башня-звонница со светлыми оштукатуренными стенами и известняковыми углами (слева-спереди)
  const tx = -0.27;
  const tz = 0.09;

  g.add(box(0.27, 0.55, 0.28, wallWarm, tx, 0.31, tz, 0, "plaster"));
  for (const ox of Array.of(-0.128, 0.128)) {
    for (const oz of Array.of(-0.132, 0.132)) {
      g.add(
        box(0.03, 0.56, 0.03, trimStone, tx + ox, 0.31, tz + oz, 0, "soil"),
      );
    }
  }
  g.add(box(0.29, 0.024, 0.3, darkStone, tx, 0.35, tz, 0, "soil"));
  g.add(box(0.31, 0.036, 0.32, trimStone, tx, 0.585, tz, 0, "soil"));

  g.add(box(0.065, 0.15, 0.022, trimStone, tx, 0.22, tz + 0.142));
  g.add(box(0.042, 0.125, 0.026, 0xe8b86b, tx, 0.22, tz + 0.145, 0x8a5219));

  // Романское круглое окно-роза
  const roseRim = cyl(0.072, 0.072, 0.022, 16, trimStone, tx, 0.47, tz + 0.143);
  roseRim.rotation.x = Math.PI / 2;
  g.add(roseRim);
  const roseGlass = cyl(
    0.056,
    0.056,
    0.026,
    16,
    0xe8b86b,
    tx,
    0.47,
    tz + 0.145,
  );
  roseGlass.rotation.x = Math.PI / 2;
  g.add(roseGlass);
  g.add(box(0.01, 0.11, 0.03, trimStone, tx, 0.47, tz + 0.147));
  g.add(box(0.11, 0.01, 0.03, trimStone, tx, 0.47, tz + 0.147));

  // Верхний ярус звонницы с угловыми колонками, арками и бронзовым колоколом
  g.add(box(0.23, 0.34, 0.24, wallPlaster, tx, 0.77, tz, 0, "plaster"));
  for (const ox of Array.of(-0.108, 0.108)) {
    for (const oz of Array.of(-0.112, 0.112)) {
      g.add(
        box(0.025, 0.34, 0.025, trimStone, tx + ox, 0.77, tz + oz, 0, "soil"),
      );
    }
  }
  g.add(box(0.11, 0.17, 0.25, 0x171717, tx, 0.78, tz));
  g.add(box(0.24, 0.17, 0.11, 0x171717, tx, 0.78, tz));
  g.add(box(0.19, 0.022, 0.022, agedWood, tx, 0.84, tz));
  g.add(cone(0.052, 0.095, 10, goldAccent, tx, 0.785, tz));
  g.add(cyl(0.056, 0.056, 0.014, 10, goldAccent, tx, 0.74, tz));

  // Карниз и шатровый шпиль с позолоченным монастырским крестом на яблоке
  g.add(box(0.28, 0.036, 0.285, trimStone, tx, 0.95, tz, 0, "soil"));
  const spire = cone(0.21, 0.39, 4, roofDark, tx, 1.16, tz);
  spire.rotation.y = Math.PI / 4;
  g.add(spire);
  g.add(cyl(0.024, 0.024, 0.028, 12, goldAccent, tx, 1.36, tz));
  g.add(box(0.014, 0.13, 0.014, goldAccent, tx, 1.43, tz));
  g.add(box(0.075, 0.014, 0.014, goldAccent, tx, 1.45, tz));

  // 4. Каменный портал входа со ступенями и компактным козырьком по центру фасада (x = 0.11)
  g.add(
    stonePlinth(
      0.19,
      0.03,
      0.1,
      trimStone,
      darkStone,
      0.11,
      0.05,
      0.21,
      0.01,
      0.005,
    ),
  );
  g.add(box(0.16, 0.27, 0.045, trimStone, 0.11, 0.195, 0.165, 0, "soil"));
  g.add(box(0.118, 0.23, 0.052, agedWood, 0.11, 0.18, 0.168, 0, "wood"));
  for (const hy of Array.of(0.13, 0.22)) {
    g.add(box(0.1, 0.014, 0.056, iron, 0.11, hy, 0.17));
  }
  g.add(pitchedRoof(0.18, 0.08, 0.13, roofDark, 0.11, 0.33, 0.195, "wood"));

  // 5. Монастырский клуатр-садик с кипарисом, пюпитром, стопкой фолиантов и фонарём (префаб buildStreetLantern)
  g.add(box(0.25, 0.03, 0.22, gardenGrass, 0.29, 0.05, 0.3, 0, "soil"));
  g.add(box(0.27, 0.052, 0.024, trimStone, 0.29, 0.06, 0.19, 0, "soil"));
  g.add(box(0.024, 0.052, 0.23, trimStone, 0.165, 0.06, 0.3, 0, "soil"));

  g.add(cyl(0.012, 0.015, 0.05, 6, agedWood, 0.37, 0.085, 0.24));
  g.add(cone(0.038, 0.16, 8, 0x4b6e52, 0.37, 0.17, 0.24));
  g.add(cone(0.028, 0.11, 8, 0x628056, 0.37, 0.24, 0.24));

  g.add(box(0.042, 0.14, 0.042, darkWood, 0.27, 0.125, 0.31));
  const lectern = box(0.115, 0.02, 0.082, 0xefe6d5, 0.27, 0.195, 0.31);
  lectern.rotation.x = 0.35;
  g.add(lectern);
  const rubric = box(0.032, 0.022, 0.042, 0x9e3628, 0.255, 0.197, 0.31);
  rubric.rotation.x = 0.35;
  g.add(rubric);

  g.add(cyl(0.03, 0.024, 0.048, 8, darkStone, 0.2, 0.088, 0.25));
  g.add(
    stonePlinth(
      0.16,
      0.05,
      0.06,
      trimStone,
      darkStone,
      -0.07,
      0.06,
      0.33,
      0.012,
      0.006,
    ),
  );
  g.add(box(0.055, 0.022, 0.045, 0x8a3324, -0.1, 0.096, 0.33));
  const topBook = box(0.05, 0.02, 0.042, 0x365578, -0.1, 0.118, 0.33);
  topBook.rotation.y = 0.22;
  g.add(topBook);

  g.add(
    buildStreetLantern({
      x: -0.35,
      z: 0.32,
      baseY: 0.03,
      postH: 0.34,
      armX: 0.03,
      lanternX: 0.06,
      postColor: darkWood,
      emissiveColor: 0x8a5219,
    }),
  );

  return 1.5;
}

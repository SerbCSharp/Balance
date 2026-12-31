import * as THREE from "three";
import { box, cyl, stonePlinth } from "../../meshPrimitives.js";
import {
  buildLogWalls,
  buildTimberRoof,
  buildPeasantDoor,
  buildPeasantWindow,
  buildLeanToShed,
  buildLogPile,
  buildGrindstone,
} from "../../prefabs/era1Prefabs.js";

export function buildLumberjackHut() {
  const m = new THREE.Group();
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const freshCut = 0xe8dec8;
  const woodChips = 0xc49a45;
  const earthYard = 0x6e5c49;
  const stoneTint = 0xb8b2a6;
  const stoneDark = 0x78736a;
  const iron = 0x262626;

  // 1. Лесная площадка с утоптанной землёй и щепой (верх на y = 0.032)
  m.add(box(0.88, 0.025, 0.88, earthYard, 0, 0.0125, 0, 0, "soil"));
  m.add(box(0.42, 0.01, 0.36, woodChips, -0.15, 0.028, 0.2, 0, "soil"));

  // 2. Бревенчатый сруб лесной избы на каменных угловых валунах с плитами
  const hx = -0.16;
  const hz = -0.14;
  const frontZ = hz + 0.18;

  for (const dx of Array.of(-0.18, 0.18)) {
    for (const dz of Array.of(-0.16, 0.16)) {
      m.add(
        stonePlinth(
          0.085,
          0.036,
          0.085,
          stoneTint,
          stoneDark,
          hx + dx,
          0.04,
          hz + dz,
          0.01,
          0.005,
        ),
      );
    }
  }

  m.add(
    buildLogWalls({
      w: 0.38,
      h: 0.3,
      d: 0.34,
      x: hx,
      y: 0.206,
      z: hz,
      rows: 5,
      logRadius: 0.03,
      overhang: 0.08,
      coreColor: darkWood,
      darkLogColor: agedWood,
      lightLogColor: weatheredTimber,
    }),
  );

  // 3. Крутая тёсовая крыша с зашитыми фронтонами, охлупнем и причелинами
  m.add(
    buildTimberRoof({
      spanX: 0.52,
      height: 0.27,
      lengthZ: 0.48,
      gableInsetX: 0.06,
      gableInsetZ: 0.06,
      ridgeRadius: 0.016,
      x: hx,
      y: 0.362,
      z: hz,
    }),
  );

  // Волоковое дымовое окошко под коньком фронтона
  m.add(box(0.064, 0.056, 0.016, darkWood, hx, 0.485, frontZ + 0.004));
  m.add(box(0.044, 0.038, 0.014, 0x171717, hx, 0.485, frontZ + 0.009));

  // Низкая дубовая дверь с порогом и окно I эпохи
  const doorX = hx - 0.085;
  m.add(
    buildPeasantDoor({
      x: doorX,
      y: 0.16,
      z: frontZ + 0.002,
      w: 0.11,
      h: 0.195,
      step: {
        w: 0.15,
        h: 0.032,
        d: 0.08,
        x: doorX,
        y: 0.04,
        z: frontZ + 0.06,
      },
    }),
  );

  m.add(
    buildPeasantWindow({
      x: hx + 0.095,
      y: 0.225,
      z: frontZ + 0.02,
      w: 0.062,
      h: 0.062,
    }),
  );

  // 4. Козлы с бревном под тёсовым навесом слева
  m.add(
    buildLeanToShed({
      posts: Array.of(
        Array.of(-0.37, 0.155, 0.35, 0.27),
        Array.of(-0.14, 0.155, 0.35, 0.27),
      ),
      postSize: 0.026,
      roofSize: [0.28, 0.02, 0.3],
      roofPos: [-0.255, 0.295, 0.21],
      roofRot: [0.2, 0, 0],
    }),
  );

  for (const kx of Array.of(-0.32, -0.18)) {
    m.add(box(0.02, 0.12, 0.02, darkWood, kx, 0.08, 0.23));
  }
  m.add(
    buildLogPile({
      logs: Array.of(Array.of(-0.25, 0.145, 0.23)),
      length: 0.25,
      radius: 0.03,
      axis: "x",
    }),
  );

  // 5. Колода для колки дров с воткнутым топором
  m.add(cyl(0.064, 0.074, 0.125, 8, agedWood, 0.01, 0.085, 0.27));
  m.add(cyl(0.058, 0.058, 0.01, 8, freshCut, 0.01, 0.15, 0.27));
  const axeHandle = box(0.014, 0.145, 0.014, darkWood, -0.02, 0.205, 0.27);
  axeHandle.rotation.z = 0.38;
  m.add(axeHandle);
  m.add(box(0.044, 0.03, 0.012, iron, 0.01, 0.162, 0.27));

  // 6. Живая анимация: вращающийся точильный круг на деревянной станине (префаб buildGrindstone)
  const grind = buildGrindstone({
    x: 0.16,
    z: 0.28,
    baseY: 0.025,
    pedestalW: 0.12,
    pedestalH: 0.085,
    pedestalD: 0.085,
    postH: 0.095,
    wheelRadius: 0.068,
    wheelWidth: 0.024,
    axleLen: 0.135,
    crankX: 0.072,
    handleX: 0.095,
    woodColor: agedWood,
    postColor: darkWood,
    stoneColor: stoneTint,
    handleColor: weatheredTimber,
  });
  m.add(grind.group);
  const medRotor = grind.rotor;

  // 7. Штабель строевых брёвен на слегах (справа-сзади)
  m.add(box(0.3, 0.022, 0.42, darkWood, 0.29, 0.034, -0.2, 0, "wood"));
  m.add(
    buildLogPile({
      length: 0.4,
      radius: 0.04,
      logs: Array.of(
        Array.of(0.195, 0.072, -0.2),
        Array.of(0.29, 0.072, -0.2),
        Array.of(0.385, 0.072, -0.2),
        Array.of(0.242, 0.144, -0.2),
        Array.of(0.338, 0.144, -0.2),
        Array.of(0.29, 0.216, -0.2),
      ),
    }),
  );

  for (const dx of Array.of(0.14, 0.44)) {
    for (const dz of Array.of(-0.35, -0.05)) {
      m.add(box(0.024, 0.26, 0.024, darkWood, dx, 0.15, dz));
    }
  }

  // 8. Поленница из цилиндрических поленьев со светлыми торцами (справа спереди)
  const pileX = 0.34;
  const pileZ = 0.25;
  m.add(box(0.16, 0.016, 0.22, darkWood, pileX, 0.033, pileZ, 0, "wood"));
  const billets = Array.of();
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      billets.push(
        Array.of(
          pileX - 0.045 + col * 0.045 + (row % 2) * 0.008,
          0.058 + row * 0.036,
          pileZ,
        ),
      );
    }
  }
  m.add(
    buildLogPile({
      logs: billets,
      length: 0.19,
      radius: 0.018,
      segments: 6,
    }),
  );

  return { group: m, rotor: medRotor };
}

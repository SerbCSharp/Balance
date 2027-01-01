import * as THREE from "three";
import { box, cyl, cone } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildIndustrialCokeBlastFurnace() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x475569;
  const trim = 0xcbd5e1;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const slate = 0x475569;
  const brass = 0xd97706;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const coalBlack = 0x18181b;
  const castIron = 0x52525b;

  const fx = -0.2;
  const fz = -0.15;

  const items = Array.of(
    // 1. Шлако-гранитная заводская площадка (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: 0x334155,
      pos: [0, 0.015, 0],
      surface: "stone",
    },

    // 2. Гранитный фундамент, кирпичный горн и фурменный пояс доменной печи (слева-сзади)
    {
      box: [0.44, 0.06, 0.44],
      color: stone,
      pos: [fx, 0.06, fz],
      surface: "stone",
    },
    {
      box: [0.38, 0.2, 0.38],
      color: darkBrick,
      pos: [fx, 0.19, fz],
      surface: "red_brick",
    },
    {
      box: [0.4, 0.022, 0.4],
      color: trim,
      pos: [fx, 0.3, fz],
    },

    // Кольцевой воздухопровод горячего дутья (фурменный рукав) вокруг горна и медные сопла
    {
      cyl: [0.215, 0.215, 0.032, 18],
      color: iron,
      pos: [fx, 0.27, fz],
    },
    ...Array.of(0, 1, 2, 3, 4, 5).map((i) => {
      const a = (i * Math.PI) / 3;
      return {
        cyl: [0.012, 0.016, 0.055, 8],
        color: brass,
        pos: [fx + Math.cos(a) * 0.19, 0.23, fz + Math.sin(a) * 0.19],
        rot: [Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.4],
      };
    }),

    // Четыре вертикальные опорные колонны шахтного каркаса вокруг печи
    ...Array.of(fx - 0.17, fx + 0.17).flatMap((cx) =>
      Array.of(fz - 0.17, fz + 0.17).map((cz) => ({
        box: [0.026, 0.78, 0.026],
        color: iron,
        pos: [cx, 0.68, cz],
      })),
    ),

    // Коническая шахта печи, колошник и засыпной конус Парри
    {
      cyl: [0.165, 0.205, 0.66, 18],
      color: steel,
      pos: [fx, 0.64, fz],
    },
    {
      cyl: [0.135, 0.165, 0.15, 18],
      color: iron,
      pos: [fx, 1.045, fz],
    },
    {
      cyl: [0.145, 0.145, 0.024, 18],
      color: trim,
      pos: [fx, 1.13, fz],
    },
    {
      cone: [0.11, 0.08, 16],
      color: brass,
      pos: [fx, 1.18, fz],
    },

    // Три кольцевые обслуживающие площадки с ограждениями вокруг шахты
    ...Array.of(0.48, 0.74, 1.0).map((py) => ({
      cyl: [0.245, 0.245, 0.02, 18],
      color: iron,
      pos: [fx, py, fz],
    })),

    // Газоотводная труба колошникового газа с пылеуловителем
    {
      cyl: [0.032, 0.036, 0.34, 10],
      color: steel,
      pos: [fx + 0.15, 0.98, fz - 0.04],
      rot: [0, 0, Math.PI / 2 - 0.42],
    },
    {
      cyl: [0.068, 0.068, 0.38, 14],
      color: iron,
      pos: [fx + 0.25, 0.62, fz - 0.12],
    },
    {
      cone: [0.068, 0.12, 14],
      color: steel,
      pos: [fx + 0.25, 0.37, fz - 0.12],
      rot: [Math.PI, 0, 0],
    },

    // 3. Два высоких кирпичных воздухонагревателя Каупера (справа-сзади)
    ...Array.of(0.22, 0.36).flatMap((kx) =>
      Array.of(
        {
          cyl: [0.068, 0.072, 0.76, 14],
          color: brick,
          pos: [kx, 0.41, -0.24],
        },
        {
          cone: [0.068, 0.075, 14],
          color: darkBrick,
          pos: [kx, 0.825, -0.24],
        },
        ...Array.of(0.26, 0.52, 0.74).map((hy) => ({
          cyl: [0.075, 0.075, 0.014, 14],
          color: iron,
          pos: [kx, hy, -0.24],
        })),
      ),
    ),
    // Магистральный трубопровод горячего дутья от кауперов к фурменному рукаву печи
    {
      cyl: [0.028, 0.028, 0.44, 10],
      color: darkBrick,
      pos: [0.08, 0.36, -0.24],
      rot: [0, 0, Math.PI / 2],
    },
    {
      cyl: [0.036, 0.036, 0.016, 10],
      color: brass,
      pos: [0.14, 0.36, -0.24],
      rot: [0, 0, Math.PI / 2],
    },

    // 4. Наклонный скиповый подъёмник шихты с башенным копром (в центре)
    {
      box: [0.54, 0.038, 0.15],
      color: iron,
      pos: [0.04, 0.64, -0.02],
      rot: [0, 0, 0.82],
    },
    // Скиповая вагонетка на мосту с углём и рудой
    {
      box: [0.115, 0.075, 0.105],
      color: steel,
      pos: [0.06, 0.7, -0.02],
      rot: [0, 0, 0.82],
    },
    {
      box: [0.095, 0.03, 0.085],
      color: coalBlack,
      pos: [0.045, 0.73, -0.02],
      rot: [0, 0, 0.82],
    },
    // Копровые стойки наверху наклонного моста
    ...Array.of(-0.08, 0.04).map((dz) => ({
      box: [0.024, 0.22, 0.024],
      color: iron,
      pos: [-0.07, 1.12, dz],
    })),

    // 5. Крытый литейный двор (литейный сарай) спереди слева с пылающей чугунной леткой
    {
      box: [0.42, 0.12, 0.032],
      color: fireOrange,
      emissive: fireGold,
      pos: [fx, 0.14, fz + 0.195],
    },
    // Кирпичные столбы и двускатная фальцевая кровля литейного двора
    ...Array.of(-0.38, -0.02).flatMap((dx) =>
      Array.of(0.1, 0.36).map((dz) => ({
        box: [0.034, 0.25, 0.034],
        color: darkBrick,
        pos: [dx, 0.155, dz],
        surface: "red_brick",
      })),
    ),
    {
      roof: [0.44, 0.12, 0.34],
      color: slate,
      pos: [fx, 0.28, 0.22],
      surface: "slate_roof",
    },
    // Вытяжной фонарь на крыше литейного двора
    {
      box: [0.22, 0.038, 0.2],
      color: iron,
      pos: [fx, 0.395, 0.22],
    },

    // Песчаная постель с огненным жёлобом жидкого чугуна и штабелем чугунных чушек
    {
      box: [0.055, 0.018, 0.24],
      color: fireOrange,
      emissive: fireGold,
      pos: [fx, 0.042, 0.21],
    },
    ...Array.of(0.18, 0.28).map((rz) => ({
      box: [0.24, 0.014, 0.028],
      color: fireOrange,
      emissive: fireGold,
      pos: [fx, 0.04, rz],
    })),

    // 6. Узкоколейный путь и передвижной ковш-чугуновоз с расплавленным чугуном (справа спереди)
    {
      prefab: "narrowGaugeTrack",
      props: {
        x: 0.24,
        baseY: 0.03,
        zStart: 0.12,
        zEnd: 0.42,
        gauge: 0.13,
      },
    },
    {
      box: [0.18, 0.032, 0.22],
      color: iron,
      pos: [0.24, 0.075, 0.28],
    },
    {
      cyl: [0.088, 0.068, 0.13, 14],
      color: steel,
      pos: [0.24, 0.155, 0.28],
    },
    {
      cyl: [0.078, 0.078, 0.014, 14],
      color: fireOrange,
      emissive: fireGold,
      pos: [0.24, 0.222, 0.28],
    },
    // Штабель готовых чугунных чушек у края двора
    {
      box: [0.14, 0.055, 0.14],
      color: castIron,
      pos: [0.05, 0.058, 0.35],
    },
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация: шкив скипового подъёмника на копре колошника (ось X)
  const indRotor = new THREE.Group();
  indRotor.position.set(-0.07, 1.18, -0.02);
  const sheaveRim = cyl(0.085, 0.085, 0.02, 16, brass, 0, 0, 0);
  sheaveRim.rotation.z = Math.PI / 2;
  indRotor.add(sheaveRim);
  const sheaveHub = cyl(0.024, 0.024, 0.036, 10, iron, 0, 0, 0);
  sheaveHub.rotation.z = Math.PI / 2;
  indRotor.add(sheaveHub);
  indRotor.add(box(0.02, 0.155, 0.014, steel, 0, 0, 0));
  indRotor.add(box(0.02, 0.014, 0.155, steel, 0, 0, 0));
  m.add(indRotor);

  return { group: m, rotor: indRotor };
}

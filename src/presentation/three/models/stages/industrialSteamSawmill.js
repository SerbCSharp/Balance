import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildIndustrialSteamSawmill() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x475569;
  const trim = 0xcbd5e1;
  const slate = 0x475569;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const brass = 0xd97706;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const logBark = 0x92400e;
  const freshPlank = 0xfef3c7;
  const cutCream = 0xfde68a;

  const hallX = -0.15;
  const hallZ = -0.13;
  const hallW = 0.5;
  const hallD = 0.48;
  const hallFrontZ = hallZ + hallD / 2;
  const hallBackZ = hallZ - hallD / 2;
  const hallLeftX = hallX - hallW / 2;

  const items = Array.of(
    // 1. Двор паровой лесопилки с утоптанной щепой и каменной отмосткой (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: 0x92400e,
      pos: [0, 0.015, 0],
      surface: "soil",
    },

    // 2. Двухэтажный кирпично-чугунный лесопильный цех (слева-сзади)
    {
      prefab: "industrialHall",
      props: {
        w: hallW,
        h: 0.46,
        d: hallD,
        x: hallX,
        y: 0.03,
        z: hallZ,
        plinthH: 0.055,
        baysX: 2,
        wallColor: brick,
        pilasterColor: darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },
    {
      prefab: "clerestoryRoof",
      props: {
        w: hallW + 0.06,
        h: 0.21,
        d: hallD + 0.05,
        x: hallX,
        y: 0.506,
        z: hallZ,
        roofColor: slate,
        monitorColor: iron,
      },
    },

    // Заводские окна пильного и машинного этажей на всех видимых фасадах
    {
      prefab: "industrialWindow",
      props: {
        x: hallX - 0.13,
        y: 0.3,
        z: hallFrontZ + 0.004,
        w: 0.12,
        h: 0.22,
        cols: 3,
        rows: 3,
      },
    },
    ...Array.of(hallX - 0.13, hallX + 0.11).map((wx) => ({
      prefab: "industrialWindow",
      props: {
        x: wx,
        y: 0.32,
        z: hallBackZ - 0.004,
        w: 0.115,
        h: 0.18,
        rotY: Math.PI,
        cols: 3,
        rows: 3,
      },
    })),
    ...Array.of(hallZ - 0.1, hallZ + 0.1).map((wz) => ({
      prefab: "industrialWindow",
      props: {
        x: hallLeftX - 0.004,
        y: 0.32,
        z: wz,
        w: 0.115,
        h: 0.18,
        rotY: -Math.PI / 2,
        cols: 3,
        rows: 3,
      },
    })),

    // Подающий проём на 2-м этаже и наклонный цепной бревнотаск (конвейер брёвен) спереди справа от окна
    {
      box: [0.15, 0.15, 0.024],
      color: 0x090d16,
      pos: [hallX + 0.11, 0.34, hallFrontZ + 0.004],
    },
    {
      box: [0.17, 0.018, 0.032],
      color: trim,
      pos: [hallX + 0.11, 0.422, hallFrontZ + 0.006],
    },
    // Наклонный лоток бревнотаска
    {
      box: [0.12, 0.028, 0.28],
      color: steel,
      pos: [hallX + 0.11, 0.17, hallFrontZ + 0.1],
      rot: [0.68, 0, 0],
      surface: "riveted_iron",
    },
    // Поднимающееся по бревнотаску бревно
    {
      cyl: [0.038, 0.038, 0.24, 10],
      color: logBark,
      pos: [hallX + 0.11, 0.205, hallFrontZ + 0.1],
      rot: [0.68, 0, 0],
    },

    // 3. Паровой котёл с топкой, паропровод в цех и высокая кирпичная труба (справа-сзади)
    {
      prefab: "steamBoiler",
      props: {
        x: 0.22,
        baseY: 0.03,
        z: -0.14,
        length: 0.26,
        radius: 0.084,
        brickColor: brick,
        ironColor: iron,
        brassColor: brass,
      },
    },
    // Паропровод от сухопарника котла в машинное отделение лесопилки
    {
      cyl: [0.02, 0.02, 0.18, 8],
      color: brass,
      pos: [0.14, 0.31, -0.17],
      rot: [0, 0, Math.PI / 2],
    },
    // Высокая кирпичная дымовая труба котельной
    {
      prefab: "industrialChimney",
      props: {
        x: 0.35,
        baseY: 0.03,
        z: -0.28,
        pedestalW: 0.15,
        pedestalH: 0.24,
        shaftH: 0.64,
        rBottom: 0.058,
        rTop: 0.042,
        brickColor: brick,
        darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },

    // 4. Обрезной пильный стол на чугунных станинах (справа спереди)
    {
      box: [0.28, 0.11, 0.34],
      color: steel,
      pos: [0.26, 0.085, 0.21],
      surface: "riveted_iron",
    },
    {
      box: [0.3, 0.016, 0.36],
      color: iron,
      pos: [0.26, 0.145, 0.21],
    },
    // Бревно на лафете обрезного станка
    {
      cyl: [0.052, 0.052, 0.34, 12],
      color: logBark,
      pos: [0.22, 0.2, 0.21],
      rot: [Math.PI / 2, 0, 0],
    },
    {
      cyl: [0.042, 0.042, 0.346, 12],
      color: cutCream,
      pos: [0.22, 0.2, 0.21],
      rot: [Math.PI / 2, 0, 0],
    },

    // 5. Штабель свежераспиленных досок с прокладками (слева спереди) и угольный бункер
    {
      box: [0.38, 0.024, 0.18],
      color: darkWood,
      pos: [-0.21, 0.042, 0.31],
      surface: "wood",
    },
    ...Array.of(0, 1, 2, 3).flatMap((row) => {
      const py = 0.066 + row * 0.035;
      const list = Array.of({
        box: [0.36, 0.022, 0.16],
        color: freshPlank,
        pos: [-0.21, py, 0.31],
        surface: "wood",
      });
      if (row < 3) {
        list.push(
          {
            box: [0.02, 0.012, 0.17],
            color: oakWood,
            pos: [-0.33, py + 0.017, 0.31],
          },
          {
            box: [0.02, 0.012, 0.17],
            color: oakWood,
            pos: [-0.09, py + 0.017, 0.31],
          },
        );
      }
      return list;
    }),

    // Угольный закром для топки парового котла
    {
      prefab: "coalBunker",
      props: {
        x: 0.04,
        baseY: 0.03,
        z: 0.31,
        w: 0.14,
        d: 0.16,
        wallColor: steel,
        coalColor: 0x18181b,
        glossColor: 0x27272a,
      },
    },
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация: большая стальная дисковая пила с латунным фланцем (ось X)
  const rotor = new THREE.Group();
  rotor.position.set(0.285, 0.205, 0.21);
  const sawDisc = cyl(0.115, 0.115, 0.01, 18, trim, 0, 0, 0);
  sawDisc.rotation.z = Math.PI / 2;
  rotor.add(sawDisc);
  const flange = cyl(0.036, 0.036, 0.018, 12, brass, 0, 0, 0);
  flange.rotation.z = Math.PI / 2;
  rotor.add(flange);
  rotor.add(box(0.016, 0.18, 0.016, iron, 0, 0, 0));
  rotor.add(box(0.016, 0.016, 0.18, iron, 0, 0, 0));
  m.add(rotor);

  return { group: m, rotor };
}

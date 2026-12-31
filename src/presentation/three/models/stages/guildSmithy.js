import * as THREE from "three";
import { box, cyl, cone, romanArch } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";
import { buildGrindstone } from "../../prefabs/era1Prefabs.js";
import {
  buildCornerQuoins,
  buildCoppiRoof,
  buildDormerWindow,
  buildEra2Chimney,
  buildGuildSign,
  buildArchedFirebox,
} from "../../prefabs/era2Prefabs.js";

export function buildGuildSmithy() {
  // Архитектура II эпохи (Ренессанс — Городская гильдейская кузница и инструментальная мастерская XVI века)
  const m = new THREE.Group();
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const marbleWhite = 0xf8fafc;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const limePlaster = 0xfef3c7;
  const coppiTile = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const leatherTan = 0x7a5638;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const iron = 0x1e293b;
  const steel = 0x64748b;
  const brass = 0xd97706;
  const coalBlack = 0x1e293b;

  // 1. Булыжная городская площадка кузнечного двора с каменным поребриком
  m.add(box(0.92, 0.03, 0.92, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Каменно-кирпичный корпус гильдейской кузницы с широкой аркой ковочного зала (сзади)
  const bx = -0.06;
  const bz = -0.17;
  const bw = 0.64;
  const bd = 0.42;
  const frontZ = bz + bd / 2;

  m.add(box(bw + 0.04, 0.05, bd + 0.04, darkStone, bx, 0.065, bz));
  m.add(box(bw, 0.27, 0.045, limePlaster, bx, 0.225, bz - bd / 2 + 0.022));
  for (const sx of Array.of(bx - bw / 2 + 0.026, bx + bw / 2 - 0.026)) {
    m.add(box(0.052, 0.27, bd - 0.045, limePlaster, sx, 0.225, bz - 0.0225));
  }

  m.add(
    buildCornerQuoins({
      x: bx,
      z: bz,
      halfW: bw / 2,
      halfD: bd / 2,
      startY: 0.13,
      rows: 3,
      stepY: 0.068,
      longSize: 0.068,
      shortSize: 0.048,
      outset: 0.008,
      color: travertine,
    }),
  );

  // Два широких открытых арочных проёма ковочного и слесарного залов на переднем фасаде
  const leftArchX = bx - 0.145;
  const rightArchX = bx + 0.145;
  for (const px of Array.of(bx - bw / 2 + 0.026, bx, bx + bw / 2 - 0.026)) {
    m.add(box(0.052, 0.27, 0.045, travertine, px, 0.225, frontZ - 0.0225));
  }
  for (const ax of Array.of(leftArchX, rightArchX)) {
    m.add(
      romanArch(
        0.095,
        0.024,
        0.045,
        limePlaster,
        ax,
        0.242,
        frontZ - 0.0225,
        marbleWhite,
      ),
    );
  }

  // Тёмный интерьер в глубине мастерской для контраста и глубины аркады
  m.add(box(bw - 0.11, 0.25, 0.02, 0x1e293b, bx, 0.215, bz - bd / 2 + 0.052));

  // Травертиновый карниз и черепичная кровля coppi со слуховым окном-люкарной и консолями
  m.add(box(bw + 0.05, 0.028, bd + 0.05, travertine, bx, 0.374, bz));
  m.add(
    buildCoppiRoof({
      w: bw + 0.09,
      h: 0.23,
      d: bd + 0.08,
      x: bx,
      y: 0.388,
      z: bz,
      roofColor: coppiTile,
      ridgeColor: coppiDark,
      gableColor: limePlaster,
      consoleColor: darkWood,
      withGable: true,
      consolesZ: bd / 2 + 0.015,
      consoleXs: Array.of(bx - 0.24, bx - 0.08, bx + 0.08, bx + 0.24),
    }),
  );

  m.add(
    buildDormerWindow({
      x: bx + 0.12,
      y: 0.485,
      z: bz + 0.16,
      w: 0.105,
      h: 0.09,
      d: 0.095,
      wallColor: limePlaster,
      roofColor: coppiDark,
      trimColor: travertine,
    }),
  );

  // Цеховая вывеска гильдии кузнецов на кованом кронштейне слева от арки
  m.add(
    buildGuildSign({
      x: bx - bw / 2 - 0.035,
      y: 0.33,
      z: frontZ - 0.01,
      dir: -1,
      ironColor: iron,
      emblemColor: brass,
    }),
  );

  // 3. Кирпичный горн со сводчатой топкой, дутьевыми мехами и высокой трубой
  const fx = bx - 0.15;
  const fz = bz - 0.04;
  m.add(box(0.2, 0.14, 0.2, brick, fx, 0.11, fz));
  m.add(box(0.22, 0.02, 0.22, travertine, fx, 0.19, fz));
  m.add(
    buildArchedFirebox({
      x: fx,
      z: fz + 0.092,
      baseY: 0.198,
      legH: 0.042,
      innerR: 0.038,
      archThick: 0.016,
      depth: 0.034,
      wallColor: brick,
      keystoneColor: travertine,
      pillarColor: brick,
      fireColor: fireOrange,
      fireEmissive: fireGold,
      emissiveIntensity: 0.55,
    }),
  );
  m.add(box(0.19, 0.12, 0.18, darkBrick, fx, 0.33, fz));
  m.add(
    buildEra2Chimney({
      x: fx,
      y: 0.58,
      z: fz,
      w: 0.135,
      h: 0.42,
      brickColor: darkBrick,
      trimColor: travertine,
    }),
  );

  // Клиновидные кожаные меха в правой арке цеха
  m.add(box(0.14, 0.045, 0.12, oakWood, bx + 0.12, 0.12, fz));
  m.add(box(0.12, 0.03, 0.1, leatherTan, bx + 0.12, 0.155, fz));
  m.add(box(0.14, 0.014, 0.12, darkWood, bx + 0.12, 0.175, fz));

  // 4. Ренессансная двурогая наковальня на окованной дубовой колоде перед левой аркой
  const ax = -0.2;
  const az = 0.16;
  m.add(cyl(0.072, 0.08, 0.125, 10, oakWood, ax, 0.102, az));
  for (const hy of Array.of(0.068, 0.138)) {
    m.add(cyl(0.076, 0.076, 0.012, 10, iron, ax, hy, az));
  }
  m.add(box(0.1, 0.022, 0.07, iron, ax, 0.175, az));
  m.add(box(0.064, 0.034, 0.046, steel, ax, 0.203, az));
  m.add(box(0.14, 0.032, 0.054, iron, ax, 0.236, az));
  const horn = cone(0.024, 0.068, 10, steel, ax + 0.095, 0.236, az);
  horn.rotation.z = -Math.PI / 2;
  m.add(horn);
  m.add(box(0.08, 0.011, 0.02, fireOrange, ax - 0.01, 0.258, az, fireGold));
  m.add(box(0.078, 0.01, 0.01, darkWood, ax - 0.02, 0.259, az + 0.018));
  m.add(box(0.02, 0.018, 0.032, iron, ax + 0.01, 0.263, az + 0.018));

  // Закалочная дубовая кадка с водой и ларь с древесным углём слева спереди
  m.add(
    buildBlueprintGroup(
      Array.of({
        prefab: "barrel",
        props: {
          x: -0.35,
          baseY: 0.04,
          z: 0.16,
          radius: 0.048,
          height: 0.115,
          woodColor: oakWood,
          fillColor: 0x0284c7,
        },
      }),
    ),
  );

  m.add(box(0.16, 0.07, 0.13, oakWood, -0.33, 0.075, 0.32));
  m.add(box(0.135, 0.035, 0.105, coalBlack, -0.33, 0.115, 0.32));

  // 5. Ренессансный слесарный верстак с коваными стуловыми тисками и стойкой инструментов
  const bxBench = 0.05;
  const bzBench = 0.29;
  m.add(box(0.24, 0.085, 0.14, oakWood, bxBench, 0.082, bzBench));
  m.add(box(0.26, 0.018, 0.16, darkWood, bxBench, 0.132, bzBench));

  const viseX = bxBench - 0.095;
  const viseZ = bzBench + 0.078;
  m.add(box(0.018, 0.15, 0.018, iron, viseX, 0.115, viseZ));
  m.add(box(0.036, 0.042, 0.038, steel, viseX, 0.168, viseZ));
  m.add(box(0.052, 0.01, 0.01, brass, viseX + 0.02, 0.152, viseZ + 0.018));

  m.add(box(0.075, 0.01, 0.022, steel, bxBench + 0.02, 0.146, bzBench));
  m.add(box(0.06, 0.014, 0.03, brass, bxBench + 0.085, 0.148, bzBench - 0.02));

  // 6. Живая анимация: точильный круг с ножным педальным приводом (справа спереди)
  const grind = buildGrindstone({
    x: 0.31,
    z: 0.27,
    baseY: 0.04,
    pedestalW: 0.13,
    pedestalH: 0.085,
    pedestalD: 0.09,
    postH: 0.095,
    wheelRadius: 0.072,
    wheelWidth: 0.024,
    axleLen: 0.16,
    axleOffsetX: 0.01,
    crankX: 0.084,
    handleX: 0.107,
    woodColor: oakWood,
    postColor: darkWood,
    stoneColor: travertine,
    handleColor: warmTimber,
  });
  m.add(grind.group);

  const pedal = box(0.11, 0.012, 0.032, warmTimber, 0.33, 0.056, 0.335);
  pedal.rotation.z = -0.14;
  m.add(pedal);
  m.add(box(0.009, 0.14, 0.009, iron, 0.394, 0.135, 0.31));

  // Витринная стойка готовых кованых инструментов гильдии справа
  m.add(box(0.14, 0.018, 0.12, darkWood, 0.33, 0.049, 0.02));
  for (const dz of Array.of(-0.02, 0.06)) {
    m.add(box(0.018, 0.21, 0.018, darkWood, 0.33, 0.155, dz));
  }
  m.add(box(0.016, 0.016, 0.12, darkWood, 0.33, 0.245, 0.02));
  m.add(box(0.008, 0.075, 0.026, steel, 0.33, 0.195, 0.0));
  m.add(box(0.008, 0.068, 0.024, brass, 0.33, 0.198, 0.04));

  return { group: m, rotor: grind.rotor };
}

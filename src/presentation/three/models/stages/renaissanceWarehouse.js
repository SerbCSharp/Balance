import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import {
  buildCornerQuoins,
  buildArcadeLoggia,
  buildCoppiRoof,
  buildSteppedGable,
  buildRenaissanceDoor,
} from "../../prefabs/era2Prefabs.js";

export function buildRenaissanceWarehouse() {
  // Архитектура II эпохи (Ренессанс — Монументальный трёхъярусный купеческий пакгауз Fondaco выше бюргерского дома)
  const m = new THREE.Group();
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const marbleWhite = 0xf8fafc;
  const limePlaster = 0xfef3c7;
  const warmStucco = 0xfde68a;
  const terracotta = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const linenSack = 0xf8fafc;
  const crimsonCloth = 0xb91c1c;
  const cobaltCloth = 0x1d4ed8;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // Глухой складской ставень/люк с каменным наличником и коваными петлями
  const addWarehouseHatch = (x, y, z, w, h, rotY = 0) => {
    const hatch = new THREE.Group();
    hatch.position.set(x, y, z);
    hatch.rotation.y = rotY;
    hatch.add(box(w + 0.024, h + 0.024, 0.018, travertine, 0, 0, 0));
    hatch.add(box(w, h, 0.022, darkWood, 0, 0, 0.002));
    hatch.add(box(w - 0.014, h - 0.014, 0.024, oakWood, 0, 0, 0.004));
    hatch.add(box(0.006, h - 0.014, 0.026, darkWood, 0, 0, 0.005));
    for (const hy of Array.of(-h * 0.26, h * 0.26)) {
      hatch.add(box(w - 0.018, 0.009, 0.028, iron, 0, hy, 0.006));
    }
    m.add(hatch);
  };

  // 1. Булыжная торговая площадка с поребриком
  m.add(box(0.92, 0.03, 0.92, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Монументальный главный корпус пакгауза (крупнее и выше бюргерского дома)
  const hx = -0.1;
  const hz = -0.09;
  const hw = 0.6;
  const hd = 0.58;
  const frontZ = hz + hd / 2;

  // Каменный цоколь и высокий 1-й этаж приёмки товаров (y = 0.04..0.41)
  m.add(box(hw + 0.04, 0.06, hd + 0.04, darkStone, hx, 0.07, hz));
  m.add(box(hw, 0.31, hd, limePlaster, hx, 0.255, hz));

  m.add(
    buildCornerQuoins({
      x: hx,
      z: hz,
      halfW: hw / 2,
      halfD: hd / 2,
      startY: 0.145,
      rows: 4,
      stepY: 0.068,
      longSize: 0.072,
      shortSize: 0.05,
      outset: 0.006,
      color: travertine,
    }),
  );

  // Широкие складские ворота спереди и окно приказчика со ставнями
  m.add(
    buildRenaissanceDoor({
      x: hx - 0.11,
      y: 0.215,
      z: frontZ,
      w: 0.185,
      h: 0.23,
      frameColor: darkWood,
      leafColor: oakWood,
      ironColor: iron,
      surroundColor: travertine,
      withPediment: true,
      step: { w: 0.24, h: 0.026, d: 0.07, y: 0.1, z: frontZ + 0.028 },
    }),
  );
  addWarehouseHatch(hx + 0.15, 0.235, frontZ + 0.004, 0.078, 0.095, 0);

  // Межэтажный карниз marcapiano и высокий второй складской этаж (y = 0.41..0.72)
  m.add(box(hw + 0.05, 0.03, hd + 0.05, travertine, hx, 0.425, hz));
  m.add(box(hw - 0.02, 0.28, hd - 0.02, warmStucco, hx, 0.58, hz));
  for (const px of Array.of(hx - 0.275, hx + 0.275)) {
    m.add(box(0.03, 0.28, 0.026, travertine, px, 0.58, frontZ - 0.008));
  }

  // Центральный разгрузочный люк 2-го этажа под кран-балкой и боковые ставни
  addWarehouseHatch(hx, 0.58, frontZ - 0.006, 0.125, 0.145, 0);
  for (const wx of Array.of(hx - 0.175, hx + 0.175)) {
    addWarehouseHatch(wx, 0.58, frontZ - 0.006, 0.068, 0.09, 0);
  }
  addWarehouseHatch(hx, 0.58, hz - hd / 2 + 0.006, 0.08, 0.095, Math.PI);

  // Венчающий травертиновый карниз кровли (y = 0.72..0.75)
  m.add(box(hw + 0.05, 0.03, hd + 0.05, travertine, hx, 0.735, hz));

  // 3. Высокая черепичная кровля coppi, стропильные консоли и 3-ярусный ступенчатый щипец с кран-балкой
  m.add(
    buildCoppiRoof({
      w: hw + 0.08,
      h: 0.3,
      d: hd + 0.08,
      x: hx,
      y: 0.75,
      z: hz,
      roofColor: terracotta,
      ridgeColor: coppiDark,
      gableColor: warmStucco,
      withGable: true,
      consolesZ: hd / 2 + 0.015,
      consoleXs: Array.of(hx - 0.22, hx - 0.075, hx + 0.075, hx + 0.22),
    }),
  );

  for (const sideZ of Array.of(1, -1)) {
    const gableZ = hz + sideZ * (hd / 2 + 0.024);
    m.add(
      buildSteppedGable({
        x: hx,
        z: gableZ,
        sideZ,
        wallColor: warmStucco,
        trimColor: travertine,
        finialColor: brass,
        tiers: Array.of(
          { w: 0.38, h: 0.115, y: 0.807 },
          { w: 0.25, h: 0.11, y: 0.92 },
          { w: 0.13, h: 0.09, y: 1.02 },
        ),
        obeliskX: 0.15,
        obeliskY: 0.9,
        winY: 0.895,
        winW: 0.064,
        winH: 0.074,
        withCraneBeam: true,
      }),
    );
    addWarehouseHatch(
      hx,
      0.895,
      gableZ + sideZ * 0.016,
      0.066,
      0.076,
      sideZ === 1 ? 0 : Math.PI,
    );
  }

  // Трос и подвешенный купеческий тюк на кран-балке щипца
  const craneZ = frontZ + 0.068;
  m.add(cyl(0.004, 0.004, 0.28, 6, iron, hx, 0.86, craneZ));
  m.add(box(0.092, 0.082, 0.092, crimsonCloth, hx, 0.695, craneZ));
  m.add(box(0.098, 0.011, 0.098, darkWood, hx, 0.695, craneZ));

  // 4. Правая крытая арочная лоджия-галерея разгрузки с черепичной кровлей и двумя торцевыми устоями
  const lx = 0.29;
  const lz = -0.08;
  const lw = 0.19;
  const ld = 0.52;

  m.add(box(lw + 0.02, 0.055, ld + 0.02, darkStone, lx, 0.068, lz));
  for (const endZ of Array.of(lz - ld / 2 + 0.018, lz + ld / 2 - 0.018)) {
    m.add(box(lw, 0.27, 0.036, limePlaster, lx, 0.23, endZ));
  }

  const loggiaGroup = buildArcadeLoggia({
    colXs: Array.of(
      lz - ld / 2 + 0.025,
      lz - ld / 6,
      lz + ld / 6,
      lz + ld / 2 - 0.025,
    ),
    baseY: 0.095,
    archY: 0.275,
    colHeight: 0.18,
    z: 0,
    wallColor: limePlaster,
    columnColor: marbleWhite,
    trimColor: travertine,
  });
  loggiaGroup.rotation.y = Math.PI / 2;
  loggiaGroup.position.set(lx + lw / 2 - 0.016, 0, 2 * lz);
  m.add(loggiaGroup);

  m.add(box(lw + 0.02, 0.024, ld + 0.02, travertine, lx, 0.375, lz));
  m.add(
    buildCoppiRoof({
      w: lw + 0.04,
      h: 0.125,
      d: ld + 0.04,
      x: lx,
      y: 0.387,
      z: lz,
      roofColor: coppiDark,
      ridgeColor: darkWood,
      gableColor: limePlaster,
      withGable: true,
    }),
  );

  // Товары под сводами лоджии: дубовые бочки
  for (const bz of Array.of(lz - 0.13, lz + 0.02)) {
    m.add(cyl(0.036, 0.032, 0.095, 10, oakWood, lx - 0.01, 0.142, bz));
    m.add(cyl(0.038, 0.038, 0.01, 10, iron, lx - 0.01, 0.12, bz));
    m.add(cyl(0.038, 0.038, 0.01, 10, iron, lx - 0.01, 0.165, bz));
  }

  // 5. Купеческий двор: штабель товаров на поддоне и мешки
  m.add(box(0.28, 0.018, 0.16, darkWood, 0.22, 0.049, 0.31));
  m.add(box(0.11, 0.075, 0.11, warmTimber, 0.16, 0.095, 0.31));
  m.add(box(0.11, 0.075, 0.11, cobaltCloth, 0.28, 0.095, 0.31));
  m.add(box(0.1, 0.065, 0.1, linenSack, 0.22, 0.165, 0.31));

  for (const [sx, sz, h] of Array.of(
    Array.of(-0.33, 0.3, 0.105),
    Array.of(-0.25, 0.33, 0.095),
  )) {
    m.add(cyl(0.036, 0.042, h, 8, linenSack, sx, 0.04 + h * 0.5, sz));
    m.add(cyl(0.039, 0.039, 0.01, 8, oakWood, sx, 0.04 + h * 0.72, sz));
  }

  return { group: m, rotor: null };
}

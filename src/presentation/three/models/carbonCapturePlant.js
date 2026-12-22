import * as THREE from "three";
import { box, cyl } from "../meshPrimitives.js";

export function buildCarbonCapturePlant(g) {
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const ecoTeal = 0x14b8a6;
  const darkTeal = 0x0f766e;
  const steel = 0x334155;
  const darkCore = 0x0f172a;
  const carbonBlack = 0x18181b;

  // 1. Бетонная площадка станции захвата CO2 (верх на y = 0.03)
  g.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Каркас модульного блока прямого захвата воздуха (DAC) слева-сзади (z = -0.36..+0.06)
  g.add(box(0.54, 0.04, 0.42, steel, -0.15, 0.05, -0.15));
  g.add(box(0.54, 0.36, 0.34, wallWhite, -0.15, 0.25, -0.19));
  g.add(box(0.56, 0.04, 0.44, ecoTeal, -0.15, 0.45, -0.15, darkTeal));
  g.add(box(0.52, 0.03, 0.4, steel, -0.15, 0.485, -0.15));

  // Вертикальные стойки и перемычка рамы коллекторов спереди (z = 0.05)
  for (const sx of Array.of(-0.405, -0.15, 0.105)) {
    g.add(box(0.03, 0.38, 0.03, steel, sx, 0.25, 0.05));
  }
  g.add(box(0.54, 0.025, 0.03, steel, -0.15, 0.25, 0.05));

  // 3. Батарея из 4 модульных вентиляторов DAC с вынесенными лопастями (z = 0.088)
  const rotor = new THREE.Group();
  rotor.position.set(-0.15, 0.25, 0.088);
  const subRotors = Array.of();

  const fanOffsets = Array.of(
    Array.of(-0.13, 0.095),
    Array.of(0.13, 0.095),
    Array.of(-0.13, -0.095),
    Array.of(0.13, -0.095),
  );

  for (const [dx, dy] of fanOffsets) {
    const cx = -0.15 + dx;
    const cy = 0.25 + dy;

    // Обечайка вентилятора (z = 0.052..0.076)
    const shroud = cyl(0.078, 0.078, 0.024, 16, steel, cx, cy, 0.064);
    shroud.rotation.x = Math.PI / 2;
    g.add(shroud);

    // Глубокая шахта воздуховода (z = 0.050..0.072 — строго позади лопастей)
    const duct = cyl(0.066, 0.066, 0.022, 16, darkCore, cx, cy, 0.061);
    duct.rotation.x = Math.PI / 2;
    g.add(duct);

    // Вращающаяся крыльчатка перед шахтой (z = 0.088)
    const fan = new THREE.Group();
    fan.position.set(dx, dy, 0);

    const hub = cyl(0.016, 0.016, 0.016, 10, wallWhite, 0, 0, 0);
    hub.rotation.x = Math.PI / 2;
    fan.add(hub);

    fan.add(box(0.118, 0.014, 0.008, ecoTeal, 0, 0, 0, darkTeal));
    fan.add(box(0.014, 0.118, 0.008, ecoTeal, 0, 0, 0, darkTeal));

    rotor.add(fan);
    subRotors.push(fan);
  }
  rotor.userData.subRotors = subRotors;
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "z";

  // 4. Абсорбционная колонна синтеза углерода справа-сзади + газоход
  g.add(cyl(0.105, 0.115, 0.62, 18, wallWhite, 0.29, 0.34, -0.15));
  g.add(cyl(0.118, 0.118, 0.032, 18, ecoTeal, 0.29, 0.52, -0.15, darkTeal));
  g.add(cyl(0.118, 0.118, 0.024, 18, steel, 0.29, 0.24, -0.15));
  g.add(cyl(0.045, 0.105, 0.07, 18, steel, 0.29, 0.685, -0.15));

  const ductPipe = cyl(0.022, 0.022, 0.22, 10, steel, 0.16, 0.38, -0.15);
  ductPipe.rotation.z = Math.PI / 2;
  g.add(ductPipe);

  // 5. Брикеты синтезированного атмосферного углерода на поддоне (спереди)
  g.add(box(0.56, 0.035, 0.22, steel, 0, 0.0475, 0.29));
  for (const bx of Array.of(-0.18, 0, 0.18)) {
    g.add(box(0.13, 0.085, 0.14, carbonBlack, bx, 0.1075, 0.29));
    g.add(box(0.136, 0.016, 0.146, ecoTeal, bx, 0.115, 0.29, darkTeal));
  }

  return 0.76;
}

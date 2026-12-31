import * as THREE from "three";
import { box, cyl, cone } from "../../meshPrimitives.js";

export function buildFraschSulfurComplex() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const sulfurBright = 0xfacc15;
  const sulfurDeep = 0xeab308;
  const amberGlow = 0xf59e0b;

  // 1. Многоуровневая бетонная площадка комплекса подземной выплавки серы
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Слева-сзади: ступенчатый теплообменный энергоблок перегрева воды (метод Фраша)
  m.add(box(0.32, 0.32, 0.42, wallWhite, -0.25, 0.2, -0.18));
  m.add(box(0.34, 0.036, 0.44, sulfurBright, -0.25, 0.37, -0.18, amberGlow));
  for (const rz of Array.of(-0.31, -0.2, -0.09)) {
    m.add(box(0.022, 0.24, 0.026, steel, -0.422, 0.19, rz));
  }
  m.add(box(0.2, 0.12, 0.024, 0xbae6fd, -0.25, 0.22, 0.035, 0x38bdf8));

  const boiler = cyl(0.062, 0.062, 0.28, 14, deckSlab, -0.25, 0.445, -0.18);
  boiler.rotation.x = Math.PI / 2;
  m.add(boiler);
  const boilerBand = cyl(
    0.066,
    0.066,
    0.03,
    14,
    sulfurBright,
    -0.25,
    0.445,
    -0.18,
  );
  boilerBand.rotation.x = Math.PI / 2;
  m.add(boilerBand);

  // 3. По центру-сзади: две буровые скважинные вышки Фраша с ажурными порталами
  for (const [wx, wz] of Array.of(
    Array.of(0.04, -0.26),
    Array.of(0.04, -0.04),
  )) {
    m.add(box(0.18, 0.045, 0.18, steel, wx, 0.062, wz));
    for (const [lx, lz] of Array.of(
      Array.of(-0.065, -0.065),
      Array.of(0.065, -0.065),
      Array.of(-0.065, 0.065),
      Array.of(0.065, 0.065),
    )) {
      m.add(box(0.02, 0.44, 0.02, steel, wx + lx, 0.3, wz + lz));
    }
    m.add(box(0.17, 0.024, 0.17, deckSlab, wx, 0.52, wz));
    m.add(cyl(0.036, 0.044, 0.56, 14, darkIron, wx, 0.34, wz));
    m.add(cyl(0.048, 0.048, 0.04, 14, sulfurBright, wx, 0.44, wz, amberGlow));
  }

  const steamHeader = cyl(0.018, 0.018, 0.24, 10, steel, -0.08, 0.42, -0.15);
  steamHeader.rotation.z = Math.PI / 2;
  m.add(steamHeader);

  const sulfurLine = cyl(0.02, 0.02, 0.34, 10, sulfurDeep, 0.19, 0.46, -0.15);
  sulfurLine.rotation.z = Math.PI / 2;
  m.add(sulfurLine);

  // 4. Справа-сзади: колонна дегазации и высокий силос гранулированной серы с мостиком
  m.add(cyl(0.075, 0.085, 0.46, 16, steel, 0.34, 0.27, -0.28));
  m.add(
    cyl(0.088, 0.088, 0.026, 16, sulfurBright, 0.34, 0.42, -0.28, amberGlow),
  );
  m.add(cyl(0.095, 0.095, 0.58, 18, wallWhite, 0.34, 0.33, -0.04));
  m.add(cone(0.106, 0.11, 18, sulfurBright, 0.34, 0.675, -0.04));
  m.add(
    cyl(0.099, 0.099, 0.024, 18, sulfurBright, 0.34, 0.5, -0.04, amberGlow),
  );

  // 5. Слева спереди: вращающийся роторный барабанный гранулятор / кристаллизатор
  m.add(box(0.32, 0.05, 0.24, steel, -0.23, 0.065, 0.27));
  for (const dz of Array.of(0.18, 0.36)) {
    m.add(box(0.24, 0.08, 0.03, darkIron, -0.23, 0.12, dz));
  }
  const modRotor = new THREE.Group();
  modRotor.position.set(-0.23, 0.19, 0.27);
  const drum = cyl(0.088, 0.088, 0.22, 16, wallWhite, 0, 0, 0);
  drum.rotation.x = Math.PI / 2;
  modRotor.add(drum);
  const ring = cyl(0.094, 0.094, 0.032, 16, sulfurBright, 0, 0, 0);
  ring.rotation.x = Math.PI / 2;
  modRotor.add(ring);
  modRotor.add(box(0.15, 0.018, 0.23, darkIron, 0, 0, 0));
  modRotor.add(box(0.018, 0.15, 0.23, darkIron, 0, 0, 0));
  m.add(modRotor);

  // 6. Справа спереди: рампа отгрузки и штабель золотистых слитков очищенной серы
  m.add(box(0.42, 0.045, 0.24, steel, 0.2, 0.062, 0.28));
  for (const [bx, by, col] of Array.of(
    Array.of(0.09, 0.115, sulfurBright),
    Array.of(0.25, 0.115, sulfurDeep),
    Array.of(0.17, 0.175, 0xfef08a),
  )) {
    m.add(box(0.13, 0.055, 0.16, col, bx, by, 0.28));
  }

  return { group: m, rotor: modRotor };
}

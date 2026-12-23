import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalSulfurMine() {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const plank = 0x92400e;
  const rockDark = 0x57534e;
  const rockMid = 0x78716c;
  const sulfurBright = 0xfacc15;
  const sulfurDeep = 0xeab308;
  const sulfurPale = 0xfef08a;

  m.add(box(0.88, 0.03, 0.88, rockMid, 0, 0.015, 0));

  m.add(box(0.86, 0.44, 0.48, rockDark, 0, 0.23, -0.18));
  m.add(box(0.62, 0.34, 0.36, rockMid, -0.1, 0.54, -0.22));
  m.add(box(0.36, 0.24, 0.26, rockDark, -0.18, 0.78, -0.24));
  m.add(box(0.34, 0.24, 0.28, rockMid, 0.22, 0.48, -0.2));

  m.add(box(0.18, 0.22, 0.055, sulfurDeep, -0.28, 0.21, 0.05));
  m.add(box(0.12, 0.14, 0.06, sulfurBright, -0.26, 0.42, -0.02));
  m.add(box(0.16, 0.2, 0.055, sulfurDeep, 0.3, 0.2, 0.05));
  m.add(box(0.1, 0.12, 0.06, sulfurPale, 0.28, 0.38, -0.03));

  m.add(box(0.085, 0.34, 0.085, oak, 0.24, 0.7, -0.2));
  m.add(box(0.11, 0.025, 0.11, beam, 0.24, 0.88, -0.2));

  m.add(box(0.32, 0.32, 0.16, 0x1e293b, 0.06, 0.18, 0.08));
  m.add(box(0.055, 0.34, 0.16, oak, -0.11, 0.19, 0.11));
  m.add(box(0.055, 0.34, 0.16, oak, 0.23, 0.19, 0.11));
  m.add(box(0.42, 0.06, 0.18, plank, 0.06, 0.37, 0.11));

  const leftStrut = box(0.038, 0.32, 0.038, beam, -0.16, 0.17, 0.15);
  leftStrut.rotation.z = -0.22;
  m.add(leftStrut);

  const rightStrut = box(0.038, 0.32, 0.038, beam, 0.28, 0.17, 0.15);
  rightStrut.rotation.z = 0.22;
  m.add(rightStrut);

  m.add(box(0.048, 0.058, 0.048, 0xfef08a, 0.06, 0.31, 0.15, 0xf59e0b));

  for (let z = 0.16; z <= 0.42; z += 0.065) {
    m.add(box(0.24, 0.015, 0.025, beam, 0.06, 0.032, z));
  }
  m.add(box(0.02, 0.02, 0.34, 0x94a3b8, -0.01, 0.045, 0.27));
  m.add(box(0.02, 0.02, 0.34, 0x94a3b8, 0.13, 0.045, 0.27));

  m.add(box(0.18, 0.12, 0.22, 0x64748b, 0.06, 0.12, 0.31));
  m.add(box(0.2, 0.02, 0.24, 0x475569, 0.06, 0.18, 0.31));
  m.add(box(0.15, 0.05, 0.18, sulfurDeep, 0.06, 0.2, 0.31));
  m.add(box(0.1, 0.04, 0.12, sulfurBright, 0.06, 0.23, 0.31));

  for (const dx of [-0.03, 0.15]) {
    for (const dz of [0.24, 0.38]) {
      const wheel = cyl(0.032, 0.032, 0.02, 8, 0x334155, dx, 0.065, dz);
      wheel.rotation.z = Math.PI / 2;
      m.add(wheel);
    }
  }

  for (const dx of [-0.38, -0.16]) {
    for (const dz of [0.16, 0.38]) {
      m.add(box(0.028, 0.28, 0.028, beam, dx, 0.16, dz));
    }
  }
  m.add(pitchedRoof(0.29, 0.11, 0.28, oak, -0.27, 0.3, 0.27));

  m.add(box(0.16, 0.08, 0.16, sulfurBright, -0.29, 0.065, 0.24));
  m.add(box(0.1, 0.06, 0.1, sulfurPale, -0.29, 0.125, 0.24));

  m.add(cyl(0.046, 0.046, 0.12, 10, oak, -0.19, 0.09, 0.35));
  m.add(cyl(0.038, 0.038, 0.01, 10, sulfurBright, -0.19, 0.152, 0.35));

  return m;
}

function buildModernSulfurMine(g) {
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
  // Боковые радиаторные рёбра и смотровое окно диспетчерской
  for (const rz of [-0.31, -0.2, -0.09]) {
    m.add(box(0.022, 0.24, 0.026, steel, -0.422, 0.19, rz));
  }
  m.add(box(0.2, 0.12, 0.024, 0xbae6fd, -0.25, 0.22, 0.035, 0x38bdf8));

  // Горизонтальный пароводяной ресивер на крыше энергоблока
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
  for (const [wx, wz] of [
    [0.04, -0.26],
    [0.04, -0.04],
  ]) {
    // Опорный ростверк и стальная рама устья скважины
    m.add(box(0.18, 0.045, 0.18, steel, wx, 0.062, wz));
    for (const [lx, lz] of [
      [-0.065, -0.065],
      [0.065, -0.065],
      [-0.065, 0.065],
      [0.065, 0.065],
    ]) {
      m.add(box(0.02, 0.44, 0.02, steel, wx + lx, 0.3, wz + lz));
    }
    // Верхняя площадка обвязки и колонна обсадных труб с золотым клапаном
    m.add(box(0.17, 0.024, 0.17, deckSlab, wx, 0.52, wz));
    m.add(cyl(0.036, 0.044, 0.56, 14, darkIron, wx, 0.34, wz));
    m.add(
      cyl(0.048, 0.048, 0.04, 14, sulfurBright, wx, 0.44, wz, amberGlow),
    );
  }

  // Магистральный паропровод от энергоблока к скважинам и серопровод на сепаратор
  const steamHeader = cyl(0.018, 0.018, 0.24, 10, steel, -0.08, 0.42, -0.15);
  steamHeader.rotation.z = Math.PI / 2;
  m.add(steamHeader);

  const sulfurLine = cyl(
    0.02,
    0.02,
    0.34,
    10,
    sulfurDeep,
    0.19,
    0.46,
    -0.15,
  );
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

  // 5. Слева спереди: вращающийся роторный барабанный гранулятор / кристаллизатор (rotor)
  m.add(box(0.32, 0.05, 0.24, steel, -0.23, 0.065, 0.27));
  for (const dz of [0.18, 0.36]) {
    m.add(box(0.24, 0.08, 0.03, darkIron, -0.23, 0.12, dz));
  }

  const rotor = new THREE.Group();
  rotor.position.set(-0.23, 0.19, 0.27);
  const drum = cyl(0.088, 0.088, 0.22, 16, wallWhite, 0, 0, 0);
  drum.rotation.x = Math.PI / 2;
  rotor.add(drum);
  const ring = cyl(0.094, 0.094, 0.032, 16, sulfurBright, 0, 0, 0);
  ring.rotation.x = Math.PI / 2;
  rotor.add(ring);
  // Лопасти на торце барабана, чтобы вращение было хорошо видно сверху
  rotor.add(box(0.15, 0.018, 0.23, darkIron, 0, 0, 0));
  rotor.add(box(0.018, 0.15, 0.23, darkIron, 0, 0, 0));
  m.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "z";

  // 6. Справа спереди: рампа отгрузки и штабель золотистых слитков очищенной серы
  m.add(box(0.42, 0.045, 0.24, steel, 0.2, 0.062, 0.28));
  for (const [bx, by, col] of [
    [0.09, 0.115, sulfurBright],
    [0.25, 0.115, sulfurDeep],
    [0.17, 0.175, 0xfef08a],
  ]) {
    m.add(box(0.13, 0.055, 0.16, col, bx, by, 0.28));
  }

  return m;
}

export function buildSulfurMine(g) {
  const medieval = buildMedievalSulfurMine();
  const modern = buildModernSulfurMine(g);
  modern.visible = false;

  g.add(medieval, modern);
  g.userData.eraModels = {
    medieval,
    industrial: medieval,
    modern,
  };

  return 0.88;
}

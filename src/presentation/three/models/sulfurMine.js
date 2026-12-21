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

function buildModernSulfurMine() {
  const m = new THREE.Group();
  const rockDark = 0x57534e;
  const rockMid = 0x78716c;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const sulfurBright = 0xfacc15;
  const sulfurDeep = 0xeab308;

  // 1. Бетонно-гравийная площадка промысла подземной выплавки серы
  m.add(box(0.88, 0.03, 0.88, rockMid, 0, 0.015, 0));

  // 2. Серный холм на заднем плане со скважинами Фраша
  m.add(box(0.86, 0.42, 0.44, rockDark, 0, 0.22, -0.2));
  m.add(box(0.58, 0.3, 0.32, rockMid, -0.12, 0.52, -0.24));
  m.add(box(0.18, 0.2, 0.055, sulfurDeep, -0.28, 0.2, 0.03));

  // Две скважинные колонны Фраша с жёлтой обвязкой
  for (const wx of [-0.08, 0.16]) {
    m.add(cyl(0.038, 0.048, 0.38, 12, iron, wx, 0.22, 0.1));
    m.add(cyl(0.046, 0.046, 0.035, 12, sulfurBright, wx, 0.34, 0.1));
  }
  const headerPipe = cyl(0.02, 0.02, 0.42, 8, steel, 0.08, 0.3, 0.1);
  headerPipe.rotation.z = Math.PI / 2;
  m.add(headerPipe);

  // 3. Насосно-компрессорный модуль и стальной силос гранулированной серы (справа)
  m.add(box(0.24, 0.28, 0.28, wallWhite, 0.31, 0.16, -0.06));
  m.add(box(0.26, 0.035, 0.3, sulfurBright, 0.31, 0.31, -0.06));

  m.add(cyl(0.09, 0.09, 0.56, 16, 0xcbd5e1, 0.31, 0.31, 0.24));
  m.add(cone(0.102, 0.1, 16, sulfurBright, 0.31, 0.64, 0.24));

  // 4. Формовочная ванна и золотистые блоки очищенной серы (слева спереди)
  m.add(box(0.42, 0.04, 0.22, steel, -0.16, 0.045, 0.3));
  for (const [sx, sy] of [
    [-0.27, 0.095],
    [-0.13, 0.095],
    [-0.2, 0.155],
  ]) {
    m.add(box(0.11, 0.055, 0.15, sulfurBright, sx, sy, 0.3));
  }

  return m;
}

export function buildSulfurMine(g) {
  const medieval = buildMedievalSulfurMine();
  const modern = buildModernSulfurMine();
  modern.visible = false;

  g.add(medieval, modern);
  g.userData.eraModels = {
    medieval,
    industrial: medieval,
    modern,
  };

  return 0.94;
}

import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../../meshPrimitives.js";

export function buildModernSawmill() {
  const m = new THREE.Group();
  const concrete = 0x78716c;
  const wallWhite = 0xf8fafc;
  const accentGreen = 0x15803d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const zinc = 0xcbd5e1;
  const copper = 0xd97706;
  const logBark = 0x92400e;
  const freshPlank = 0xfef3c7;

  // 1. Бетонно-асфальтовый двор деревообрабатывающего комбината
  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Светлый цех лесопиления с зелёным поясом и шедовой кровлей (слева-сзади)
  m.add(box(0.58, 0.4, 0.5, wallWhite, -0.13, 0.22, -0.12));
  m.add(box(0.6, 0.045, 0.52, accentGreen, -0.13, 0.4, -0.12));
  for (const rz of Array.of(-0.27, -0.12, 0.03)) {
    m.add(pitchedRoof(0.6, 0.12, 0.14, steel, -0.13, 0.425, rz));
  }

  // Окна цеха и ворота подачи брёвен
  m.add(box(0.16, 0.2, 0.026, iron, -0.26, 0.13, 0.135));
  m.add(box(0.18, 0.12, 0.025, 0xbae6fd, -0.02, 0.28, 0.135, 0x38bdf8));

  // 3. Бункер-силос для опилок с циклоном-пылеуловителем и трубопроводом (справа-сзади)
  m.add(cyl(0.095, 0.095, 0.54, 16, zinc, 0.3, 0.3, -0.2));
  m.add(cone(0.108, 0.1, 16, accentGreen, 0.3, 0.62, -0.2));
  const chipPipe = cyl(0.022, 0.022, 0.26, 8, steel, 0.17, 0.48, -0.2);
  chipPipe.rotation.z = Math.PI / 2;
  m.add(chipPipe);

  // 4. Электроподстанция и конвейер подачи брёвен (справа спереди)
  m.add(box(0.18, 0.18, 0.18, steel, 0.31, 0.11, 0.06));
  for (const dz of Array.of(0.01, 0.11)) {
    m.add(cyl(0.014, 0.018, 0.07, 8, copper, 0.31, 0.235, dz));
  }

  // Эстакада с брёвнами на подаче
  m.add(box(0.24, 0.07, 0.24, steel, 0.28, 0.055, 0.3));
  for (const dx of Array.of(0.22, 0.34)) {
    const log = cyl(0.042, 0.042, 0.22, 10, logBark, dx, 0.125, 0.3);
    log.rotation.x = Math.PI / 2;
    m.add(log);
  }

  // 5. Пакеты строганых досок в стяжке (слева спереди)
  m.add(box(0.42, 0.025, 0.18, steel, -0.15, 0.04, 0.31));
  for (let row = 0; row < 4; row++) {
    m.add(box(0.38, 0.024, 0.15, freshPlank, -0.15, 0.065 + row * 0.034, 0.31));
  }
  for (const sx of Array.of(-0.26, -0.04)) {
    m.add(box(0.014, 0.15, 0.16, accentGreen, sx, 0.115, 0.31));
  }

  return m;
}

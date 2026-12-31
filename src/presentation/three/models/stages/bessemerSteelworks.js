import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function addSteelSlabStack(m, brightSteel) {
  m.add(box(0.38, 0.025, 0.18, 0x78350f, -0.18, 0.0425, 0.32));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const bx = -0.3 + col * 0.12;
      const by = 0.072 + row * 0.042;
      m.add(box(0.095, 0.032, 0.15, brightSteel, bx, by, 0.32));
    }
  }
}

export function buildBessemerSteelworks() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brightSteel = 0x94a3b8;
  const trimStone = 0xcbd5e1;
  const brass = 0xd97706;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  // 1. Заводская шлакобетонная площадка (верх y = 0.03)
  m.add(box(0.88, 0.03, 0.88, 0x334155, 0, 0.015, 0));

  // 2. Главный кирпичный корпус воздуходувного и шихтового цеха (x = -0.13, z = -0.1)
  m.add(box(0.58, 0.47, 0.56, brick, -0.13, 0.265, -0.1));
  for (const dx of Array.of(-0.4, -0.13, 0.14)) {
    m.add(box(0.045, 0.485, 0.6, iron, dx, 0.2725, -0.1));
  }
  m.add(pitchedRoof(0.64, 0.26, 0.62, steel, -0.13, 0.5, -0.1));
  m.add(box(0.34, 0.09, 0.16, iron, -0.13, 0.765, -0.1));
  m.add(pitchedRoof(0.38, 0.07, 0.18, brightSteel, -0.13, 0.81, -0.1));

  // Высокие индустриальные окна цеха с перемычками на переднем фасаде (z = 0.185)
  for (const wx of Array.of(-0.265, 0.005)) {
    m.add(box(0.11, 0.22, 0.02, fireGold, wx, 0.3, 0.185, 0xf59e0b));
    m.add(box(0.014, 0.225, 0.026, iron, wx, 0.3, 0.188));
    m.add(box(0.125, 0.022, 0.03, trimStone, wx, 0.418, 0.186));
    m.add(box(0.125, 0.018, 0.03, trimStone, wx, 0.184, 0.186));
  }

  // Чугунные ворота подачи жидкого чугуна и воздуходувный тракт к цапфе конвертера
  m.add(box(0.025, 0.24, 0.18, iron, 0.165, 0.15, -0.12));
  const blastPipe = cyl(0.028, 0.032, 0.14, 10, steel, 0.17, 0.34, -0.12);
  blastPipe.rotation.z = Math.PI / 2;
  m.add(blastPipe);
  const blastFlange = cyl(0.042, 0.042, 0.016, 10, brass, 0.175, 0.34, -0.12);
  blastFlange.rotation.z = Math.PI / 2;
  m.add(blastFlange);

  // Живая анимация: чугунный маховик воздуходувной машины у левой стены цеха (x = -0.435)
  m.add(box(0.045, 0.16, 0.18, darkBrick, -0.43, 0.11, -0.06));
  const indRotor = new THREE.Group();
  indRotor.position.set(-0.445, 0.22, -0.06);
  const flyRim = cyl(0.125, 0.125, 0.024, 18, iron, 0, 0, 0);
  flyRim.rotation.z = Math.PI / 2;
  indRotor.add(flyRim);
  const flyHub = cyl(0.028, 0.028, 0.042, 10, brass, 0, 0, 0);
  flyHub.rotation.z = Math.PI / 2;
  indRotor.add(flyHub);
  indRotor.add(box(0.026, 0.23, 0.02, steel, 0, 0, 0));
  indRotor.add(box(0.026, 0.02, 0.23, steel, 0, 0, 0));
  m.add(indRotor);

  // 3. Грушевидный бессемеровский конвертер на станине с цапфами, пламенем продувки и вытяжным зонтом
  for (const dx of Array.of(0.16, 0.4)) {
    m.add(box(0.036, 0.31, 0.06, iron, dx, 0.185, -0.12));
  }
  const trunnion = cyl(0.024, 0.024, 0.26, 8, brightSteel, 0.28, 0.28, -0.12);
  trunnion.rotation.z = Math.PI / 2;
  m.add(trunnion);

  m.add(cyl(0.11, 0.09, 0.2, 14, iron, 0.28, 0.24, -0.12));
  m.add(cyl(0.065, 0.106, 0.14, 14, steel, 0.28, 0.41, -0.12));
  m.add(cyl(0.075, 0.05, 0.12, 10, fireOrange, 0.28, 0.53, -0.12));
  m.add(cyl(0.045, 0.03, 0.08, 10, fireGold, 0.28, 0.56, -0.12));

  // Вытяжной зонт и дымовая труба конвертера
  m.add(cyl(0.08, 0.15, 0.14, 12, iron, 0.28, 0.72, -0.12));
  m.add(cyl(0.07, 0.08, 0.34, 12, darkBrick, 0.28, 0.94, -0.12));

  // 4. Чугунные изложницы с раскалённой сталью и штабель готовых слябов (спереди)
  for (const dx of Array.of(0.18, 0.32)) {
    m.add(box(0.09, 0.14, 0.09, iron, dx, 0.1, 0.28));
    m.add(box(0.06, 0.026, 0.06, fireOrange, dx, 0.175, 0.28, 0xef4444));
  }

  addSteelSlabStack(m, brightSteel);

  return { group: m, rotor: indRotor };
}

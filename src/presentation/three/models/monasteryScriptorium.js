import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

export function buildMonasteryScriptorium(g) {
  const lightStone = 0xf1f5f9;
  const wallCream = 0xf8fafc;
  const trimStone = 0x94a3b8;
  const darkStone = 0x64748b;
  const royalPurple = 0x7e22ce;
  const deepPurple = 0x581c87;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const goldAccent = 0xf59e0b;
  const iron = 0x1e293b;

  // 1. Мощёный монастырский двор с каменным поребриком
  g.add(box(0.9, 0.03, 0.9, trimStone, 0, 0.015, 0));
  g.add(box(0.84, 0.01, 0.84, 0xcbd5e1, 0, 0.035, 0));

  // 2. Главный каменный зал скриптория (сдвинут правее на hx = 0.11, чтобы башня не перекрывала левое окно)
  const hx = 0.11;
  const hz = -0.11;

  g.add(box(0.7, 0.08, 0.56, trimStone, hx, 0.075, hz));
  g.add(box(0.66, 0.44, 0.52, wallCream, hx, 0.335, hz));
  g.add(box(0.71, 0.035, 0.57, trimStone, hx, 0.555, hz));

  // Ступенчатые контрфорсы с каменными пинаклями по краям и центру фасада
  for (const dx of [-0.19, 0.11, 0.41]) {
    g.add(box(0.05, 0.46, 0.58, trimStone, dx, 0.315, hz));
    g.add(box(0.065, 0.22, 0.61, darkStone, dx, 0.19, hz));
    g.add(cone(0.034, 0.08, 4, trimStone, dx, 0.61, hz + 0.26));
  }

  // Двускатная фиолетовая кровля с коньковым брусом и позолоченным гребнем
  g.add(pitchedRoof(0.74, 0.34, 0.6, royalPurple, hx, 0.572, hz));
  g.add(box(0.038, 0.038, 0.62, darkWood, hx, 0.912, hz));
  g.add(box(0.014, 0.024, 0.54, goldAccent, hx, 0.94, hz));

  // Люкарна (слуховое окно) с полноценной цельной двускатной крышей, вынесенной вперёд над скатом
  const lx = 0.25;
  const lz = 0.155;
  g.add(box(0.125, 0.11, 0.12, wallCream, lx, 0.635, lz));
  g.add(pitchedRoof(0.155, 0.07, 0.145, deepPurple, lx, 0.69, lz));
  g.add(box(0.018, 0.018, 0.155, darkWood, lx, 0.76, lz));
  g.add(box(0.072, 0.072, 0.022, trimStone, lx, 0.635, lz + 0.062));
  g.add(box(0.05, 0.05, 0.026, 0xfef08a, lx, 0.635, lz + 0.065, goldAccent));

  // Два симметричных романских окна-ланцета по бокам от входа (оба полностью открыты!)
  for (const dx of [-0.03, 0.26]) {
    g.add(box(0.11, 0.24, 0.024, trimStone, dx, 0.31, 0.154));
    g.add(box(0.125, 0.022, 0.036, darkStone, dx, 0.185, 0.156));
    g.add(box(0.074, 0.2, 0.028, 0xfef08a, dx, 0.31, 0.158, goldAccent));
    const archTop = cone(0.056, 0.065, 4, trimStone, dx, 0.455, 0.154);
    archTop.rotation.y = Math.PI / 4;
    g.add(archTop);
  }

  // Парные узкие окна-ланцеты на правом торце скриптория
  for (const dz of [-0.17, -0.05]) {
    g.add(box(0.024, 0.23, 0.06, trimStone, 0.442, 0.33, dz));
    g.add(box(0.028, 0.195, 0.038, 0xfef08a, 0.445, 0.33, dz, goldAccent));
  }

  // 3. Многоярусная башня-звонница с угловыми рустами, часами и шпилем (слева-спереди)
  const tx = -0.27;
  const tz = 0.09;

  g.add(box(0.27, 0.55, 0.28, lightStone, tx, 0.31, tz));
  for (const ox of [-0.128, 0.128]) {
    for (const oz of [-0.132, 0.132]) {
      g.add(box(0.03, 0.56, 0.03, trimStone, tx + ox, 0.31, tz + oz));
    }
  }
  g.add(box(0.29, 0.024, 0.3, darkStone, tx, 0.35, tz));
  g.add(box(0.31, 0.036, 0.32, trimStone, tx, 0.585, tz));

  g.add(box(0.065, 0.15, 0.022, trimStone, tx, 0.22, tz + 0.142));
  g.add(box(0.042, 0.125, 0.026, 0xfef08a, tx, 0.22, tz + 0.145, goldAccent));

  // Детализированные башенные часы с ободом и стрелками
  const clockRim = cyl(0.072, 0.072, 0.022, 16, darkStone, tx, 0.47, tz + 0.143);
  clockRim.rotation.x = Math.PI / 2;
  g.add(clockRim);
  const clockFace = cyl(0.06, 0.06, 0.026, 16, 0xfef08a, tx, 0.47, tz + 0.145);
  clockFace.rotation.x = Math.PI / 2;
  g.add(clockFace);
  g.add(box(0.008, 0.042, 0.03, iron, tx, 0.485, tz + 0.147));
  g.add(box(0.034, 0.008, 0.03, iron, tx + 0.014, 0.47, tz + 0.147));

  // Верхний ярус звонницы с угловыми колонками, арками и крупным бронзовым колоколом
  g.add(box(0.23, 0.34, 0.24, wallCream, tx, 0.77, tz));
  for (const ox of [-0.108, 0.108]) {
    for (const oz of [-0.112, 0.112]) {
      g.add(box(0.025, 0.34, 0.025, trimStone, tx + ox, 0.77, tz + oz));
    }
  }
  g.add(box(0.11, 0.17, 0.25, 0x1e293b, tx, 0.78, tz));
  g.add(box(0.24, 0.17, 0.11, 0x1e293b, tx, 0.78, tz));
  g.add(box(0.19, 0.022, 0.022, oakWood, tx, 0.84, tz));
  g.add(cone(0.052, 0.095, 10, goldAccent, tx, 0.785, tz));
  g.add(cyl(0.056, 0.056, 0.014, 10, goldAccent, tx, 0.74, tz));

  // Карниз и крутой шатровый шпиль с вращающимся флюгером (rotor)
  g.add(box(0.28, 0.036, 0.285, trimStone, tx, 0.95, tz));
  const spire = cone(0.21, 0.39, 4, deepPurple, tx, 1.16, tz);
  spire.rotation.y = Math.PI / 4;
  g.add(spire);
  g.add(cyl(0.012, 0.016, 0.11, 8, goldAccent, tx, 1.38, tz));

  const rotor = new THREE.Group();
  rotor.position.set(tx, 1.42, tz);
  rotor.add(box(0.115, 0.044, 0.008, goldAccent, 0.055, 0, 0));
  rotor.add(box(0.012, 0.054, 0.012, iron, 0, 0, 0));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 4. Перспективный каменный портал входа со ступенями по центру фасада (x = 0.11)
  g.add(box(0.21, 0.03, 0.1, darkStone, 0.11, 0.05, 0.21));
  g.add(box(0.18, 0.27, 0.045, trimStone, 0.11, 0.195, 0.165));
  g.add(box(0.13, 0.23, 0.052, darkWood, 0.11, 0.18, 0.168));
  for (const hy of [0.13, 0.22]) {
    g.add(box(0.11, 0.014, 0.056, iron, 0.11, hy, 0.17));
  }
  g.add(pitchedRoof(0.22, 0.095, 0.14, deepPurple, 0.11, 0.33, 0.2));

  // 5. Монастырский клуатр-садик с кипарисом, пюпитром, стопкой фолиантов и фонарём
  g.add(box(0.25, 0.03, 0.22, 0x65a30d, 0.29, 0.05, 0.3));
  g.add(box(0.27, 0.052, 0.024, trimStone, 0.29, 0.06, 0.19));
  g.add(box(0.024, 0.052, 0.23, trimStone, 0.165, 0.06, 0.3));

  g.add(cyl(0.012, 0.015, 0.05, 6, oakWood, 0.37, 0.085, 0.24));
  g.add(cone(0.038, 0.16, 8, 0x15803d, 0.37, 0.17, 0.24));
  g.add(cone(0.028, 0.11, 8, 0x16a34a, 0.37, 0.24, 0.24));

  g.add(box(0.042, 0.14, 0.042, darkWood, 0.27, 0.125, 0.31));
  const lectern = box(0.115, 0.02, 0.082, 0xfef3c7, 0.27, 0.195, 0.31);
  lectern.rotation.x = 0.35;
  g.add(lectern);
  const rubric = box(0.032, 0.022, 0.042, 0xdc2626, 0.255, 0.197, 0.31);
  rubric.rotation.x = 0.35;
  g.add(rubric);

  g.add(cyl(0.03, 0.024, 0.048, 8, darkStone, 0.2, 0.088, 0.25));
  g.add(box(0.16, 0.05, 0.06, trimStone, -0.07, 0.06, 0.33));
  g.add(box(0.055, 0.022, 0.045, 0x991b1b, -0.1, 0.096, 0.33));
  g.add(box(0.05, 0.02, 0.042, 0x1e40af, -0.1, 0.117, 0.33));

  g.add(box(0.024, 0.34, 0.024, darkWood, -0.35, 0.2, 0.32));
  g.add(box(0.075, 0.018, 0.018, iron, -0.32, 0.36, 0.32));
  g.add(box(0.042, 0.052, 0.042, 0xfef08a, -0.29, 0.325, 0.32, goldAccent));

  return 1.48;
}

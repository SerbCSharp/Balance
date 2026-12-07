import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

export function buildMonasteryScriptorium(g) {
  const lightStone = 0xf1f5f9;
  const trimStone = 0x94a3b8;
  const darkStone = 0x64748b;
  const royalPurple = 0x7e22ce;
  const deepPurple = 0x581c87;
  const darkWood = 0x451a03;
  const goldAccent = 0xf59e0b;

  // 1. Мощёный монастырский двор
  g.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));

  // 2. Главный каменный зал скриптория (справа-сзади)
  // Каменный цоколь
  g.add(box(0.76, 0.08, 0.56, trimStone, 0.06, 0.06, -0.1));
  // Светлые каменные стены зала
  g.add(box(0.72, 0.44, 0.52, lightStone, 0.06, 0.32, -0.1));
  // Карниз под крышей
  g.add(box(0.76, 0.035, 0.56, trimStone, 0.06, 0.54, -0.1));

  // Контрфорсы по переднему и заднему фасаду
  for (const dx of [-0.26, 0.06, 0.38]) {
    g.add(box(0.055, 0.46, 0.58, trimStone, dx, 0.3, -0.1));
  }

  // Двускатная фиолетовая кровля + коньковый брус
  g.add(pitchedRoof(0.8, 0.32, 0.6, royalPurple, 0.06, 0.56, -0.1));
  g.add(box(0.035, 0.035, 0.62, darkWood, 0.06, 0.88, -0.1));

  // Слуховое чердачное окно на крыше зала
  g.add(box(0.11, 0.11, 0.14, lightStone, 0.16, 0.67, 0.08));
  g.add(pitchedRoof(0.14, 0.07, 0.16, deepPurple, 0.16, 0.72, 0.08));
  g.add(box(0.06, 0.06, 0.02, 0xfef08a, 0.16, 0.67, 0.155, goldAccent));

  // Высокие светящиеся окна скриптория (нужно много света для переписчиков)
  for (const dx of [-0.1, 0.22]) {
    g.add(box(0.12, 0.24, 0.03, trimStone, dx, 0.31, 0.165));
    g.add(box(0.08, 0.2, 0.035, 0xfef08a, dx, 0.31, 0.17, goldAccent));
  }
  // Боковое окно на правом фронтоне
  g.add(box(0.03, 0.22, 0.12, 0xfef08a, 0.425, 0.32, -0.1, goldAccent));

  // 3. Многоярусная башня-звонница с часами и шатровым шпилем (слева-спереди)
  // Нижний ярус башни
  g.add(box(0.28, 0.54, 0.28, lightStone, -0.26, 0.29, 0.1));
  g.add(box(0.31, 0.035, 0.31, trimStone, -0.26, 0.56, 0.1));

  // Верхний ярус звонницы с арочными проёмами и золотым колоколом
  g.add(box(0.24, 0.34, 0.24, lightStone, -0.26, 0.74, 0.1));
  g.add(box(0.1, 0.16, 0.26, 0x1e293b, -0.26, 0.75, 0.1));
  g.add(box(0.26, 0.16, 0.1, 0x1e293b, -0.26, 0.75, 0.1));
  // Золотой колокол внутри звонницы
  g.add(cone(0.045, 0.08, 8, goldAccent, -0.26, 0.75, 0.1));

  // Башенные часы на переднем фасаде башни
  const clockFace = cyl(0.065, 0.065, 0.025, 12, 0xfef08a, -0.26, 0.45, 0.245);
  clockFace.rotation.x = Math.PI / 2;
  g.add(clockFace);

  // Карниз и крутой шатровый шпиль с золотым навершием
  g.add(box(0.28, 0.035, 0.28, trimStone, -0.26, 0.92, 0.1));
  const spire = cone(0.21, 0.38, 4, deepPurple, -0.26, 1.12, 0.1);
  spire.rotation.y = Math.PI / 4;
  g.add(spire);
  g.add(cyl(0.015, 0.015, 0.1, 6, goldAccent, -0.26, 1.34, 0.1));

  // 4. Парадный вход в скрипторий со ступенями и козырьком
  g.add(box(0.2, 0.04, 0.1, darkStone, 0.06, 0.04, 0.2));
  g.add(box(0.14, 0.24, 0.03, darkWood, 0.06, 0.18, 0.165));
  g.add(pitchedRoof(0.22, 0.09, 0.14, deepPurple, 0.06, 0.32, 0.21));

  // 5. Монастырский садик (клуатровый дворик) с пюпитром и скамьёй (спереди справа)
  g.add(box(0.24, 0.03, 0.2, 0x65a30d, 0.28, 0.035, 0.3));
  g.add(box(0.26, 0.05, 0.025, trimStone, 0.28, 0.045, 0.2));
  g.add(box(0.025, 0.05, 0.22, trimStone, 0.16, 0.045, 0.3));

  // Каменный пюпитр с раскрытым манускриптом в саду
  g.add(box(0.04, 0.14, 0.04, darkWood, 0.28, 0.11, 0.3));
  const lectern = box(0.11, 0.02, 0.08, 0xfef3c7, 0.28, 0.18, 0.3);
  lectern.rotation.x = 0.35;
  g.add(lectern);

  // Каменная скамья переписчика у входа
  g.add(box(0.16, 0.05, 0.06, trimStone, -0.1, 0.05, 0.32));

  return 1.42;
}

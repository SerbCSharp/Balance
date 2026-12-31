import * as THREE from "three";
import { box, cyl, cone } from "../../meshPrimitives.js";

export function buildModernCoalMine() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const accentBlue = 0x0284c7;
  const brightCyan = 0x38bdf8;
  const accentAmber = 0xf59e0b;
  const coalBlack = 0x18181b;
  const coalGloss = 0x27272a;

  // 1. Многоуровневая бетонная площадка шахтного комплекса
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Слева-сзади: ступенчатый углеобогатительный цех с панорамным остеклением
  m.add(box(0.36, 0.36, 0.44, wallWhite, -0.23, 0.22, -0.17));
  m.add(box(0.38, 0.036, 0.46, accentBlue, -0.23, 0.41, -0.17));
  // Верхняя надстройка сушки и сортировки угля
  m.add(box(0.26, 0.16, 0.28, wallWhite, -0.25, 0.51, -0.22));
  m.add(box(0.28, 0.028, 0.3, brightCyan, -0.25, 0.6, -0.22, accentBlue));

  // Окно диспетчерской обогатительной фабрики
  m.add(box(0.24, 0.12, 0.024, 0xbae6fd, -0.23, 0.24, 0.056, brightCyan));

  // 3. По центру-сзади: ажурный стальной надшахтный копёр с открытым вращающимся шкивом!
  m.add(box(0.26, 0.05, 0.26, steel, 0.08, 0.065, -0.16));
  // Герметичный надшахтный портал ствола
  m.add(box(0.22, 0.26, 0.22, darkIron, 0.08, 0.21, -0.16));
  m.add(box(0.24, 0.03, 0.24, deckSlab, 0.08, 0.35, -0.16));

  // Четыре вертикальные колонны копра и верхняя смотровая площадка
  for (const [lx, lz] of Array.of(
    Array.of(-0.02, -0.26),
    Array.of(0.18, -0.26),
    Array.of(-0.02, -0.06),
    Array.of(0.18, -0.06),
  )) {
    m.add(box(0.024, 0.52, 0.024, steel, lx, 0.62, lz));
  }
  // Наклонный стальной укос-подпора копра (идёт к машинному залу справа)
  const backstay = box(0.032, 0.54, 0.032, accentBlue, 0.24, 0.58, -0.16);
  backstay.rotation.z = 0.38;
  m.add(backstay);

  // Верхняя рама копра с открытым проёмом для шкива
  m.add(box(0.26, 0.028, 0.26, steel, 0.08, 0.87, -0.16));

  // Вращающийся направляющий шкив копра (крутится по X, выступает над рамой)
  const modRotor = new THREE.Group();
  modRotor.position.set(0.08, 0.86, -0.16);
  const modRim = cyl(0.125, 0.125, 0.026, 18, accentAmber, 0, 0, 0);
  modRim.rotation.z = Math.PI / 2;
  modRotor.add(modRim);
  const modHub = cyl(0.032, 0.032, 0.05, 12, darkIron, 0, 0, 0);
  modHub.rotation.z = Math.PI / 2;
  modRotor.add(modHub);
  modRotor.add(box(0.036, 0.23, 0.022, brightCyan, 0, 0, 0, accentBlue));
  modRotor.add(box(0.036, 0.022, 0.23, brightCyan, 0, 0, 0, accentBlue));
  m.add(modRotor);

  // Наклонная конвейерная галерея от ствола шахты в обогатительный цех
  const liftGallery = box(0.28, 0.055, 0.11, steel, -0.08, 0.36, -0.16);
  liftGallery.rotation.z = -0.32;
  m.add(liftGallery);

  // 4. Справа-сзади: вентиляция шахты и силос-аккумулятор угля
  m.add(cyl(0.088, 0.088, 0.56, 18, wallWhite, 0.35, 0.32, -0.26));
  m.add(cone(0.098, 0.1, 18, accentBlue, 0.35, 0.65, -0.26));
  m.add(
    cyl(0.092, 0.092, 0.024, 18, brightCyan, 0.35, 0.48, -0.26, accentBlue),
  );

  // Вентиляционно-дегазационная установка с голубым воздуховодом
  m.add(box(0.18, 0.22, 0.22, wallWhite, 0.35, 0.15, 0.0));
  m.add(box(0.2, 0.03, 0.24, accentBlue, 0.35, 0.27, 0.0));
  const ventPipe = cyl(0.022, 0.022, 0.24, 10, brightCyan, 0.24, 0.22, -0.04);
  ventPipe.rotation.z = Math.PI / 2;
  m.add(ventPipe);

  // 5. Слева спереди: аккуратный штабель обогащённого антрацита в бетонном закроме
  m.add(box(0.32, 0.06, 0.24, steel, -0.24, 0.07, 0.27));
  m.add(box(0.26, 0.07, 0.18, coalBlack, -0.24, 0.13, 0.27));
  m.add(box(0.17, 0.055, 0.12, coalGloss, -0.24, 0.185, 0.27));

  // 6. Справа спереди: конвейер погрузки и бункер выдачи угля
  const outConveyor = box(0.1, 0.045, 0.32, steel, 0.14, 0.16, 0.12);
  outConveyor.rotation.x = 0.32;
  m.add(outConveyor);

  m.add(box(0.38, 0.05, 0.24, steel, 0.2, 0.065, 0.28));
  m.add(box(0.28, 0.09, 0.18, darkIron, 0.2, 0.13, 0.28));
  m.add(box(0.22, 0.04, 0.14, coalBlack, 0.2, 0.19, 0.28));

  return { group: m, rotor: modRotor };
}

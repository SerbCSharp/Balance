import * as THREE from "three";
import { box, cyl, getGlassDomeMaterial } from "../../meshPrimitives.js";

export function buildSyntheticPolymerPlant() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const ecoTeal = 0x14b8a6;
  const darkTeal = 0x0f766e;
  const emerald = 0x10b981;
  const steel = 0x334155;
  const darkIron = 0x1e293b;

  // 1. Многоуровневая бетонная плита комбината синтетических полимеров
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Слева-сзади: каскад из 3 прозрачных био-реакторов полимеризации разной высоты
  m.add(box(0.46, 0.05, 0.44, steel, -0.17, 0.065, -0.17));
  const glassMat = getGlassDomeMaterial(0x99f6e4, darkTeal);

  for (const [rx, rz, h] of Array.of(
    Array.of(-0.29, -0.27, 0.56),
    Array.of(-0.07, -0.27, 0.46),
    Array.of(-0.18, -0.06, 0.38),
  )) {
    m.add(cyl(0.062, 0.068, 0.04, 16, steel, rx, 0.11, rz));
    m.add(cyl(0.066, 0.066, 0.035, 16, wallWhite, rx, 0.09 + h, rz));
    m.add(cyl(0.07, 0.07, 0.02, 16, ecoTeal, rx, 0.112 + h, rz, darkTeal));
    m.add(
      cyl(
        0.024,
        0.024,
        h - 0.06,
        10,
        ecoTeal,
        rx,
        0.09 + h * 0.5,
        rz,
        darkTeal,
      ),
    );

    const vessel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.056, 0.056, h - 0.04, 16),
      glassMat,
    );
    vessel.position.set(rx, 0.09 + h * 0.5, rz);
    m.add(vessel);
  }

  // Верхняя стальная галерея-мостик с трубопроводом над реакторами
  m.add(box(0.42, 0.028, 0.34, steel, -0.18, 0.48, -0.17));
  const polyHeader = cyl(0.018, 0.018, 0.38, 10, ecoTeal, -0.02, 0.34, -0.17);
  polyHeader.rotation.z = Math.PI / 2;
  m.add(polyHeader);

  // 3. Справа-сзади: низкий стеклянный павильон синтеза и складской бункер
  m.add(box(0.32, 0.28, 0.44, wallWhite, 0.25, 0.18, -0.17));
  m.add(box(0.34, 0.032, 0.46, emerald, 0.25, 0.33, -0.17, darkTeal));
  m.add(box(0.22, 0.14, 0.024, 0xbae6fd, 0.25, 0.19, 0.055, 0x38bdf8));

  // Конический дозатор полимерной крошки на крыше павильона
  m.add(cyl(0.09, 0.04, 0.14, 16, steel, 0.25, 0.42, -0.17));
  m.add(cyl(0.095, 0.095, 0.024, 16, ecoTeal, 0.25, 0.49, -0.17, darkTeal));

  // 4. Слева спереди: вращающийся экструдер-гранулятор полимерной нити (rotor)
  m.add(box(0.34, 0.05, 0.24, steel, -0.22, 0.065, 0.27));
  for (const dz of Array.of(0.18, 0.36)) {
    m.add(box(0.24, 0.08, 0.03, darkIron, -0.22, 0.12, dz));
  }
  const rotor = new THREE.Group();
  rotor.position.set(-0.22, 0.185, 0.27);
  const drum = cyl(0.082, 0.082, 0.2, 16, wallWhite, 0, 0, 0);
  drum.rotation.x = Math.PI / 2;
  rotor.add(drum);
  const ring = cyl(0.088, 0.088, 0.03, 16, ecoTeal, 0, 0, 0, darkTeal);
  ring.rotation.x = Math.PI / 2;
  rotor.add(ring);
  rotor.add(box(0.14, 0.016, 0.21, darkIron, 0, 0, 0));
  rotor.add(box(0.016, 0.14, 0.21, darkIron, 0, 0, 0));
  m.add(rotor);

  // 5. Справа спереди: паллеты с гранулированными полимерами в бирюзовых контейнерах
  m.add(box(0.42, 0.045, 0.24, steel, 0.19, 0.062, 0.28));
  for (const [bx, by, col] of Array.of(
    Array.of(0.08, 0.115, wallWhite),
    Array.of(0.24, 0.115, ecoTeal),
    Array.of(0.16, 0.175, 0x99f6e4),
  )) {
    m.add(box(0.13, 0.055, 0.16, col, bx, by, 0.28));
  }

  return { group: m, rotor };
}

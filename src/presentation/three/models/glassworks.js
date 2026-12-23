import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, getGlassDomeMaterial } from "../meshPrimitives.js";

function buildMedievalGlassworks() {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const trim = 0x64748b;

  // 1. Каменный двор стеклодувов
  m.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));

  // 2. Цех с фахверковой обвязкой и голубой черепицей (слева-сзади)
  m.add(box(0.54, 0.07, 0.48, trim, -0.14, 0.055, -0.12));
  m.add(box(0.5, 0.32, 0.44, 0xf1f5f9, -0.14, 0.25, -0.12));
  m.add(box(0.52, 0.03, 0.46, beam, -0.14, 0.4, -0.12));
  for (const dx of Array.of(-0.38, 0.1)) {
    for (const dz of Array.of(-0.33, 0.09)) {
      m.add(box(0.032, 0.33, 0.032, beam, dx, 0.25, dz));
    }
  }
  m.add(pitchedRoof(0.58, 0.26, 0.52, 0x0284c7, -0.14, 0.41, -0.12));
  m.add(box(0.032, 0.032, 0.54, beam, -0.14, 0.67, -0.12));
  m.add(box(0.11, 0.21, 0.025, oak, -0.24, 0.19, 0.105));
  m.add(box(0.1, 0.1, 0.025, 0xbae6fd, -0.02, 0.29, 0.105, 0x38bdf8));

  // 3. Конусная стекловаренная печь (справа-сзади)
  m.add(cyl(0.18, 0.22, 0.24, 14, brick, 0.26, 0.15, -0.14));
  m.add(cyl(0.095, 0.18, 0.46, 14, darkBrick, 0.26, 0.5, -0.14));
  m.add(cyl(0.11, 0.095, 0.14, 14, brick, 0.26, 0.8, -0.14));
  m.add(cyl(0.19, 0.195, 0.025, 14, 0x334155, 0.26, 0.27, -0.14));

  // Яркое рабочее окно тигля
  m.add(box(0.13, 0.1, 0.045, 0xf97316, 0.26, 0.17, 0.06, 0xef4444));
  m.add(box(0.08, 0.06, 0.05, 0xfef08a, 0.26, 0.16, 0.065, 0xf59e0b));

  // 4. Низкая печь отжига (лер) справа спереди
  m.add(box(0.24, 0.18, 0.22, brick, 0.27, 0.12, 0.26));
  m.add(box(0.26, 0.03, 0.24, trim, 0.27, 0.22, 0.26));
  m.add(box(0.12, 0.07, 0.025, 0xf97316, 0.27, 0.12, 0.375, 0xef4444));

  // 5. Ящик с белым кварцевым песком и выдувная трубка на козлах
  m.add(box(0.2, 0.09, 0.16, oak, 0.02, 0.075, 0.28));
  m.add(box(0.16, 0.05, 0.12, 0xfef9c3, 0.02, 0.125, 0.28));

  const pipe = cyl(0.01, 0.012, 0.26, 6, 0xcbd5e1, 0.04, 0.17, 0.15);
  pipe.rotation.z = Math.PI / 2 - 0.15;
  m.add(pipe);
  m.add(box(0.035, 0.035, 0.035, 0xf97316, 0.16, 0.15, 0.15, 0xef4444));

  // 6. Деревянная пирамида с листами оконного стекла (слева спереди)
  m.add(box(0.26, 0.03, 0.2, oak, -0.25, 0.045, 0.3));
  m.add(box(0.03, 0.24, 0.03, beam, -0.25, 0.17, 0.3));
  for (const [dz, rot] of Array.of(Array.of(0.24, 0.2), Array.of(0.36, -0.2))) {
    const pane = box(0.2, 0.21, 0.016, 0xbae6fd, -0.25, 0.17, dz, 0x38bdf8);
    pane.rotation.x = rot;
    m.add(pane);
  }

  return m;
}

function buildIndustrialGlassworks() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const oak = 0x78350f;
  const coalBlack = 0x18181b;

  // 1. Индустриальный мощёный двор стеклозавода
  m.add(box(0.88, 0.03, 0.88, 0x64748b, 0, 0.015, 0));

  // 2. Кирпичный формовочный и отжиговый цех (слева-сзади)
  m.add(box(0.52, 0.38, 0.5, brick, -0.17, 0.21, -0.11));
  for (const dx of Array.of(-0.415, -0.17, 0.075)) {
    m.add(box(0.04, 0.4, 0.53, darkBrick, dx, 0.21, -0.11));
  }
  m.add(pitchedRoof(0.56, 0.2, 0.54, steel, -0.17, 0.4, -0.11));
  m.add(box(0.26, 0.06, 0.14, iron, -0.17, 0.6, -0.11));
  m.add(pitchedRoof(0.3, 0.05, 0.16, stone, -0.17, 0.63, -0.11));

  m.add(box(0.14, 0.22, 0.025, iron, -0.28, 0.14, 0.145));
  m.add(box(0.14, 0.13, 0.025, 0xbae6fd, -0.05, 0.26, 0.145, 0x38bdf8));

  // 3. Мощная угольная стекловаренная башня-конус
  m.add(cyl(0.24, 0.27, 0.24, 16, darkBrick, 0.22, 0.14, -0.13));
  m.add(cyl(0.11, 0.24, 0.68, 16, brick, 0.22, 0.6, -0.13));
  m.add(cyl(0.13, 0.11, 0.16, 16, darkBrick, 0.22, 1.02, -0.13));

  for (const [ry, rad] of Array.of(
    Array.of(0.26, 0.245),
    Array.of(0.52, 0.195),
    Array.of(0.78, 0.145),
  )) {
    m.add(cyl(rad, rad, 0.024, 16, iron, 0.22, ry, -0.13));
  }

  m.add(box(0.16, 0.12, 0.05, 0xf97316, 0.22, 0.15, 0.11, 0xef4444));
  m.add(box(0.1, 0.07, 0.055, 0xfef08a, 0.22, 0.14, 0.115, 0xf59e0b));

  // 4. Бункер с каменным углём и закром кварцевого песка
  m.add(box(0.26, 0.09, 0.2, steel, 0.27, 0.065, 0.29));
  m.add(box(0.22, 0.07, 0.16, coalBlack, 0.27, 0.12, 0.29));
  m.add(box(0.14, 0.05, 0.11, 0x27272a, 0.27, 0.165, 0.29));

  m.add(box(0.18, 0.09, 0.16, oak, 0.02, 0.065, 0.31));
  m.add(box(0.14, 0.05, 0.12, 0xfef9c3, 0.02, 0.115, 0.31));

  // 5. Транспортные пирамиды с крупными листами промышленного стекла
  m.add(box(0.3, 0.03, 0.22, oak, -0.24, 0.045, 0.3));
  m.add(box(0.03, 0.26, 0.03, iron, -0.24, 0.18, 0.3));
  for (const [dz, rot] of Array.of(
    Array.of(0.23, 0.18),
    Array.of(0.37, -0.18),
  )) {
    const pane = box(0.24, 0.23, 0.018, 0xbae6fd, -0.24, 0.18, dz, 0x38bdf8);
    pane.rotation.x = rot;
    m.add(pane);
  }

  return m;
}

function buildModernGlassworks(g) {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const glassCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const moltenAmber = 0xf59e0b;

  // 1. Многоуровневая бетонная плита комбината флоат-стекла
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Слева-сзади: ступенчатый корпус индукционной стекловаренной печи
  m.add(box(0.42, 0.36, 0.46, wallWhite, -0.2, 0.22, -0.16));
  m.add(box(0.44, 0.038, 0.48, glassCyan, -0.2, 0.41, -0.16, deepCyan));
  for (const rz of [-0.31, -0.19, -0.07]) {
    m.add(box(0.022, 0.26, 0.026, steel, -0.422, 0.21, rz));
  }
  m.add(box(0.28, 0.14, 0.024, 0xbae6fd, -0.2, 0.23, 0.075, glassCyan));

  // 3. По центру-сзади: прозрачная ванна флоат-отжига со светящейся лентой расплава
  m.add(box(0.28, 0.1, 0.44, steel, 0.13, 0.09, -0.17));
  m.add(box(0.18, 0.02, 0.38, moltenAmber, 0.13, 0.145, -0.17, 0xf97316));

  const glassMat = getGlassDomeMaterial(0xbae6fd, deepCyan);
  const tunnel = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.16, 0.42),
    glassMat,
  );
  tunnel.position.set(0.13, 0.22, -0.17);
  m.add(tunnel);
  m.add(box(0.26, 0.024, 0.44, glassCyan, 0.13, 0.31, -0.17, deepCyan));

  // 4. Справа-сзади: высокий силос очищенного кварцевого песка с загрузочной галереей
  m.add(cyl(0.09, 0.09, 0.56, 18, wallWhite, 0.35, 0.32, -0.22));
  m.add(cone(0.1, 0.1, 18, deepCyan, 0.35, 0.65, -0.22));
  m.add(cyl(0.094, 0.094, 0.024, 18, glassCyan, 0.35, 0.48, -0.22, deepCyan));

  const feedBridge = box(0.32, 0.045, 0.1, steel, 0.08, 0.42, -0.22);
  feedBridge.rotation.z = 0.22;
  m.add(feedBridge);

  // 5. Справа спереди: вращающийся тянущий валок флоат-линии и конвейер резки (rotor)
  m.add(box(0.42, 0.05, 0.24, steel, 0.19, 0.065, 0.27));
  for (const dx of [0.04, 0.34]) {
    m.add(box(0.032, 0.18, 0.18, darkIron, dx, 0.16, 0.27));
  }
  const rotor = new THREE.Group();
  rotor.position.set(0.19, 0.175, 0.27);
  const roller = cyl(0.048, 0.048, 0.26, 16, glassCyan, 0, 0, 0, deepCyan);
  roller.rotation.z = Math.PI / 2;
  rotor.add(roller);
  rotor.add(box(0.27, 0.016, 0.12, wallWhite, 0, 0, 0));
  rotor.add(box(0.27, 0.12, 0.016, wallWhite, 0, 0, 0));
  m.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  // 6. Слева спереди: транспортная пирамида с крупными листами закалённого стекла
  m.add(box(0.34, 0.035, 0.22, steel, -0.21, 0.052, 0.28));
  m.add(box(0.03, 0.28, 0.03, darkIron, -0.21, 0.2, 0.28));
  for (const [dz, rot] of Array.of(
    Array.of(0.21, 0.16),
    Array.of(0.35, -0.16),
  )) {
    const pane = box(0.28, 0.25, 0.018, 0xbae6fd, -0.21, 0.2, dz, glassCyan);
    pane.rotation.x = rot;
    m.add(pane);
  }

  return m;
}

export function buildGlassworks(g) {
  const medieval = buildMedievalGlassworks();
  const industrial = buildIndustrialGlassworks();
  const modern = buildModernGlassworks(g);
  industrial.visible = false;
  modern.visible = false;

  g.add(medieval, industrial, modern);
  g.userData.eraModels = {
    medieval,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: 0.26, y: 0.9, z: -0.14, color: "light" }),
    industrial: Array.of({
      x: 0.22,
      y: 1.14,
      z: -0.13,
      color: "dark",
      scale: 1.15,
    }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;

  return 1.18;
}

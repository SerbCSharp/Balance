import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildModernCompositesPlant() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const carbonBlack = 0x18181b;
  const carbonTrim = 0x0ea5e9;
  const steel = 0x334155;

  // 1. Бетонный двор завода композитов
  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Главный производственный корпус (слева-сзади)
  m.add(box(0.58, 0.4, 0.5, wallWhite, -0.13, 0.22, -0.12));
  m.add(box(0.6, 0.045, 0.52, carbonTrim, -0.13, 0.4, -0.12));
  m.add(pitchedRoof(0.64, 0.16, 0.56, carbonBlack, -0.13, 0.425, -0.12));

  // Панорамные окна лаборатории материалов
  g_addCompositesPanels(m, wallWhite, carbonBlack, steel);

  // 3. Горизонтальный промышленный автоклав для спекания углепластика (справа-сзади)
  m.add(box(0.24, 0.08, 0.44, steel, 0.3, 0.06, -0.12));
  const autoclave = cyl(0.11, 0.11, 0.46, 16, carbonBlack, 0.3, 0.19, -0.12);
  autoclave.rotation.x = Math.PI / 2;
  m.add(autoclave);
  const hatch = cyl(0.115, 0.115, 0.03, 16, carbonTrim, 0.3, 0.19, 0.115);
  hatch.rotation.x = Math.PI / 2;
  m.add(hatch);

  return m;
}

function g_addCompositesPanels(m, _wallWhite, carbonBlack, steel) {
  m.add(box(0.36, 0.14, 0.025, 0xbae6fd, -0.13, 0.26, 0.135, 0x38bdf8));

  // 4. Бобины углеволокна и готовые чёрные углепластиковые панели (спереди)
  m.add(box(0.34, 0.03, 0.18, steel, -0.22, 0.04, 0.31));
  for (const sx of [-0.3, -0.14]) {
    const spool = cyl(0.06, 0.06, 0.1, 12, carbonBlack, sx, 0.11, 0.31);
    spool.rotation.z = Math.PI / 2;
    m.add(spool);
  }

  // Паллета готовых композитных плит (справа спереди)
  m.add(box(0.32, 0.03, 0.2, steel, 0.22, 0.04, 0.3));
  for (let py = 0.07; py <= 0.16; py += 0.042) {
    m.add(box(0.28, 0.024, 0.16, carbonBlack, 0.22, py, 0.3));
  }
}

function buildFuturisticCompositesPlant() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const ecoTeal = 0x14b8a6;
  const darkTeal = 0x0f766e;
  const carbonBlack = 0x18181b;
  const steel = 0x334155;

  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));
  m.add(box(0.58, 0.42, 0.5, wallWhite, -0.13, 0.23, -0.12));
  m.add(box(0.6, 0.045, 0.52, ecoTeal, -0.13, 0.42, -0.12, darkTeal));
  g_addCompositesPanels(m, wallWhite, carbonBlack, steel);

  // Реактор намотки атмосферного углеволокна
  m.add(cyl(0.11, 0.11, 0.46, 16, wallWhite, 0.3, 0.25, -0.12));
  m.add(cyl(0.118, 0.118, 0.035, 16, ecoTeal, 0.3, 0.36, -0.12, darkTeal));

  return m;
}

export function buildCompositesPlant(g) {
  const modern = buildModernCompositesPlant();
  const futuristic = buildFuturisticCompositesPlant();
  futuristic.visible = false;

  g.add(modern, futuristic);
  g.userData.eraModels = {
    medieval: modern,
    industrial: modern,
    modern,
    futuristic,
  };

  return 0.62;
}

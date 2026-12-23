import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalIronMine() {
  const m = new THREE.Group();

  m.add(box(0.88, 0.03, 0.88, 0x64748b, 0, 0.015, 0));

  m.add(box(0.86, 0.46, 0.48, 0x475569, 0, 0.24, -0.18));
  m.add(box(0.62, 0.36, 0.36, 0x64748b, -0.1, 0.56, -0.22));
  m.add(box(0.38, 0.28, 0.28, 0x475569, -0.18, 0.82, -0.24));
  m.add(box(0.36, 0.26, 0.28, 0x64748b, 0.22, 0.5, -0.2));

  m.add(box(0.18, 0.24, 0.06, 0x9a3412, -0.28, 0.22, 0.05));
  m.add(box(0.14, 0.16, 0.06, 0xb45309, -0.26, 0.44, -0.02));
  m.add(box(0.16, 0.22, 0.06, 0x9a3412, 0.3, 0.22, 0.05));

  m.add(box(0.32, 0.32, 0.16, 0x1e293b, 0.06, 0.18, 0.08));

  m.add(box(0.055, 0.34, 0.16, 0x78350f, -0.11, 0.19, 0.11));
  m.add(box(0.055, 0.34, 0.16, 0x78350f, 0.23, 0.19, 0.11));
  m.add(box(0.42, 0.06, 0.18, 0x92400e, 0.06, 0.37, 0.11));

  const leftStrut = box(0.04, 0.32, 0.04, 0x451a03, -0.16, 0.17, 0.15);
  leftStrut.rotation.z = -0.22;
  m.add(leftStrut);

  const rightStrut = box(0.04, 0.32, 0.04, 0x451a03, 0.28, 0.17, 0.15);
  rightStrut.rotation.z = 0.22;
  m.add(rightStrut);

  m.add(box(0.05, 0.055, 0.05, 0xfef08a, 0.06, 0.305, 0.15, 0xf59e0b));

  for (let z = 0.16; z <= 0.42; z += 0.065) {
    m.add(box(0.24, 0.015, 0.025, 0x451a03, 0.06, 0.032, z));
  }
  m.add(box(0.02, 0.02, 0.34, 0x94a3b8, -0.01, 0.045, 0.27));
  m.add(box(0.02, 0.02, 0.34, 0x94a3b8, 0.13, 0.045, 0.27));

  m.add(box(0.18, 0.12, 0.22, 0x64748b, 0.06, 0.12, 0.31));
  m.add(box(0.2, 0.02, 0.24, 0x475569, 0.06, 0.18, 0.31));
  m.add(box(0.15, 0.05, 0.18, 0xb45309, 0.06, 0.2, 0.31));
  m.add(box(0.1, 0.04, 0.12, 0xd97706, 0.06, 0.23, 0.31));

  for (const dx of [-0.03, 0.15]) {
    for (const dz of [0.24, 0.38]) {
      const wheel = cyl(0.032, 0.032, 0.02, 8, 0x334155, dx, 0.065, dz);
      wheel.rotation.z = Math.PI / 2;
      m.add(wheel);
    }
  }

  for (const dx of [-0.38, -0.18]) {
    for (const dz of [0.16, 0.38]) {
      m.add(box(0.03, 0.28, 0.03, 0x451a03, dx, 0.16, dz));
    }
  }
  m.add(pitchedRoof(0.28, 0.11, 0.28, 0x78350f, -0.28, 0.3, 0.27));

  m.add(box(0.18, 0.09, 0.18, 0x9a3412, -0.28, 0.065, 0.27));
  m.add(box(0.12, 0.07, 0.12, 0xc2410c, -0.28, 0.13, 0.27));

  return m;
}

function buildIndustrialIronMine() {
  const m = new THREE.Group();
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brick = 0x991b1b;

  m.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));

  m.add(box(0.86, 0.44, 0.46, 0x475569, 0, 0.23, -0.19));
  m.add(box(0.6, 0.34, 0.34, 0x64748b, -0.11, 0.54, -0.23));
  m.add(box(0.36, 0.24, 0.26, 0x334155, -0.2, 0.78, -0.25));
  m.add(box(0.18, 0.22, 0.055, 0x9a3412, -0.28, 0.2, 0.048));
  m.add(box(0.16, 0.2, 0.055, 0xb45309, 0.3, 0.2, 0.048));

  for (const dx of [-0.07, 0.21]) {
    for (const dz of [-0.04, 0.16]) {
      m.add(box(0.032, 0.74, 0.032, iron, dx, 0.38, dz));
    }
  }
  m.add(box(0.32, 0.035, 0.24, iron, 0.07, 0.75, 0.06));
  m.add(pitchedRoof(0.36, 0.12, 0.28, steel, 0.07, 0.77, 0.06));

  const indRotor = new THREE.Group();
  indRotor.position.set(0.07, 0.67, 0.06);
  const sheave = cyl(0.1, 0.1, 0.024, 14, 0xd97706, 0, 0, 0);
  sheave.rotation.z = Math.PI / 2;
  indRotor.add(sheave);
  indRotor.add(box(0.028, 0.18, 0.018, iron, 0, 0, 0));
  indRotor.add(box(0.028, 0.018, 0.18, iron, 0, 0, 0));
  m.add(indRotor);

  m.add(box(0.26, 0.28, 0.18, 0x0f172a, 0.07, 0.16, 0.06));
  m.add(box(0.32, 0.045, 0.2, 0x94a3b8, 0.07, 0.31, 0.07));

  m.add(box(0.22, 0.24, 0.26, brick, 0.33, 0.14, 0.12));
  m.add(pitchedRoof(0.26, 0.1, 0.3, steel, 0.33, 0.26, 0.12));
  m.add(cyl(0.025, 0.032, 0.36, 8, iron, 0.37, 0.44, 0.06));

  for (let z = 0.16; z <= 0.42; z += 0.065) {
    m.add(box(0.22, 0.014, 0.024, 0x451a03, 0.07, 0.032, z));
  }
  m.add(box(0.018, 0.02, 0.32, 0x94a3b8, 0.01, 0.045, 0.28));
  m.add(box(0.018, 0.02, 0.32, 0x94a3b8, 0.13, 0.045, 0.28));

  m.add(box(0.18, 0.12, 0.2, steel, 0.07, 0.11, 0.31));
  m.add(box(0.15, 0.05, 0.16, 0xb45309, 0.07, 0.18, 0.31));
  m.add(box(0.1, 0.04, 0.11, 0xd97706, 0.07, 0.21, 0.31));

  m.add(box(0.24, 0.1, 0.2, steel, -0.27, 0.07, 0.29));
  m.add(box(0.2, 0.07, 0.16, 0x9a3412, -0.27, 0.13, 0.29));
  m.add(box(0.14, 0.05, 0.11, 0xc2410c, -0.27, 0.175, 0.29));

  return { group: m, rotor: indRotor };
}

function buildModernIronMine() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const oreRust = 0xc2410c;
  const oreDeep = 0x9a3412;
  const oreBright = 0xf97316;
  const copper = 0xd97706;

  // 1. Многоуровневая бетонная технологическая плита горно-обогатительного комплекса
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Слева-сзади: ступенчатый корпус дробления и магнитной сепарации руды
  m.add(box(0.36, 0.36, 0.44, wallWhite, -0.23, 0.22, -0.17));
  m.add(box(0.38, 0.036, 0.46, oreRust, -0.23, 0.41, -0.17, oreDeep));
  // Верхняя надстройка агломерации и грохочения
  m.add(box(0.26, 0.16, 0.28, wallWhite, -0.25, 0.51, -0.22));
  m.add(box(0.28, 0.028, 0.3, oreBright, -0.25, 0.6, -0.22, oreRust));

  // Панорамное окно диспетчерской обогащения
  m.add(box(0.24, 0.12, 0.024, 0xbae6fd, -0.23, 0.24, 0.056, 0x38bdf8));

  // 3. По центру-сзади: ажурный стальной надшахтный копёр с открытым вращающимся шкивом!
  m.add(box(0.26, 0.05, 0.26, steel, 0.08, 0.065, -0.16));
  m.add(box(0.22, 0.26, 0.22, darkIron, 0.08, 0.21, -0.16));
  m.add(box(0.24, 0.03, 0.24, deckSlab, 0.08, 0.35, -0.16));

  for (const [lx, lz] of [
    [-0.02, -0.26],
    [0.18, -0.26],
    [-0.02, -0.06],
    [0.18, -0.06],
  ]) {
    m.add(box(0.024, 0.52, 0.024, steel, lx, 0.62, lz));
  }
  // Наклонный укос-подпора копра
  const backstay = box(0.032, 0.54, 0.032, oreRust, 0.24, 0.58, -0.16);
  backstay.rotation.z = 0.38;
  m.add(backstay);

  // Верхняя рама копра с открытым проёмом для шкива
  m.add(box(0.26, 0.028, 0.26, steel, 0.08, 0.87, -0.16));

  // Вращающийся подъёмный шкив копра (крутится по X, выступает над рамой)
  const modRotor = new THREE.Group();
  modRotor.position.set(0.08, 0.86, -0.16);
  const modRim = cyl(0.125, 0.125, 0.026, 18, copper, 0, 0, 0);
  modRim.rotation.z = Math.PI / 2;
  modRotor.add(modRim);
  const modHub = cyl(0.032, 0.032, 0.05, 12, darkIron, 0, 0, 0);
  modHub.rotation.z = Math.PI / 2;
  modRotor.add(modHub);
  modRotor.add(box(0.036, 0.23, 0.022, oreBright, 0, 0, 0, oreRust));
  modRotor.add(box(0.036, 0.022, 0.23, oreBright, 0, 0, 0, oreRust));
  m.add(modRotor);

  // Наклонная конвейерная галерея подачи руды из ствола на сепарацию
  const liftGallery = box(0.28, 0.055, 0.11, steel, -0.08, 0.36, -0.16);
  liftGallery.rotation.z = -0.32;
  m.add(liftGallery);

  // 4. Справа-сзади: бункер-силос железорудного концентрата и электроподстанция
  m.add(cyl(0.088, 0.088, 0.56, 18, wallWhite, 0.35, 0.32, -0.26));
  m.add(cone(0.098, 0.1, 18, oreRust, 0.35, 0.65, -0.26));
  m.add(cyl(0.092, 0.092, 0.024, 18, oreBright, 0.35, 0.48, -0.26, oreRust));

  m.add(box(0.18, 0.22, 0.22, wallWhite, 0.35, 0.15, 0.0));
  m.add(box(0.2, 0.03, 0.24, oreRust, 0.35, 0.27, 0.0));
  for (const dz of [-0.05, 0.05]) {
    m.add(cyl(0.014, 0.018, 0.07, 8, copper, 0.35, 0.32, dz));
  }

  // 5. Слева спереди: аккуратный закром с богатой железной рудой
  m.add(box(0.32, 0.06, 0.24, steel, -0.24, 0.07, 0.27));
  m.add(box(0.26, 0.07, 0.18, oreDeep, -0.24, 0.13, 0.27));
  m.add(box(0.17, 0.055, 0.12, oreRust, -0.24, 0.185, 0.27));

  // 6. Справа спереди: конвейер выдачи и бункер железорудных окатышей
  const outConveyor = box(0.1, 0.045, 0.32, steel, 0.14, 0.16, 0.12);
  outConveyor.rotation.x = 0.32;
  m.add(outConveyor);

  m.add(box(0.38, 0.05, 0.24, steel, 0.2, 0.065, 0.28));
  m.add(box(0.28, 0.09, 0.18, darkIron, 0.2, 0.13, 0.28));
  m.add(box(0.22, 0.04, 0.14, oreRust, 0.2, 0.19, 0.28));

  return { group: m, rotor: modRotor };
}

export function buildIronMine(g) {
  const medieval = buildMedievalIronMine();
  const ind = buildIndustrialIronMine();
  const mod = buildModernIronMine();
  ind.group.visible = false;
  mod.group.visible = false;

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(ind.rotor, mod.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(medieval, ind.group, mod.group);
  g.userData.eraModels = {
    medieval,
    industrial: ind.group,
    modern: mod.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: Array.of({
      x: 0.37,
      y: 0.64,
      z: 0.06,
      color: "dark",
      scale: 0.6,
    }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;

  return 0.98;
}

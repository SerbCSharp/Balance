import * as THREE from "three";
import { box, cyl } from "../meshPrimitives.js";

function createShipHullMesh(length, width, height, color) {
  const halfW = width / 2;
  const halfL = length / 2;

  const shape = new THREE.Shape();
  shape.moveTo(0, halfL);
  shape.quadraticCurveTo(halfW * 1.05, halfL * 0.25, halfW, -halfL * 0.35);
  shape.lineTo(halfW * 0.72, -halfL);
  shape.lineTo(-halfW * 0.72, -halfL);
  shape.lineTo(-halfW, -halfL * 0.35);
  shape.quadraticCurveTo(-halfW * 1.05, halfL * 0.25, 0, halfL);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geo.rotateX(-Math.PI / 2);

  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.82,
  });
  return new THREE.Mesh(geo, mat);
}

function createCurvedSailMesh(width, height, color) {
  const halfH = height / 2;
  const bulge = 0.055;

  const shape = new THREE.Shape();
  shape.moveTo(0, halfH);
  shape.quadraticCurveTo(bulge, 0, 0, -halfH);
  shape.lineTo(-0.014, -halfH);
  shape.quadraticCurveTo(bulge - 0.014, 0, -0.014, halfH);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: false,
  });
  geo.translate(0, 0, -width / 2);
  geo.rotateY(-Math.PI / 2);

  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.85,
  });
  return new THREE.Mesh(geo, mat);
}

function createLateenSailMesh(length, height, color) {
  const shape = new THREE.Shape();
  shape.moveTo(-length * 0.45, -height * 0.35);
  shape.lineTo(length * 0.5, height * 0.48);
  shape.lineTo(-length * 0.35, height * 0.12);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.014,
    bevelEnabled: false,
  });
  geo.translate(0, 0, -0.007);
  geo.rotateY(Math.PI / 2);

  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.85,
  });
  return new THREE.Mesh(geo, mat);
}

export function buildCogModel(darkWood, oakWood, deckWood, sailCream) {
  const cog = new THREE.Group();
  const trimGold = 0xf59e0b;
  const hanseRed = 0xdc2626;
  const iron = 0x1e293b;

  // 1. Клинкерный корпус когга с высоким надводным бортом и привальным брусом
  const lowerHull = createShipHullMesh(0.86, 0.29, 0.11, darkWood);
  lowerHull.position.set(0, -0.02, 0);
  cog.add(lowerHull);

  const upperHull = createShipHullMesh(0.92, 0.34, 0.085, oakWood);
  upperHull.position.set(0, 0.08, 0);
  cog.add(upperHull);

  // Выступающий привальный пояс (бархоут)
  const wale = createShipHullMesh(0.95, 0.36, 0.022, darkWood);
  wale.position.set(0, 0.152, 0);
  cog.add(wale);

  const deck = createShipHullMesh(0.82, 0.25, 0.02, deckWood);
  deck.position.set(0, 0.16, 0);
  cog.add(deck);

  // 2. Высокий кормовой и носовой боевые «замки» (кастели) с зубчатыми парапетами
  cog.add(box(0.24, 0.1, 0.22, 0x92400e, 0, 0.22, -0.29));
  cog.add(box(0.25, 0.018, 0.23, trimGold, 0, 0.275, -0.29));
  for (const dx of [-0.1, 0, 0.1]) {
    cog.add(box(0.045, 0.024, 0.02, darkWood, dx, 0.292, -0.39));
    cog.add(box(0.045, 0.024, 0.02, darkWood, dx, 0.292, -0.19));
  }

  cog.add(box(0.18, 0.075, 0.16, 0x92400e, 0, 0.205, 0.29));
  cog.add(box(0.19, 0.016, 0.17, trimGold, 0, 0.248, 0.29));

  // Руль на ахтерштевне (корме) и бушприт спереди
  cog.add(box(0.022, 0.22, 0.07, darkWood, 0, 0.09, -0.44));
  const bowsprit = cyl(0.012, 0.018, 0.3, 8, darkWood, 0, 0.25, 0.47);
  bowsprit.rotation.x = Math.PI / 2 - 0.35;
  cog.add(bowsprit);

  // 3. Палубный трюмный люк с бочонками и навесная шлюпка-ял сбоку
  cog.add(box(0.15, 0.075, 0.16, trimGold, 0, 0.205, 0.02));
  cog.add(cyl(0.026, 0.026, 0.08, 8, oakWood, -0.08, 0.195, -0.08));
  cog.add(cyl(0.026, 0.026, 0.08, 8, darkWood, 0.08, 0.195, -0.08));

  // 4. Грот-мачта с «вороньим гнездом» (марсом), вантами, геральдическим парусом и вымпелом
  cog.add(cyl(0.018, 0.025, 0.82, 8, darkWood, 0, 0.55, 0.03));
  cog.add(cyl(0.058, 0.044, 0.045, 10, oakWood, 0, 0.81, 0.03));
  cog.add(cyl(0.062, 0.062, 0.012, 10, iron, 0, 0.832, 0.03));

  // Ванты (боковые снасти, держащие мачту)
  for (const [sx, rot] of [
    [-0.085, -0.22],
    [0.085, 0.22],
  ]) {
    const shroud = box(0.008, 0.62, 0.008, iron, sx, 0.48, 0.03);
    shroud.rotation.z = rot;
    cog.add(shroud);
  }

  // Рея и пузатый прямой парус с ганзейским крестом
  cog.add(box(0.46, 0.022, 0.022, darkWood, 0, 0.75, 0.05));
  const sail = createCurvedSailMesh(0.42, 0.36, sailCream);
  sail.position.set(0, 0.56, 0.058);
  cog.add(sail);

  // Красный ганзейский крест на парусе
  cog.add(box(0.045, 0.24, 0.018, hanseRed, 0, 0.56, 0.088));
  cog.add(box(0.2, 0.042, 0.018, hanseRed, 0, 0.56, 0.088));

  // Длинный алый вымпел на топе мачты
  cog.add(box(0.012, 0.038, 0.16, hanseRed, 0, 0.94, -0.05));

  return cog;
}

export function buildCarrackModel(darkWood, oakWood, deckWood, sailCream) {
  const carrack = new THREE.Group();
  const trimGold = 0xf59e0b;
  const bannerBlue = 0x1d4ed8;

  const lowerHull = createShipHullMesh(1.16, 0.34, 0.12, darkWood);
  lowerHull.position.set(0, -0.02, 0);
  carrack.add(lowerHull);

  const upperHull = createShipHullMesh(1.24, 0.39, 0.1, oakWood);
  upperHull.position.set(0, 0.09, 0);
  carrack.add(upperHull);

  const deck = createShipHullMesh(1.1, 0.3, 0.02, deckWood);
  deck.position.set(0, 0.185, 0);
  carrack.add(deck);

  carrack.add(box(0.28, 0.13, 0.28, 0x92400e, 0, 0.25, -0.39));
  carrack.add(box(0.24, 0.09, 0.18, oakWood, 0, 0.36, -0.44));
  carrack.add(box(0.29, 0.02, 0.29, trimGold, 0, 0.315, -0.39));

  carrack.add(box(0.22, 0.11, 0.24, 0x92400e, 0, 0.24, 0.42));
  carrack.add(box(0.23, 0.02, 0.25, trimGold, 0, 0.295, 0.42));

  const bowsprit = cyl(0.012, 0.02, 0.38, 8, darkWood, 0, 0.3, 0.62);
  bowsprit.rotation.x = Math.PI / 2 - 0.38;
  carrack.add(bowsprit);

  carrack.add(box(0.16, 0.08, 0.18, trimGold, 0, 0.23, 0.02));

  carrack.add(cyl(0.018, 0.026, 0.96, 8, darkWood, 0, 0.65, 0.02));
  carrack.add(cyl(0.065, 0.05, 0.045, 8, oakWood, 0, 0.84, 0.02));

  carrack.add(box(0.52, 0.022, 0.022, darkWood, 0, 0.74, 0.045));
  const mainSail = createCurvedSailMesh(0.48, 0.36, sailCream);
  mainSail.position.set(0, 0.55, 0.05);
  carrack.add(mainSail);
  carrack.add(box(0.05, 0.24, 0.018, 0xdc2626, 0, 0.55, 0.082));
  carrack.add(box(0.22, 0.045, 0.018, 0xdc2626, 0, 0.55, 0.082));

  carrack.add(box(0.34, 0.018, 0.018, darkWood, 0, 1.0, 0.04));
  const topSail = createCurvedSailMesh(0.3, 0.18, sailCream);
  topSail.position.set(0, 0.9, 0.045);
  carrack.add(topSail);
  carrack.add(box(0.012, 0.04, 0.18, bannerBlue, 0, 1.13, -0.06));

  carrack.add(cyl(0.014, 0.02, 0.7, 8, darkWood, 0, 0.56, 0.36));
  carrack.add(box(0.38, 0.018, 0.018, darkWood, 0, 0.72, 0.38));
  const foreSail = createCurvedSailMesh(0.34, 0.26, sailCream);
  foreSail.position.set(0, 0.58, 0.385);
  carrack.add(foreSail);

  carrack.add(cyl(0.012, 0.017, 0.62, 8, darkWood, 0, 0.66, -0.4));
  const lateenYard = cyl(0.01, 0.012, 0.44, 6, darkWood, 0, 0.76, -0.4);
  lateenYard.rotation.x = 0.72;
  carrack.add(lateenYard);

  const mizzenSail = createLateenSailMesh(0.36, 0.28, sailCream);
  mizzenSail.position.set(0, 0.71, -0.4);
  carrack.add(mizzenSail);

  return carrack;
}

export function buildSteamerModel(deckWood) {
  const steamer = new THREE.Group();
  const hullDark = 0x1e293b;
  const hullSteel = 0x334155;
  const keelRed = 0x991b1b;
  const cabinWhite = 0xf8fafc;
  const brass = 0xd97706;
  const funnelBlack = 0x0f172a;
  const funnelStripe = 0xdc2626;

  const lowerHull = createShipHullMesh(1.42, 0.36, 0.1, keelRed);
  lowerHull.position.set(0, -0.02, 0);
  steamer.add(lowerHull);

  const upperHull = createShipHullMesh(1.48, 0.4, 0.13, hullDark);
  upperHull.position.set(0, 0.08, 0);
  steamer.add(upperHull);

  const deck = createShipHullMesh(1.36, 0.33, 0.02, deckWood);
  deck.position.set(0, 0.205, 0);
  steamer.add(deck);

  steamer.add(box(0.26, 0.07, 0.28, hullSteel, 0, 0.24, 0.52));
  steamer.add(box(0.28, 0.07, 0.24, hullSteel, 0, 0.24, -0.54));

  steamer.add(box(0.3, 0.12, 0.32, cabinWhite, 0, 0.275, -0.06));
  steamer.add(box(0.32, 0.02, 0.34, hullSteel, 0, 0.34, -0.06));

  steamer.add(box(0.24, 0.09, 0.14, cabinWhite, 0, 0.39, 0.02));
  steamer.add(box(0.26, 0.018, 0.16, hullSteel, 0, 0.44, 0.02));
  steamer.add(box(0.2, 0.035, 0.015, 0xfef08a, 0, 0.395, 0.092, 0xf59e0b));

  steamer.add(cyl(0.052, 0.058, 0.34, 12, funnelBlack, 0, 0.51, -0.13));
  steamer.add(cyl(0.055, 0.056, 0.055, 12, funnelStripe, 0, 0.59, -0.13));
  steamer.add(cyl(0.01, 0.01, 0.14, 6, brass, 0.058, 0.56, -0.11));

  for (const lz of [0.27, -0.35]) {
    steamer.add(box(0.2, 0.045, 0.18, hullSteel, 0, 0.235, lz));
    steamer.add(box(0.14, 0.055, 0.12, brass, 0, 0.285, lz));
  }

  for (const [mz, tilt] of [
    [0.39, -0.45],
    [-0.24, 0.45],
  ]) {
    steamer.add(cyl(0.013, 0.018, 0.58, 8, hullSteel, 0, 0.49, mz));
    const derrick = cyl(
      0.008,
      0.01,
      0.28,
      6,
      deckWood,
      0,
      0.42,
      mz - tilt * 0.18,
    );
    derrick.rotation.x = tilt;
    steamer.add(derrick);
  }

  for (const sx of [-0.17, 0.17]) {
    steamer.add(box(0.045, 0.035, 0.14, cabinWhite, sx, 0.36, -0.12));
  }

  steamer.add(box(0.012, 0.045, 0.16, funnelStripe, 0, 0.35, -0.68));

  return steamer;
}

export function buildCargoShipModel() {
  const ship = new THREE.Group();
  const hullBlue = 0x1e3a8a;
  const hullTrim = 0x334155;
  const keelRed = 0x991b1b;
  const deckSteel = 0x475569;
  const cabinWhite = 0xf8fafc;
  const funnelBlue = 0x0284c7;
  const hatchRed = 0xb91c1c;
  const craneYellow = 0xeab308;
  const lowerHull = createShipHullMesh(1.64, 0.4, 0.11, keelRed);
  lowerHull.position.set(0, -0.02, 0);
  ship.add(lowerHull);
  const upperHull = createShipHullMesh(1.72, 0.44, 0.15, hullBlue);
  upperHull.position.set(0, 0.08, 0);
  ship.add(upperHull);
  const deck = createShipHullMesh(1.6, 0.37, 0.02, deckSteel);
  deck.position.set(0, 0.225, 0);
  ship.add(deck);
  ship.add(box(0.28, 0.07, 0.3, hullTrim, 0, 0.26, 0.62));
  for (const hz of [0.35, 0.08, -0.19]) {
    ship.add(box(0.26, 0.055, 0.21, hatchRed, 0, 0.255, hz));
    ship.add(box(0.27, 0.015, 0.22, hullTrim, 0, 0.285, hz));
  }
  for (const cz of [0.215, -0.055]) {
    ship.add(cyl(0.032, 0.038, 0.22, 10, craneYellow, 0, 0.34, cz));
    const jib = box(0.026, 0.026, 0.32, craneYellow, 0, 0.48, cz + 0.12);
    jib.rotation.x = -0.35;
    ship.add(jib);
  }
  ship.add(box(0.34, 0.14, 0.34, cabinWhite, 0, 0.3, -0.52));
  ship.add(box(0.3, 0.11, 0.26, cabinWhite, 0, 0.425, -0.52));
  ship.add(box(0.42, 0.075, 0.14, cabinWhite, 0, 0.515, -0.46));
  ship.add(box(0.38, 0.03, 0.016, 0x38bdf8, 0, 0.52, -0.388, 0x0284c7));
  ship.add(box(0.44, 0.018, 0.16, hullTrim, 0, 0.56, -0.46));
  ship.add(cyl(0.01, 0.015, 0.16, 6, hullTrim, 0, 0.64, -0.46));
  ship.add(box(0.11, 0.014, 0.018, cabinWhite, 0, 0.71, -0.46));
  ship.add(box(0.09, 0.22, 0.14, funnelBlue, 0, 0.58, -0.62));
  ship.add(box(0.095, 0.045, 0.145, 0x0f172a, 0, 0.68, -0.62));
  for (const sx of [-0.19, 0.19]) {
    ship.add(box(0.045, 0.035, 0.14, 0xf97316, sx, 0.38, -0.56));
  }
  return ship;
}
export function buildContainerShipModel() {
  const ship = new THREE.Group();
  const hullBlack = 0x0f172a;
  const hullTrim = 0x334155;
  const keelRed = 0x991b1b;
  const deckSteel = 0x475569;
  const cabinWhite = 0xf8fafc;
  const funnelTeal = 0x0d9488;
  const containerColors = [0xdc2626, 0x0284c7, 0xeab308, 0x16a34a, 0xea580c];
  // 1. Крупный океанский корпус контейнеровоза с бульбовым носом
  const lowerHull = createShipHullMesh(1.88, 0.44, 0.12, keelRed);
  lowerHull.position.set(0, -0.02, 0);
  ship.add(lowerHull);
  const upperHull = createShipHullMesh(1.96, 0.48, 0.16, hullBlack);
  upperHull.position.set(0, 0.08, 0);
  ship.add(upperHull);
  const deck = createShipHullMesh(1.84, 0.41, 0.02, deckSteel);
  deck.position.set(0, 0.235, 0);
  ship.add(deck);
  // Носовой волнорез (полубак)
  ship.add(box(0.3, 0.08, 0.28, hullTrim, 0, 0.275, 0.72));
  // 2. Многоярусные штабели разноцветных 40-футовых ISO-контейнеров на палубе
  const rowsZ = [0.44, 0.18, -0.08, -0.34];
  const colsX = [-0.115, 0, 0.115];
  let colorIdx = 0;
  for (let r = 0; r < rowsZ.length; r++) {
    const tiers = r === 0 || r === 3 ? 2 : 3;
    for (let t = 0; t < tiers; t++) {
      for (let c = 0; c < colsX.length; c++) {
        const col = containerColors[colorIdx++ % containerColors.length];
        ship.add(
          box(0.1, 0.068, 0.22, col, colsX[c], 0.275 + t * 0.072, rowsZ[r]),
        );
      }
    }
  }
  // 3. Высокая кормовая жилая надстройка с обзорным мостиком над контейнерами
  ship.add(box(0.36, 0.24, 0.28, cabinWhite, 0, 0.36, -0.62));
  ship.add(box(0.32, 0.14, 0.22, cabinWhite, 0, 0.55, -0.62));
  ship.add(box(0.46, 0.08, 0.14, cabinWhite, 0, 0.66, -0.57));
  ship.add(box(0.42, 0.032, 0.016, 0x38bdf8, 0, 0.665, -0.498, 0x0284c7));
  ship.add(box(0.48, 0.018, 0.16, hullTrim, 0, 0.71, -0.57));
  // Навигационная мачта с радаром
  ship.add(cyl(0.01, 0.015, 0.18, 6, hullTrim, 0, 0.8, -0.57));
  ship.add(box(0.13, 0.014, 0.02, cabinWhite, 0, 0.88, -0.57));
  // 4. Дымовая труба энергоустановки на корме
  ship.add(box(0.095, 0.24, 0.15, funnelTeal, 0, 0.66, -0.76));
  ship.add(box(0.1, 0.045, 0.155, hullBlack, 0, 0.77, -0.76));
  return ship;
}
export function buildHydroTrimaranModel() {
  const ship = new THREE.Group();
  const hullWhite = 0xf8fafc;
  const hullDark = 0x1e293b;
  const keelCarbon = 0x0f172a;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const ecoTeal = 0x14b8a6;
  // 1. Главный центральный волнопронзающий корпус тримарана
  const lowerMain = createShipHullMesh(1.94, 0.32, 0.11, keelCarbon);
  lowerMain.position.set(0, -0.02, 0);
  ship.add(lowerMain);
  const upperMain = createShipHullMesh(2.02, 0.36, 0.14, hullWhite);
  upperMain.position.set(0, 0.08, 0);
  ship.add(upperMain);
  const deckMain = createShipHullMesh(1.88, 0.28, 0.02, hullDark);
  deckMain.position.set(0, 0.215, 0);
  ship.add(deckMain);
  // 2. Два боковых поплавка-аутригера тримарана с несущими крыльями-мостами
  for (const sx of [-0.25, 0.25]) {
    const outriggerLower = createShipHullMesh(1.24, 0.1, 0.09, keelCarbon);
    outriggerLower.position.set(sx, -0.01, -0.14);
    ship.add(outriggerLower);
    const outriggerUpper = createShipHullMesh(1.3, 0.12, 0.09, hullWhite);
    outriggerUpper.position.set(sx, 0.07, -0.14);
    ship.add(outriggerUpper);
    // Светящаяся бирюзовая полоса вдоль борта аутригера
    ship.add(box(0.126, 0.018, 0.9, hydroCyan, sx, 0.12, -0.14, deepCyan));
  }
  // Поперечные аэродинамические мосты-крылья, соединяющие корпуса
  for (const bz of [0.16, -0.34]) {
    ship.add(box(0.56, 0.032, 0.16, hullWhite, 0, 0.175, bz));
    ship.add(box(0.58, 0.014, 0.17, hydroCyan, 0, 0.194, bz, deepCyan));
  }
  // 3. Герметичные композитные грузовые капсулы на центральной палубе
  for (const [cz, col] of [
    [0.52, hullWhite],
    [0.26, ecoTeal],
    [0.0, hullWhite],
    [-0.26, ecoTeal],
  ]) {
    ship.add(box(0.22, 0.11, 0.21, col, 0, 0.28, cz));
    ship.add(box(0.23, 0.018, 0.22, hydroCyan, 0, 0.34, cz, deepCyan));
  }
  // 4. Обтекаемый модуль автопилота (без капитанской рубки и дымовой трубы)
  ship.add(box(0.26, 0.15, 0.34, hullWhite, 0, 0.3, -0.62));
  ship.add(box(0.24, 0.055, 0.14, 0xbae6fd, 0, 0.36, -0.49, hydroCyan));
  // Жёсткий парус-крыло генерации и стабилизации на корме
  ship.add(box(0.024, 0.42, 0.16, hullWhite, 0, 0.56, -0.68));
  ship.add(box(0.03, 0.4, 0.025, hydroCyan, 0, 0.56, -0.6, deepCyan));
  // Водородные водометы на корме
  for (const jx of [-0.08, 0.08]) {
    const jet = cyl(0.035, 0.042, 0.12, 12, hullDark, jx, 0.12, -0.94);
    jet.rotation.x = Math.PI / 2;
    ship.add(jet);
  }
  return ship;
}

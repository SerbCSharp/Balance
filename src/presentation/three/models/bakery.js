import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalBakery() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const wallColor = 0xfef3c7;
  const roofColor = 0xc2410c;
  const roofDark = 0x9a3412;
  const brickColor = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const lightStone = 0x94a3b8;
  const iron = 0x1e293b;
  const breadGold = 0xd97706;
  const breadCrust = 0xf59e0b;

  // 1. Мощёный двор пекарни
  m.add(box(0.9, 0.03, 0.9, lightStone, 0, 0.015, 0));

  // 2. Главный двухъярусный фахверковый корпус пекарни (слева-сзади)
  const bx = -0.14;
  const bz = -0.1;

  m.add(box(0.54, 0.09, 0.54, stone, bx, 0.065, bz));
  for (const dx of [-0.4, 0.12]) {
    for (const dz of [-0.35, 0.15]) {
      m.add(box(0.045, 0.1, 0.055, 0x475569, dx, 0.07, dz));
    }
  }

  // Первый этаж и слегка нависающий второй ярус
  m.add(box(0.49, 0.18, 0.49, wallColor, bx, 0.2, bz));
  m.add(box(0.52, 0.16, 0.52, wallColor, bx, 0.37, bz));

  m.add(box(0.54, 0.03, 0.54, darkWood, bx, 0.29, bz));
  m.add(box(0.54, 0.03, 0.54, darkWood, bx, 0.45, bz));
  for (const dx of [-0.39, -0.14, 0.11]) {
    for (const dz of [-0.35, 0.15]) {
      m.add(box(0.034, 0.35, 0.034, darkWood, dx, 0.28, dz));
    }
  }

  // 3. Черепичная крыша с причелинами и чердачным окошком
  m.add(pitchedRoof(0.6, 0.3, 0.58, roofColor, bx, 0.465, bz));
  m.add(box(0.038, 0.038, 0.6, darkWood, bx, 0.765, bz));

  for (const [sx, rot] of [
    [-0.29, 0.78],
    [0.01, -0.78],
  ]) {
    const barge = box(0.42, 0.024, 0.028, darkWood, sx, 0.615, bz + 0.282);
    barge.rotation.z = rot;
    m.add(barge);
  }

  // Чердачное окошко на фронтоне
  m.add(box(0.08, 0.08, 0.024, darkWood, bx, 0.57, bz + 0.282));
  m.add(box(0.056, 0.056, 0.028, oakWood, bx, 0.57, bz + 0.284));

  // Дверь пекарни, окно второго этажа и вывеска-крендель
  m.add(box(0.125, 0.18, 0.026, oakWood, -0.25, 0.2, 0.152));
  m.add(box(0.016, 0.18, 0.028, darkWood, -0.25, 0.2, 0.155));

  m.add(box(0.11, 0.1, 0.024, darkWood, -0.02, 0.37, 0.165));
  m.add(box(0.086, 0.076, 0.028, 0xfef08a, -0.02, 0.37, 0.168, 0xf59e0b));

  // Цеховая вывеска пекаря на кованом кронштейне слева
  m.add(box(0.11, 0.016, 0.016, iron, -0.37, 0.41, 0.21));
  const signMedallion = cyl(
    0.042,
    0.042,
    0.016,
    12,
    breadCrust,
    -0.37,
    0.35,
    0.24,
  );
  signMedallion.rotation.z = Math.PI / 2;
  m.add(signMedallion);

  // 4. Сводчатая кирпичная хлебопекарная печь с шестком и трубой (справа)
  const ox = 0.27;
  const oz = -0.06;

  m.add(box(0.28, 0.08, 0.34, stone, ox, 0.06, oz));
  m.add(box(0.26, 0.22, 0.32, brickColor, ox, 0.21, oz));
  const ovenVault = cyl(0.132, 0.132, 0.326, 14, darkBrick, ox, 0.32, oz);
  ovenVault.rotation.x = Math.PI / 2;
  m.add(ovenVault);

  // Каменная столешница-шесток перед устьем печи
  m.add(box(0.28, 0.032, 0.11, lightStone, ox, 0.135, oz + 0.18));

  // Пылающее устье топки
  m.add(box(0.16, 0.12, 0.024, darkBrick, ox, 0.21, oz + 0.164));
  m.add(box(0.11, 0.08, 0.028, 0xf97316, ox, 0.195, oz + 0.168, 0xef4444));
  m.add(box(0.07, 0.05, 0.032, 0xfef08a, ox, 0.185, oz + 0.171, 0xf59e0b));

  // Прислонённая к печи деревянная хлебная лопата (сажалка)
  const peelHandle = box(0.014, 0.26, 0.014, oakWood, 0.14, 0.19, 0.14);
  peelHandle.rotation.z = -0.16;
  m.add(peelHandle);
  m.add(box(0.055, 0.065, 0.012, warmTimber, 0.12, 0.08, 0.14));

  // Ступенчатая кирпичная дымовая труба печи
  m.add(box(0.17, 0.26, 0.17, darkBrick, ox, 0.52, oz - 0.06));
  m.add(box(0.13, 0.22, 0.13, brickColor, ox, 0.76, oz - 0.06));
  m.add(box(0.17, 0.034, 0.17, stone, ox, 0.88, oz - 0.06));

  // 5. Торговый прилавок с козырьком и свежей выпечкой (спереди)
  const awning = box(0.36, 0.024, 0.2, roofDark, -0.12, 0.36, 0.24);
  awning.rotation.x = 0.22;
  m.add(awning);

  m.add(box(0.32, 0.11, 0.16, oakWood, -0.12, 0.085, 0.29));
  m.add(box(0.34, 0.018, 0.18, darkWood, -0.12, 0.148, 0.29));

  // Круглые караваи и плетёная корзина с буханками на прилавке
  for (const bxPos of [-0.21, -0.13]) {
    m.add(cyl(0.034, 0.038, 0.028, 10, breadGold, bxPos, 0.17, 0.27));
    m.add(cyl(0.026, 0.032, 0.018, 10, breadCrust, bxPos, 0.19, 0.27));
  }
  m.add(cyl(0.044, 0.034, 0.045, 8, warmTimber, -0.02, 0.178, 0.29));
  m.add(cyl(0.036, 0.036, 0.02, 8, breadCrust, -0.02, 0.205, 0.29));
  m.add(box(0.18, 0.026, 0.04, breadCrust, -0.17, 0.17, 0.335));

  // 6. Перевязанные мешки с белой мукой, бочка и поленница дров
  for (const [sx, sz, h, col] of [
    [-0.35, 0.25, 0.115, 0xffffff],
    [-0.34, 0.36, 0.105, wallColor],
  ]) {
    m.add(cyl(0.046, 0.054, h, 8, col, sx, 0.03 + h * 0.5, sz));
    m.add(cyl(0.049, 0.049, 0.012, 8, oakWood, sx, 0.03 + h * 0.72, sz));
  }

  // Бочка с водой у угла прилавка
  m.add(cyl(0.04, 0.038, 0.11, 10, oakWood, 0.1, 0.085, 0.34));
  m.add(cyl(0.043, 0.043, 0.012, 10, iron, 0.1, 0.06, 0.34));
  m.add(cyl(0.043, 0.043, 0.012, 10, iron, 0.1, 0.11, 0.34));

  // Поленница дров для печи (справа спереди)
  m.add(box(0.22, 0.13, 0.14, warmTimber, 0.26, 0.095, 0.31));
  m.add(box(0.24, 0.022, 0.16, darkWood, 0.26, 0.17, 0.31));

  return m;
}

function buildIndustrialBakery() {
  // Стадия II эпохи (Ренессанс — Итальянская тоскано-венецианская пекарня XVI века)
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const freshCut = 0xfde68a;
  const limePlaster = 0xfef3c7;
  const linenCloth = 0xf8fafc;
  const coppiTile = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const brickColor = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const rustStone = 0x64748b;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const iron = 0x1e293b;
  const brass = 0xd97706;
  const breadGold = 0xd97706;
  const breadCrust = 0xf59e0b;

  // 1. Булыжная площадь перед пекарней с каменным поребриком (верх мостовой y = 0.04)
  m.add(box(0.9, 0.03, 0.9, rustStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  const bx = -0.08;
  const bz = -0.1;

  // 2. Первый этаж: массивный каменный цоколь с угловым рустом (quoins) на всех 4 углах
  m.add(box(0.64, 0.055, 0.48, rustStone, bx, 0.068, bz));
  m.add(box(0.6, 0.245, 0.44, lightStone, bx, 0.218, bz));

  // Угловой руст (чередующиеся длинные и короткие квадры строго на 4 углах)
  for (let row = 0; row < 4; row++) {
    const ry = 0.125 + row * 0.056;
    const isLongX = row % 2 === 0;
    const qw = isLongX ? 0.092 : 0.058;
    const qd = isLongX ? 0.058 : 0.092;
    const ox = 0.304 - qw / 2;
    const oz = 0.224 - qd / 2;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        m.add(box(qw, 0.046, qd, travertine, bx + sx * ox, ry, bz + sz * oz));
      }
    }
  }

  // 3. Главный портал (полуциркульная каменная арка без наложения граней у двери)
  const archX = bx + 0.02;
  const frontZ = bz + 0.22;

  // Вертикальные каменные пилоны арки (y = 0.09..0.21)
  m.add(box(0.034, 0.125, 0.036, travertine, archX - 0.165, 0.152, frontZ + 0.008));
  m.add(box(0.034, 0.125, 0.036, travertine, archX + 0.165, 0.152, frontZ + 0.008));

  // Верхняя полуциркульная дуга арки
  const archTopGeo = new THREE.CylinderGeometry(0.182, 0.182, 0.036, 18, 1, false, 0, Math.PI);
  archTopGeo.rotateZ(Math.PI / 2);
  archTopGeo.rotateY(Math.PI / 2);
  const archRing = new THREE.Mesh(archTopGeo, new THREE.MeshStandardMaterial({ color: travertine, roughness: 0.78 }));
  archRing.position.set(archX, 0.21, frontZ + 0.008);
  m.add(archRing);

  // Полукруглая деревянная фрамуга-тимпан утоплена глубже, чтобы не пересекать дверь (frontZ + 0.003)
  const tympanumGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.016, 18, 1, false, 0, Math.PI);
  tympanumGeo.rotateZ(Math.PI / 2);
  tympanumGeo.rotateY(Math.PI / 2);
  const tympanum = new THREE.Mesh(tympanumGeo, new THREE.MeshStandardMaterial({ color: darkWood, roughness: 0.88 }));
  tympanum.position.set(archX, 0.21, frontZ + 0.003);
  m.add(tympanum);

  // Ниша проёма под фрамугой
  m.add(box(0.296, 0.125, 0.018, 0x1e293b, archX, 0.152, frontZ + 0.002));

  // Клинчатый замковый камень (keystone) строго в вершине серой каменной дуги
  m.add(box(0.042, 0.048, 0.044, 0xf8fafc, archX, 0.368, frontZ + 0.014));

  // Деление арки на две зоны: узкая окованная дверь слева (frontZ + 0.017) + широкое окно выдачи справа
  const doorX = archX - 0.095;
  m.add(box(0.096, 0.185, 0.022, oakWood, doorX, 0.185, frontZ + 0.017));
  for (const hy of [0.138, 0.235]) {
    m.add(box(0.082, 0.012, 0.026, iron, doorX, hy, frontZ + 0.019));
  }
  // Каменный вертикальный импост, разделяющий дверь и окно выдачи
  m.add(box(0.022, 0.21, 0.036, travertine, archX - 0.035, 0.195, frontZ + 0.014));

  // 4. Трансформируемый двустворчатый прилавок внутри окна выдачи
  const winX = archX + 0.068;
  const winW = 0.185;
  m.add(box(winW, 0.022, 0.06, warmTimber, winX, 0.17, frontZ + 0.012));

  // Нижняя откидная створка-прилавок + 2 деревянные укосины
  m.add(box(winW + 0.01, 0.018, 0.095, oakWood, winX, 0.163, frontZ + 0.068));
  for (const ux of [winX - 0.068, winX + 0.068]) {
    const brace = box(0.014, 0.082, 0.014, darkWood, ux, 0.128, frontZ + 0.048);
    brace.rotation.x = 0.62;
    m.add(brace);
  }

  // Верхняя створка-козырёк под углом 38° и две кованые железные тяги к кладке над аркой
  const flapTop = box(winW + 0.01, 0.016, 0.105, warmTimber, winX, 0.295, frontZ + 0.06);
  flapTop.rotation.x = 0.66;
  m.add(flapTop);
  for (const tx of [winX - 0.072, winX + 0.072]) {
    const tieRod = box(0.008, 0.105, 0.008, iron, tx, 0.34, frontZ + 0.065);
    tieRod.rotation.x = -0.68;
    m.add(tieRod);
  }

  // 5. Верхний ярус: каменный пояс marcapiano, известковая штукатурка со сколами кирпича
  m.add(box(0.63, 0.028, 0.47, travertine, bx, 0.355, bz));
  m.add(box(0.58, 0.19, 0.42, limePlaster, bx, 0.464, bz));

  // Обнажённая кирпичная кладка в местах сколов штукатурки
  m.add(box(0.11, 0.065, 0.012, brickColor, bx - 0.21, 0.43, bz + 0.208));
  m.add(box(0.09, 0.055, 0.012, darkBrick, bx + 0.22, 0.5, bz + 0.208));

  // Два окна верхнего яруса с каменными наличниками и подоконниками (без крестов)
  for (const wx of [bx - 0.13, bx + 0.14]) {
    m.add(box(0.092, 0.1, 0.022, travertine, wx, 0.465, bz + 0.212));
    m.add(box(0.068, 0.076, 0.026, 0xfef08a, wx, 0.465, bz + 0.215, 0xf59e0b));
    m.add(box(0.106, 0.014, 0.03, rustStone, wx, 0.412, bz + 0.214));
  }
  // 6. Крыша с большим выносом на резных деревянных консолях и желобчатой черепицей coppi
  m.add(pitchedRoof(0.7, 0.24, 0.54, coppiTile, bx, 0.562, bz));
  m.add(box(0.036, 0.036, 0.56, darkWood, bx, 0.802, bz));
  // Резные деревянные консоли-балки под глубоким выносом кровли
  for (const cx of [bx - 0.26, bx - 0.13, bx, bx + 0.13, bx + 0.26]) {
    m.add(box(0.022, 0.032, 0.065, darkWood, cx, 0.548, bz + 0.235));
  }
  // 7. Массивная кирпичная труба печи сзади с тосканским расширением-искрогасителем
  const chX = 0.25;
  const chZ = -0.24;
  m.add(box(0.24, 0.42, 0.24, brickColor, chX, 0.25, chZ));
  m.add(box(0.2, 0.46, 0.2, darkBrick, chX, 0.68, chZ));
  // Тосканско-венецианское расширение-искрогаситель в верхней части трубы
  m.add(box(0.25, 0.03, 0.25, travertine, chX, 0.91, chZ));
  m.add(box(0.23, 0.065, 0.23, brickColor, chX, 0.955, chZ));
  m.add(box(0.26, 0.026, 0.26, travertine, chX, 0.998, chZ));
  // 8. Пропсы для «оживления» сцены: вывеска, хлеб на прилавке, лопата, мешки, поленница и бочка
  // Кованый кронштейн с завитком и подвесной золочёный крендель/каравай
  m.add(box(0.12, 0.016, 0.016, iron, bx - 0.31, 0.44, bz + 0.24));
  m.add(box(0.016, 0.055, 0.016, iron, bx - 0.27, 0.415, bz + 0.24));
  const guildSign = cyl(
    0.044,
    0.044,
    0.016,
    12,
    brass,
    bx - 0.34,
    0.385,
    bz + 0.27,
  );
  guildSign.rotation.z = Math.PI / 2;
  m.add(guildSign);
  // Выкладка хлеба на откидном прилавке: льняная ткань, плетёная корзина, караваи с надрезом и лепёшки
  m.add(
    box(0.11, 0.008, 0.075, linenCloth, winX - 0.03, 0.181, frontZ + 0.068),
  );
  for (const lx of [winX - 0.052, winX - 0.008]) {
    m.add(cyl(0.02, 0.023, 0.018, 10, breadGold, lx, 0.193, frontZ + 0.066));
    m.add(box(0.024, 0.006, 0.005, breadCrust, lx, 0.203, frontZ + 0.066));
    m.add(box(0.005, 0.006, 0.024, breadCrust, lx, 0.203, frontZ + 0.066));
  }
  // Плетёная лозовая корзина с бубликами/лепёшками справа на прилавке
  m.add(
    cyl(
      0.032,
      0.025,
      0.032,
      8,
      warmTimber,
      winX + 0.055,
      0.193,
      frontZ + 0.072,
    ),
  );
  m.add(
    cyl(
      0.026,
      0.026,
      0.014,
      8,
      breadCrust,
      winX + 0.055,
      0.212,
      frontZ + 0.072,
    ),
  );
  // Длинная деревянная лопата пекаря (pala) с обугленным краем и кочерга у входа
  const palaShaft = box(
    0.012,
    0.27,
    0.012,
    oakWood,
    doorX - 0.075,
    0.19,
    frontZ + 0.035,
  );
  palaShaft.rotation.z = 0.14;
  m.add(palaShaft);
  m.add(box(0.05, 0.058, 0.01, darkWood, doorX - 0.092, 0.075, frontZ + 0.035));
  const poker = box(
    0.009,
    0.23,
    0.009,
    iron,
    doorX - 0.115,
    0.165,
    frontZ + 0.035,
  );
  poker.rotation.z = 0.12;
  m.add(poker);
  // Мешки из грубой мешковины с белой мучной пылью (слева от входа)
  for (const [sx, sz, h, col] of [
    [-0.34, 0.18, 0.11, limePlaster],
    [-0.33, 0.29, 0.1, linenCloth],
  ]) {
    m.add(cyl(0.044, 0.052, h, 8, col, sx, 0.04 + h * 0.5, sz));
    m.add(cyl(0.047, 0.047, 0.011, 8, oakWood, sx, 0.04 + h * 0.72, sz));
  }
  // Поленница сухих круглых дров под навесом сбоку (справа) и глиняный кувшин
  m.add(box(0.18, 0.016, 0.2, darkWood, 0.31, 0.05, 0.02));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const lx = 0.26 + col * 0.05 + (row % 2) * 0.012;
      const ly = 0.08 + row * 0.042;
      const log = cyl(0.022, 0.022, 0.17, 8, warmTimber, lx, ly, 0.02);
      log.rotation.x = Math.PI / 2;
      m.add(log);
      const cut = cyl(0.017, 0.017, 0.174, 8, freshCut, lx, ly, 0.02);
      cut.rotation.x = Math.PI / 2;
      m.add(cut);
    }
  }
  const woodShelter = box(0.21, 0.018, 0.24, coppiDark, 0.31, 0.22, 0.02);
  woodShelter.rotation.z = -0.22;
  m.add(woodShelter);
  // Пожарная дубовая бочка с водой (потемневшая от влаги у основания) и глиняный кувшин
  m.add(cyl(0.042, 0.044, 0.045, 10, darkWood, 0.17, 0.062, 0.25));
  m.add(cyl(0.043, 0.042, 0.075, 10, oakWood, 0.17, 0.122, 0.25));
  m.add(cyl(0.045, 0.045, 0.011, 10, iron, 0.17, 0.09, 0.25));
  m.add(cyl(0.045, 0.045, 0.011, 10, iron, 0.17, 0.145, 0.25));
  m.add(cyl(0.036, 0.036, 0.008, 10, 0x0ea5e9, 0.17, 0.162, 0.25));
  // Глиняный кувшин рядом с бочкой
  m.add(cyl(0.02, 0.026, 0.055, 8, coppiTile, 0.1, 0.068, 0.27));
  // Живая деталь (indRotor): деревянная тестомесильная дежа с вращающимся воротом (справа спереди)
  const mixX = 0.31;
  const mixZ = 0.28;
  m.add(cyl(0.075, 0.07, 0.1, 12, oakWood, mixX, 0.09, mixZ));
  m.add(cyl(0.078, 0.078, 0.012, 12, iron, mixX, 0.065, mixZ));
  m.add(cyl(0.066, 0.066, 0.01, 12, limePlaster, mixX, 0.142, mixZ));
  const indRotor = new THREE.Group();
  indRotor.position.set(mixX, 0.17, mixZ);
  indRotor.add(cyl(0.013, 0.015, 0.11, 8, darkWood, 0, -0.01, 0));
  indRotor.add(box(0.18, 0.015, 0.015, oakWood, 0.025, 0.035, 0));
  indRotor.add(box(0.012, 0.072, 0.012, warmTimber, 0.105, -0.002, 0));
  m.add(indRotor);
  return { group: m, rotor: indRotor };
}
function buildModernBakery() {
  const m = new THREE.Group();
  const asphalt = 0x64748b;
  const concrete = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const accentOrange = 0xea580c;
  const steel = 0x334155;
  const breadGold = 0xd97706;
  const breadCrust = 0xf59e0b;
  m.add(box(0.88, 0.03, 0.88, asphalt, 0, 0.015, 0));
  m.add(box(0.62, 0.46, 0.5, wallWhite, -0.1, 0.25, -0.1));
  m.add(box(0.64, 0.045, 0.52, accentOrange, -0.1, 0.46, -0.1));
  m.add(box(0.66, 0.03, 0.54, steel, -0.1, 0.495, -0.1));
  for (const dx of [-0.25, 0.05]) {
    m.add(box(0.18, 0.14, 0.025, 0xfef08a, dx, 0.35, 0.155, 0xf59e0b));
  }
  m.add(box(0.28, 0.07, 0.2, concrete, -0.1, 0.545, -0.12));
  for (const [sx, sz] of [
    [0.31, -0.22],
    [0.31, -0.02],
  ]) {
    m.add(cyl(0.075, 0.075, 0.56, 14, concrete, sx, 0.3, sz));
    m.add(cyl(0.08, 0.08, 0.025, 14, accentOrange, sx, 0.58, sz));
  }
  m.add(box(0.56, 0.07, 0.2, concrete, -0.1, 0.065, 0.27));
  m.add(box(0.58, 0.024, 0.2, accentOrange, -0.1, 0.32, 0.27));
  for (const [lx, ly] of [
    [-0.24, 0.125],
    [-0.08, 0.125],
    [-0.16, 0.185],
    [0.12, 0.125],
  ]) {
    m.add(box(0.13, 0.042, 0.11, 0x0284c7, lx, ly, 0.29));
    m.add(box(0.1, 0.022, 0.08, breadGold, lx, ly + 0.032, 0.29));
    m.add(box(0.08, 0.014, 0.06, breadCrust, lx, ly + 0.048, 0.29));
  }
  return m;
}
export function buildBakery(g) {
  const medieval = buildMedievalBakery();
  const ind = buildIndustrialBakery();
  const modern = buildModernBakery();
  ind.group.visible = false;
  modern.visible = false;
  g.add(medieval, ind.group, modern);
  g.userData.rotor = ind.rotor;
  g.userData.rotorAxis = "y";
  g.userData.eraModels = {
    medieval,
    industrial: ind.group,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.27, y: 0.92, z: -0.12, color: "light" }],
    industrial: [{ x: 0.25, y: 1.03, z: -0.24, color: "light" }],
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 1.04;
}

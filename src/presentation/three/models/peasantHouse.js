import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, fenceBox } from "../meshPrimitives.js";

const YARD_VARIANTS = [
  {
    wallColor: 0xe6d5b8, // Белёная глина
    thatchColor: 0xd97706, // Золотистая солома
    ridgeColor: 0x92400e,
    logStyle: false,
    mirrorX: false,
    yardProp: "woodpile",
  },
  {
    wallColor: 0x854d0e, // Бревенчатый сруб
    thatchColor: 0xb45309, // Потемневший тростник
    ridgeColor: 0x78350f,
    logStyle: true,
    mirrorX: true,
    yardProp: "well",
  },
  {
    wallColor: 0xd2b48c, // Неокрашенная глина
    thatchColor: 0xca8a04, // Солома
    ridgeColor: 0x854d0e,
    logStyle: false,
    mirrorX: false,
    yardProp: "haystack",
  },
];

function addPeasantWindow(parent, x, y, z, frameColor, shutterColor, rotY = 0) {
  const win = new THREE.Group();
  win.position.set(x, y, z);
  win.rotation.y = rotY;

  win.add(box(0.084, 0.08, 0.014, frameColor, 0, 0, 0.007));
  win.add(box(0.062, 0.058, 0.012, 0xfef08a, 0, 0, 0.012, 0xf59e0b));
  win.add(box(0.018, 0.072, 0.012, shutterColor, -0.05, 0, 0.012));
  win.add(box(0.018, 0.072, 0.012, shutterColor, 0.05, 0, 0.012));

  parent.add(win);
}

function buildThatchedRoof(
  w,
  h,
  d,
  thatchColor,
  ridgeColor,
  poleColor,
  x,
  y,
  z,
) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  // Толстая шапка соломы
  roof.add(pitchedRoof(w, h, d, thatchColor, 0, 0, 0));

  // Тонкий аккуратный коньковый перегиб (охлупень)
  roof.add(box(0.018, 0.016, d + 0.012, ridgeColor, 0, h + 0.004, 0));

  // Тонкие ветровые жерди (слеги), лежащие вдоль скатов и перекрещивающиеся над коньком
  const slopeAngle = Math.atan2(h, w / 2);
  for (const dz of [-d * 0.36, 0, d * 0.36]) {
    const sparL = box(0.01, 0.16, 0.01, poleColor, -0.038, h - 0.02, dz);
    sparL.rotation.z = -(Math.PI / 2 - slopeAngle);
    roof.add(sparL);

    const sparR = box(0.01, 0.16, 0.01, poleColor, 0.038, h - 0.02, dz);
    sparR.rotation.z = Math.PI / 2 - slopeAngle;
    roof.add(sparR);
  }

  return roof;
}

export function buildPeasantHouse(g, seed = 0) {
  const variant = YARD_VARIANTS[seed % YARD_VARIANTS.length];
  const dir = variant.mirrorX ? -1 : 1;

  const root = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const lightTimber = 0xb45309;
  const cobbleStone = 0x64748b;
  const lightStone = 0x94a3b8;
  const grassGreen = 0x65a30d;
  const soilBrown = 0x713f12;

  // 1. Земляной двор и глиняная тропинка от края тайла к порогу
  root.add(box(0.88, 0.022, 0.88, grassGreen, 0, 0.011, 0));

  const hx = -0.08 * dir;
  const hz = -0.11;
  const hw = 0.5;
  const hd = 0.4;
  const frontZ = hz + hd / 2;

  const doorX = hx - 0.11 * dir;
  root.add(box(0.15, 0.008, 0.3, 0xa8a29e, doorX, 0.026, frontZ + 0.17));

  // 2. Низкий валунный цоколь избы (y = 0.022..0.088)
  root.add(box(hw + 0.024, 0.066, hd + 0.024, cobbleStone, hx, 0.055, hz));

  // 3. Одноэтажный корпус избы (y = 0.088..0.338)
  root.add(box(hw, 0.25, hd, variant.wallColor, hx, 0.213, hz));

  if (variant.logStyle) {
    // Венцы брёвен с выступающими концами (сруб «в чашу»)
    for (let i = 0; i < 4; i++) {
      const ly = 0.12 + i * 0.062;
      for (const dz of [-hd / 2, hd / 2]) {
        const logX = cyl(0.022, 0.022, hw + 0.046, 8, oakWood, hx, ly, hz + dz);
        logX.rotation.z = Math.PI / 2;
        root.add(logX);
      }
      for (const dx of [-hw / 2, hw / 2]) {
        const logZ = cyl(
          0.022,
          0.022,
          hd + 0.046,
          8,
          warmTimber,
          hx + dx,
          ly,
          hz,
        );
        logZ.rotation.x = Math.PI / 2;
        root.add(logZ);
      }
    }
  } else {
    // Угловые опорные столбы и верхний венец для глинобитной мазанки
    for (const dx of [-hw / 2 + 0.008, hw / 2 - 0.008]) {
      for (const dz of [-hd / 2 + 0.008, hd / 2 - 0.008]) {
        root.add(box(0.026, 0.25, 0.026, oakWood, hx + dx, 0.213, hz + dz));
      }
    }
    root.add(box(hw + 0.018, 0.02, hd + 0.018, oakWood, hx, 0.338, hz));
  }

  // 4. Толстая крутая соломенная крыша (y = 0.348)
  root.add(
    buildThatchedRoof(
      hw + 0.11,
      0.34,
      hd + 0.11,
      variant.thatchColor,
      variant.ridgeColor,
      darkWood,
      hx,
      0.348,
      hz,
    ),
  );

  // Волоковое дымовое окошко на фронтоне под коньком (топка по-чёрному)
  root.add(box(0.062, 0.054, 0.016, darkWood, hx, 0.485, frontZ + 0.052));
  root.add(box(0.042, 0.036, 0.014, 0x1e293b, hx, 0.485, frontZ + 0.058));

  // 5. Низкая дубовая дверь, каменный порог и маленькие оконца
  root.add(box(0.16, 0.032, 0.08, lightStone, doorX, 0.038, frontZ + 0.045));
  root.add(box(0.11, 0.195, 0.016, darkWood, doorX, 0.186, frontZ + 0.01));
  root.add(box(0.092, 0.18, 0.012, lightTimber, doorX, 0.186, frontZ + 0.016));

  const winX = hx + 0.11 * dir;
  addPeasantWindow(root, winX, 0.225, frontZ + 0.004, darkWood, warmTimber, 0);

  const outerWallX = hx - (hw / 2 + 0.004) * dir;
  addPeasantWindow(
    root,
    outerWallX,
    0.225,
    hz,
    darkWood,
    warmTimber,
    dir === 1 ? -Math.PI / 2 : Math.PI / 2,
  );

  // 6. Пристроенный сарай-хлев сбоку (стыкуется вплотную к стене без захода внутрь)
  const shedW = 0.18;
  const shedD = 0.3;
  const shedX = hx + (hw / 2 + shedW / 2) * dir;

  root.add(box(shedW, 0.036, shedD, cobbleStone, shedX, 0.04, hz));
  for (const dz of [-shedD / 2 + 0.018, shedD / 2 - 0.018]) {
    root.add(
      box(
        0.024,
        0.2,
        0.024,
        darkWood,
        shedX + (shedW / 2 - 0.016) * dir,
        0.158,
        hz + dz,
      ),
    );
  }
  const shedRoof = box(
    shedW + 0.03,
    0.034,
    shedD + 0.04,
    variant.ridgeColor,
    shedX + 0.012 * dir,
    0.268,
    hz,
  );
  shedRoof.rotation.z = -0.26 * dir;
  root.add(shedRoof);

  // Поленница под навесом хлева
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      const log = cyl(
        0.019,
        0.019,
        0.22,
        6,
        oakWood,
        shedX - 0.02 * dir + col * 0.042 * dir,
        0.076 + row * 0.035,
        hz,
      );
      log.rotation.x = Math.PI / 2;
      root.add(log);
    }
  }

  // Дубовая кадка у входа
  root.add(
    cyl(
      0.034,
      0.032,
      0.082,
      8,
      oakWood,
      hx + (hw / 2 + 0.036) * dir,
      0.063,
      frontZ - 0.02,
    ),
  );
  root.add(
    cyl(
      0.036,
      0.036,
      0.01,
      8,
      0x334155,
      hx + (hw / 2 + 0.036) * dir,
      0.084,
      frontZ - 0.02,
    ),
  );

  // 7. Огород с грядками и уникальный элемент двора (дровяник / колодец / стог сена)
  const gardenX = 0.15 * dir;
  root.add(box(0.31, 0.022, 0.21, soilBrown, gardenX, 0.033, 0.25));
  for (const gz of [0.19, 0.25, 0.31]) {
    root.add(box(0.27, 0.016, 0.032, 0x4d7c0f, gardenX, 0.052, gz));
  }
  root.add(box(0.036, 0.03, 0.036, 0xf97316, gardenX - 0.07, 0.066, 0.25));
  root.add(box(0.034, 0.026, 0.034, 0x84cc16, gardenX + 0.06, 0.064, 0.31));

  if (variant.yardProp === "well") {
    const wx = -0.27 * dir;
    const wz = 0.26;
    root.add(cyl(0.052, 0.058, 0.078, 8, lightStone, wx, 0.061, wz));
    root.add(cyl(0.04, 0.04, 0.008, 8, 0x0ea5e9, wx, 0.102, wz));
    root.add(pitchedRoof(0.135, 0.056, 0.115, oakWood, wx, 0.168, wz));
    root.add(box(0.014, 0.11, 0.014, darkWood, wx - 0.042, 0.123, wz));
    root.add(box(0.014, 0.11, 0.014, darkWood, wx + 0.042, 0.123, wz));
  } else if (variant.yardProp === "haystack") {
    const sx = -0.28 * dir;
    const sz = 0.26;
    root.add(cyl(0.072, 0.082, 0.105, 10, 0xeab308, sx, 0.075, sz));
    root.add(cone(0.074, 0.078, 10, 0xca8a04, sx, 0.166, sz));
    root.add(cyl(0.008, 0.01, 0.23, 6, darkWood, sx, 0.137, sz));
  } else {
    root.add(box(0.12, 0.055, 0.09, warmTimber, -0.28 * dir, 0.05, 0.28));
  }

  // 8. Плетень по периметру двора
  const fencePosts = [
    [-0.39, 0.14],
    [-0.39, 0.39],
    [-0.22, 0.39],
    [-0.04, 0.39],
    [0.16, 0.39],
    [0.39, 0.39],
    [0.39, 0.16],
  ];
  const fenceRails = [
    [0.2, 0, -0.3, 0.39],
    [0.45, 0, 0.17, 0.39],
    [0, 0.27, -0.39, 0.265],
    [0, 0.25, 0.39, 0.275],
  ];
  root.add(
    fenceBox(
      fencePosts,
      fenceRails,
      darkWood,
      warmTimber,
      0.022,
      0.11,
      0.075,
      Array.of(0.055, 0.095),
      0.014,
    ),
  );

  g.add(root);
  return 0.78;
}

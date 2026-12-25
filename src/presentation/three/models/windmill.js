import * as THREE from "three";
import { box, cyl, cone, romanArch } from "../meshPrimitives.js";

export function buildWindmill(g) {
  // Архитектура II эпохи (Ренессанс — Голландско-итальянская стройная башенная мельница XVI века, Группа В)
  const earthGround = 0x57534e;
  const fieldStone = 0x64748b;
  const darkStone = 0x475569;
  const warmStone = 0x94a3b8;
  const limePlaster = 0xfef3c7;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const shingleRoof = 0x7c2d12;
  const sailCloth = 0xf8fafc;
  const sackCloth = 0xfef3c7;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Загородная утрамбованная площадка и круговая дорожка вокруг мельницы
  g.add(cyl(0.45, 0.47, 0.026, 20, earthGround, 0, 0.013, 0));
  g.add(cyl(0.36, 0.38, 0.012, 16, darkStone, 0, 0.03, 0));

  // 2. Стройное каменное основание восьмигранной башни с вынесенным арочным порталом (y = 0.036..0.32)
  g.add(cyl(0.175, 0.205, 0.285, 8, fieldStone, 0, 0.178, 0));
  g.add(cyl(0.186, 0.186, 0.022, 8, warmStone, 0, 0.326, 0));

  // Каменный арочный портал входа спереди (вынесен перед наклонной гранью цоколя)
  for (const px of [-0.048, 0.048]) {
    g.add(box(0.022, 0.135, 0.042, warmStone, px, 0.105, 0.194));
  }
  g.add(romanArch(0.037, 0.02, 0.042, warmStone, 0, 0.172, 0.194, darkStone));
  g.add(box(0.076, 0.135, 0.034, oakWood, 0, 0.105, 0.192));
  g.add(box(0.11, 0.018, 0.075, warmTimber, 0, 0.042, 0.23));

  // 3. Высокий стройный фахверковый ярус мельницы и компактная галерея-балкон (y = 0.336..0.77)
  g.add(cyl(0.135, 0.172, 0.435, 8, limePlaster, 0, 0.554, 0));

  // Восемь наклонных дубовых угловых стоек фахверка
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    const r = 0.15;
    const post = box(0.018, 0.438, 0.018, darkWood, Math.cos(a) * r, 0.554, Math.sin(a) * r);
    post.rotation.y = -a;
    post.rotation.z = 0.055;
    g.add(post);
  }

  // Компактная деревянная технологическая галерея вокруг башни (r = 0.215 < hubZ = 0.228)
  const galY = 0.51;
  g.add(cyl(0.215, 0.215, 0.016, 12, oakWood, 0, galY, 0));
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rPost = 0.203;
    g.add(box(0.013, 0.068, 0.013, darkWood, Math.cos(a) * rPost, galY + 0.042, Math.sin(a) * rPost));
    const strut = box(0.013, 0.092, 0.013, darkWood, Math.cos(a) * 0.172, galY - 0.036, Math.sin(a) * 0.172);
    strut.rotation.y = -a;
    strut.rotation.z = -0.58;
    g.add(strut);
  }
  for (const ry of [galY + 0.045, galY + 0.072]) {
    for (let i = 0; i < 8; i++) {
      const a1 = (i * Math.PI) / 4;
      const a2 = ((i + 1) * Math.PI) / 4;
      const mx = ((Math.cos(a1) + Math.cos(a2)) * 0.203) / 2;
      const mz = ((Math.sin(a1) + Math.sin(a2)) * 0.203) / 2;
      const seg = box(0.16, 0.009, 0.009, warmTimber, mx, ry, mz);
      seg.rotation.y = -(a1 + a2) / 2 + Math.PI / 2;
      g.add(seg);
    }
  }

  // Слуховые окошки мельницы наклонены параллельно стене башни (без утопания снизу)
  for (const [wy, wz] of [
    [0.42, 0.162],
    [0.65, 0.143],
  ]) {
    const frame = box(0.048, 0.062, 0.018, darkWood, 0, wy, wz);
    frame.rotation.x = -0.085;
    g.add(frame);

    const glassPane = box(0.032, 0.046, 0.022, 0xfef08a, 0, wy, wz + 0.002, 0xf59e0b);
    glassPane.rotation.x = -0.085;
    g.add(glassPane);
  }

  // 4. Поворотный деревянный шатёр-оголовок со шпилем
  g.add(cyl(0.145, 0.145, 0.022, 8, darkWood, 0, 0.78, 0));
  g.add(cone(0.17, 0.21, 8, shingleRoof, 0, 0.895, 0));
  g.add(cyl(0.007, 0.011, 0.06, 8, brass, 0, 1.025, 0));

  // 5. Главный ветряной вал и полные крылья размахом 0.50 (проходят свободно перед стройной башней)
  const hubY = 0.845;
  const hubZ = 0.228;

  const windShaft = cyl(0.024, 0.028, 0.24, 10, darkWood, 0, hubY - 0.01, 0.12);
  windShaft.rotation.x = Math.PI / 2 - 0.08;
  g.add(windShaft);

  const rotor = new THREE.Group();
  rotor.position.set(0, hubY, hubZ);
  rotor.rotation.x = -0.08;

  const hub = cyl(0.034, 0.034, 0.062, 12, iron, 0, 0, 0);
  hub.rotation.x = Math.PI / 2;
  rotor.add(hub);

  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Group();
    blade.rotation.z = (i * Math.PI) / 2;

    blade.add(box(0.022, 0.5, 0.024, darkWood, 0, 0.25, 0));

    blade.add(box(0.009, 0.37, 0.01, warmTimber, 0.095, 0.3, 0.014));
    for (let r = 0; r < 6; r++) {
      blade.add(box(0.11, 0.009, 0.01, warmTimber, 0.048, 0.14 + r * 0.062, 0.014));
    }

    blade.add(box(0.092, 0.35, 0.005, sailCloth, 0.05, 0.3, 0.004));

    rotor.add(blade);
  }
  g.add(rotor);

  // 6. Мешки с зерном и мукой на деревянном поддоне у входа (справа спереди)
  g.add(box(0.16, 0.016, 0.13, darkWood, 0.21, 0.034, 0.21));
  for (const [mx, mz, h, col] of [
    [0.17, 0.19, 0.09, sackCloth],
    [0.24, 0.2, 0.085, sailCloth],
    [0.2, 0.25, 0.08, sackCloth],
  ]) {
    g.add(cyl(0.03, 0.036, h, 8, col, mx, 0.042 + h * 0.5, mz));
    g.add(cyl(0.033, 0.033, 0.009, 8, oakWood, mx, 0.042 + h * 0.72, mz));
  }

  g.userData.rotor = rotor;
  g.userData.rotorAxis = "z";
  return 1.06;
}

import * as THREE from "three";
import { box, cyl, cone } from "../meshPrimitives.js";

export function buildWindmill(g) {
  const beam = 0x451a03;
  const oak = 0x78350f;
  const plank = 0x92400e;
  const stone = 0x64748b;
  const trim = 0x94a3b8;
  const brick = 0x991b1b;
  const sailCloth = 0xfef3c7;

  // 1. Мощёный двор мельницы
  g.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));

  // 2. Каменное основание и конусная кирпично-деревянная башня
  g.add(cyl(0.24, 0.27, 0.24, 12, stone, -0.05, 0.15, -0.06));
  g.add(cyl(0.255, 0.255, 0.025, 12, trim, -0.05, 0.275, -0.06));

  g.add(cyl(0.16, 0.23, 0.56, 12, brick, -0.05, 0.56, -0.06));
  // Деревянные стяжные пояса башни
  for (const hy of [0.44, 0.66]) {
    g.add(cyl(0.205, 0.215, 0.022, 12, beam, -0.05, hy, -0.06));
  }

  // Дверь в нижнем ярусе и окошко
  g.add(box(0.11, 0.2, 0.04, oak, -0.05, 0.14, 0.195));
  g.add(box(0.08, 0.09, 0.03, 0xfef08a, -0.05, 0.54, 0.125, 0xf59e0b));

  // 3. Поворотная шапка мельницы с конической крышей и хвостом-водилом
  g.add(cyl(0.165, 0.17, 0.1, 12, oak, -0.05, 0.89, -0.06));
  g.add(cone(0.19, 0.18, 12, 0x334155, -0.05, 1.03, -0.06));

  // Длинное деревянное водило сзади для поворота шапки по ветру
  const tailPole = cyl(0.012, 0.016, 0.54, 6, beam, -0.05, 0.66, -0.26);
  tailPole.rotation.x = 0.52;
  g.add(tailPole);

  // 4. Крыльевой вал и 4 решетчатых крыла с парусиной (крутятся по Z)
  const shaft = cyl(0.024, 0.028, 0.22, 8, beam, -0.05, 0.89, 0.11);
  shaft.rotation.x = Math.PI / 2;
  g.add(shaft);

  const rotor = new THREE.Group();
  rotor.position.set(-0.05, 0.89, 0.21);

  // Центральная ступица махов
  const hub = cyl(0.042, 0.042, 0.05, 10, oak, 0, 0, 0);
  hub.rotation.x = Math.PI / 2;
  rotor.add(hub);

  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Group();
    blade.rotation.z = (i * Math.PI) / 2;

    // Главный мах (брус крыла)
    blade.add(box(0.022, 0.54, 0.022, beam, 0, 0.27, 0));
    // Поперечные планки-иглы и полотнище парусины со смещением от центра
    blade.add(box(0.12, 0.4, 0.008, sailCloth, 0.055, 0.33, 0.006));
    for (const ry of [0.16, 0.28, 0.4, 0.51]) {
      blade.add(box(0.13, 0.014, 0.016, plank, 0.055, ry, -0.004));
    }

    rotor.add(blade);
  }

  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "z";

  // 5. Поддон с мешками зерна и белой муки у входа (спереди)
  g.add(box(0.32, 0.025, 0.16, plank, 0.18, 0.042, 0.29));
  g.add(cyl(0.048, 0.054, 0.11, 8, 0xfef3c7, 0.1, 0.105, 0.29));
  g.add(cyl(0.048, 0.054, 0.1, 8, 0xf8fafc, 0.21, 0.1, 0.28));
  g.add(cyl(0.045, 0.05, 0.095, 8, 0xfde68a, 0.3, 0.098, 0.31));

  // Запасной мельничный жёрнов у стены
  const spareStone = cyl(0.095, 0.095, 0.038, 12, trim, -0.34, 0.12, 0.06);
  spareStone.rotation.z = Math.PI / 2 - 0.18;
  g.add(spareStone);

  return 1.18;
}

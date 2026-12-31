import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildMedievalSulfurMine() {
  // Архитектура II эпохи (Ренессанс — Сицилийский серный рудник zolfara XVI века с каменным порталом, печью выплавки серы calcarone и навесом с кровлей coppi)
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const rockDark = 0x475569;
  const rockMid = 0x64748b;
  const rockLight = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const limePlaster = 0xfef3c7;
  const coppiTile = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const sulfurBright = 0xfacc15;
  const sulfurDeep = 0xeab308;
  const sulfurPale = 0xfef08a;
  const fireOrange = 0xf97316;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  const px = 0.03;
  const pz = 0.07;
  const wY = 0.445;
  const wZ = pz + 0.055;
  const cartZ = 0.28;
  const sx = 0.28;
  const sz = 0.25;

  const sleepers = Array.from({ length: 5 }, (_, i) => ({
    box: [0.22, 0.014, 0.022],
    color: darkWood,
    pos: [px, 0.035, 0.15 + i * 0.065],
  }));

  const cartWheels = Array.of(-0.075, 0.075).flatMap((dx) =>
    Array.of(cartZ - 0.065, cartZ + 0.065).map((dz) => ({
      cyl: [0.028, 0.028, 0.018, 10],
      color: iron,
      pos: [px + dx, 0.068, dz],
      rot: [0, 0, Math.PI / 2],
    })),
  );

  const canopyPosts = Array.of(sx - 0.095, sx + 0.095).flatMap((dx) =>
    Array.of(sz - 0.105, sz + 0.105).map((dz) => ({
      box: [0.026, 0.25, 0.026],
      color: travertine,
      pos: [dx, 0.175, dz],
    })),
  );

  const items = Array.of(
    // 1. Вулканически-известняковая площадка рудного двора
    { box: [0.9, 0.03, 0.9], color: rockMid, pos: [0, 0.015, 0] },
    { box: [0.8, 0.01, 0.6], color: 0x57534e, pos: [0, 0.034, 0.1] },

    // 2. Ступенчатый скальный массив с выходами самородной серы и вентиляционной шахтой
    { box: [0.86, 0.42, 0.46], color: rockDark, pos: [0, 0.23, -0.19] },
    { box: [0.6, 0.34, 0.34], color: rockMid, pos: [-0.11, 0.54, -0.23] },
    { box: [0.36, 0.24, 0.24], color: rockLight, pos: [-0.19, 0.78, -0.25] },
    { box: [0.32, 0.22, 0.26], color: rockMid, pos: [0.23, 0.48, -0.21] },

    // Богатые жилы жёлтой самородной серы на скальных уступах
    { box: [0.16, 0.22, 0.05], color: sulfurDeep, pos: [-0.29, 0.21, 0.045] },
    {
      box: [0.11, 0.14, 0.055],
      color: sulfurBright,
      pos: [-0.27, 0.42, -0.025],
    },
    { box: [0.15, 0.2, 0.05], color: sulfurDeep, pos: [0.31, 0.2, 0.045] },
    { box: [0.1, 0.11, 0.055], color: sulfurPale, pos: [0.29, 0.375, -0.035] },

    // Кирпичная вентиляционная вытяжная башня на правом уступе (префаб era2Chimney)
    {
      prefab: "era2Chimney",
      props: {
        x: 0.24,
        y: 0.74,
        z: -0.21,
        w: 0.11,
        h: 0.3,
        brickColor: darkBrick,
        trimColor: travertine,
      },
    },

    // 3. Ренессансный каменный арочный портал штольни (префаб archedPortal) и опоры ворота
    { box: [0.36, 0.34, 0.14], color: rockDark, pos: [px, 0.2, pz - 0.02] },
    {
      prefab: "archedPortal",
      props: {
        x: px,
        z: pz + 0.037,
        baseY: 0.03,
        innerR: 0.089,
        pillarW: 0.052,
        doorH: 0.22,
        depth: 0.09,
        stoneColor: rockLight,
        keystoneColor: travertine,
        doorColor: 0x0f172a,
        withStep: false,
      },
    },
    {
      box: [0.32, 0.024, 0.11],
      color: travertine,
      pos: [px, 0.385, pz + 0.045],
    },
    {
      box: [0.042, 0.052, 0.042],
      color: 0xfef08a,
      emissive: 0xf59e0b,
      pos: [px, 0.305, pz + 0.095],
    },
    {
      box: [0.024, 0.09, 0.024],
      color: darkWood,
      pos: [px - 0.11, wY - 0.02, wZ],
    },
    {
      box: [0.024, 0.09, 0.024],
      color: darkWood,
      pos: [px + 0.11, wY - 0.02, wZ],
    },

    // 4. Рельсовый путь откатки и кованая вагонетка с самородной серой
    ...sleepers,
    {
      box: [0.018, 0.018, 0.34],
      color: travertine,
      pos: [px - 0.055, 0.048, 0.27],
    },
    {
      box: [0.018, 0.018, 0.34],
      color: travertine,
      pos: [px + 0.055, 0.048, 0.27],
    },

    { box: [0.16, 0.105, 0.2], color: oakWood, pos: [px, 0.118, cartZ] },
    { box: [0.172, 0.016, 0.212], color: iron, pos: [px, 0.162, cartZ] },
    { box: [0.135, 0.045, 0.165], color: sulfurDeep, pos: [px, 0.188, cartZ] },
    { box: [0.09, 0.035, 0.115], color: sulfurBright, pos: [px, 0.218, cartZ] },
    ...cartWheels,

    // 5. Ренессансная плавильная печь серы (calcarone) со сводчатой топкой (префаб archedFirebox)
    { box: [0.22, 0.04, 0.22], color: rockDark, pos: [-0.31, 0.05, 0.19] },
    { cyl: [0.095, 0.105, 0.18, 14], color: brick, pos: [-0.31, 0.16, 0.19] },
    { cyl: [0.108, 0.108, 0.014, 14], color: iron, pos: [-0.31, 0.21, 0.19] },
    { cone: [0.105, 0.11, 14], color: darkBrick, pos: [-0.31, 0.305, 0.19] },
    {
      cyl: [0.044, 0.044, 0.018, 12],
      color: travertine,
      pos: [-0.31, 0.365, 0.19],
    },
    {
      cyl: [0.032, 0.032, 0.008, 12],
      color: 0x0f172a,
      pos: [-0.31, 0.377, 0.19],
    },
    {
      prefab: "archedFirebox",
      props: {
        x: -0.31,
        z: 0.285,
        baseY: 0.07,
        legH: 0.042,
        innerR: 0.028,
        archThick: 0.014,
        depth: 0.028,
        wallColor: brick,
        keystoneColor: travertine,
        pillarColor: brick,
        fireColor: fireOrange,
        fireEmissive: sulfurPale,
        emissiveIntensity: 0.5,
      },
    },

    // 6. Каменный навес с черепичной кровлей coppi (префаб coppiRoof) и бочками серы (префабы barrel)
    { box: [0.24, 0.024, 0.26], color: travertine, pos: [sx, 0.042, sz] },
    ...canopyPosts,
    {
      prefab: "coppiRoof",
      props: {
        w: 0.28,
        h: 0.11,
        d: 0.3,
        x: sx,
        y: 0.3,
        z: sz,
        roofColor: coppiTile,
        ridgeColor: coppiDark,
        gableColor: limePlaster,
        withGable: true,
      },
    },
    {
      prefab: "barrel",
      props: {
        x: sx - 0.045,
        baseY: 0.054,
        z: sz - 0.055,
        radius: 0.034,
        height: 0.088,
        woodColor: oakWood,
        hoopColor: brass,
        fillColor: sulfurBright,
      },
    },
    {
      prefab: "barrel",
      props: {
        x: sx + 0.045,
        baseY: 0.054,
        z: sz - 0.055,
        radius: 0.034,
        height: 0.088,
        woodColor: oakWood,
        hoopColor: brass,
        fillColor: sulfurPale,
      },
    },
    {
      box: [0.15, 0.045, 0.09],
      color: sulfurBright,
      pos: [sx, 0.078, sz + 0.06],
    },
    {
      box: [0.1, 0.032, 0.065],
      color: sulfurPale,
      pos: [sx, 0.114, sz + 0.06],
    },

    // Приёмный лоток выплавленной серы у печи слева спереди
    { box: [0.12, 0.032, 0.08], color: rockLight, pos: [-0.18, 0.05, 0.35] },
    {
      box: [0.095, 0.014, 0.06],
      color: sulfurBright,
      pos: [-0.18, 0.07, 0.35],
    },
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация: горный ворот (medRotor) с маховиком на опорах над порталом
  const medRotor = new THREE.Group();
  medRotor.position.set(px, wY, wZ);
  const drum = cyl(0.028, 0.028, 0.2, 12, oakWood, 0, 0, 0);
  drum.rotation.z = Math.PI / 2;
  medRotor.add(drum);
  const rope = cyl(0.034, 0.034, 0.09, 12, warmTimber, 0, 0, 0);
  rope.rotation.z = Math.PI / 2;
  medRotor.add(rope);
  const flyRim = cyl(0.075, 0.075, 0.015, 14, darkWood, 0.13, 0, 0);
  flyRim.rotation.z = Math.PI / 2;
  medRotor.add(flyRim);
  medRotor.add(box(0.016, 0.14, 0.014, oakWood, 0.13, 0, 0));
  medRotor.add(box(0.016, 0.014, 0.14, oakWood, 0.13, 0, 0));
  m.add(medRotor);

  return { group: m, rotor: medRotor };
}

import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import {
  buildStoneFoundation,
  buildTimberFrameBox,
  buildThatchedRoof,
  buildPeasantDoor,
  buildHaystack,
  buildStoneWell,
  buildGrainSack,
  buildWattleFence,
} from "../../prefabs/era1Prefabs.js";
import {
  SHEEP_FENCE_POSTS,
  SHEEP_FENCE_RAILS,
  addSheepFlock,
} from "./sheepFarmFlock.js";

export function buildSheepFold() {
  const m = new THREE.Group();
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const boardTint = 0x9c8770;
  const hayGold = 0xd9b666;
  const hayRipe = 0xc9a354;
  const woolCream = 0xf2ece1;
  const linenSack = 0xe8dec8;
  const meadowGreen = 0x89ab6c;
  const mudYard = 0x6e5c49;
  const waterBlue = 0x2b6cb0;
  const iron = 0x262626;

  // 1. Луговой выгон в тон острова и утоптанный двор кошары (верх на y = 0.03)
  m.add(box(0.88, 0.03, 0.88, meadowGreen, 0, 0.015, 0, 0, "soil"));
  m.add(box(0.56, 0.008, 0.48, mudYard, -0.14, 0.033, -0.16, 0, "soil"));

  // 2. Низкая бревенчато-дощатая кошара на каменном цоколе (слева-сзади)
  const bx = -0.18;
  const bz = -0.2;

  m.add(
    buildStoneFoundation({
      w: 0.44,
      h: 0.052,
      d: 0.4,
      x: bx,
      y: 0.054,
      z: bz,
      capH: 0.012,
      overhang: 0.008,
      withButtresses: false,
    }),
  );

  m.add(
    buildTimberFrameBox({
      w: 0.42,
      h: 0.23,
      d: 0.38,
      x: bx,
      y: 0.195,
      z: bz,
      wallSurface: "wood",
      timberColor: darkWood,
      postSize: 0.028,
      withCenterPosts: true,
    }),
  );

  // Толстая соломенная крыша кошары со слуховым сеновальным люком
  m.add(
    buildThatchedRoof({
      spanX: 0.52,
      height: 0.23,
      lengthZ: 0.46,
      wallW: 0.44,
      wallD: 0.4,
      saddleZList: Array.of(-0.3, 0, 0.3),
      x: bx,
      y: 0.323,
      z: bz,
    }),
  );

  m.add(box(0.105, 0.092, 0.018, darkWood, bx, 0.415, bz + 0.205));
  m.add(box(0.084, 0.072, 0.022, hayGold, bx, 0.415, bz + 0.208, 0, "thatch"));

  // Двустворчатая дверь кошары в дубовой раме с петлями и порогом
  const doorZ = bz + 0.19;
  m.add(
    buildPeasantDoor({
      x: bx,
      y: 0.165,
      z: doorZ - 0.008,
      w: 0.165,
      h: 0.175,
      doubleLeaf: true,
      step: {
        w: 0.18,
        h: 0.024,
        d: 0.06,
        x: bx,
        y: 0.036,
        z: doorZ + 0.032,
      },
    }),
  );

  // 3. Стог зимнего сена на деревянном настиле с центральным шестом (справа-сзади)
  m.add(
    buildHaystack({
      x: 0.24,
      z: -0.24,
      baseY: 0.03,
      radius: 0.12,
      bodyH: 0.155,
      coneH: 0.125,
      bodyColor: hayGold,
      coneColor: hayRipe,
    }),
  );

  // 4. Живая анимация: срубный колодец с плитой оголовка, воротом и поильной колодой
  const wellX = 0.27;
  const wellZ = -0.02;
  m.add(
    buildStoneWell({
      x: wellX,
      z: wellZ,
      size: 0.125,
      height: 0.082,
      baseY: 0.03,
      roofW: 0.15,
      roofH: 0.065,
      roofD: 0.17,
      postH: 0.165,
      withRoller: false,
    }),
  );

  const medRotor = new THREE.Group();
  medRotor.position.set(wellX, 0.2, wellZ);
  const drum = cyl(0.015, 0.015, 0.115, 8, agedWood, 0, 0, 0);
  drum.rotation.x = Math.PI / 2;
  medRotor.add(drum);
  const rope = cyl(0.021, 0.021, 0.045, 8, weatheredTimber, 0, 0, 0);
  rope.rotation.x = Math.PI / 2;
  medRotor.add(rope);
  const axle = cyl(0.008, 0.008, 0.164, 6, iron, 0, 0, 0);
  axle.rotation.x = Math.PI / 2;
  medRotor.add(axle);
  medRotor.add(box(0.011, 0.034, 0.011, iron, 0, 0.014, 0.082));
  medRotor.add(box(0.011, 0.011, 0.028, weatheredTimber, 0, 0.028, 0.096));
  m.add(medRotor);

  m.add(box(0.15, 0.052, 0.072, agedWood, 0.15, 0.054, 0.01, 0, "wood"));
  m.add(box(0.12, 0.01, 0.048, waterBlue, 0.15, 0.082, 0.01));

  // 5. Настил стригалей с холщовым мешком шерсти и рулоном овчин
  m.add(box(0.16, 0.018, 0.14, darkWood, 0.07, 0.04, -0.26, 0, "wood"));
  m.add(
    buildGrainSack({
      x: 0.06,
      baseY: 0.049,
      z: -0.28,
      radiusTop: 0.042,
      radiusBot: 0.048,
      height: 0.105,
      clothColor: linenSack,
    }),
  );
  const peltRoll = cyl(0.025, 0.025, 0.105, 8, boardTint, 0.08, 0.072, -0.21);
  peltRoll.rotation.z = Math.PI / 2;
  m.add(peltRoll);

  // 6. Плетёный загон из ивовых прутьев и кормушка с сеном
  m.add(
    buildWattleFence({
      posts: SHEEP_FENCE_POSTS,
      segments: SHEEP_FENCE_RAILS,
      stakeColor: darkWood,
      postHeight: 0.125,
      postY: 0.085,
      railHeight: 0.075,
      railY: 0.074,
      topY: 0.114,
    }),
  );

  m.add(box(0.18, 0.058, 0.078, agedWood, -0.24, 0.055, 0.26, 0, "wood"));
  m.add(box(0.15, 0.038, 0.058, hayGold, -0.24, 0.092, 0.26, 0, "thatch"));

  addSheepFlock(m, woolCream);

  return { group: m, rotor: medRotor };
}

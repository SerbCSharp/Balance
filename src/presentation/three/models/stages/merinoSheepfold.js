import * as THREE from "three";
import { box, cyl, fenceBox } from "../../meshPrimitives.js";
import {
  buildCornerQuoins,
  buildCoppiRoof,
  buildRenaissanceDoor,
} from "../../prefabs/era2Prefabs.js";
import {
  SHEEP_FENCE_POSTS,
  SHEEP_FENCE_RAILS,
  addSheepFlock,
} from "./sheepFarmFlock.js";

export function buildMerinoSheepfold() {
  // Архитектура II эпохи (Ренессанс — Каменная племенная овчарня ovile XVI века с черепичной кровлей coppi, тюками шерсти и каменной купелью-водопоем)
  const m = new THREE.Group();
  const meadowGreen = 0x89ab6c;
  const yardStone = 0x78736a;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const limePlaster = 0xfef3c7;
  const coppiTile = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const hayGold = 0xd9b666;
  const woolWhite = 0xf8fafc;
  const woolCream = 0xfef3c7;
  const waterBlue = 0x0284c7;
  const iron = 0x1e293b;

  // 1. Луговой выгон и мощёный хозяйственный дворик у овчарни
  m.add(box(0.88, 0.03, 0.88, meadowGreen, 0, 0.015, 0, 0, "soil"));
  m.add(box(0.56, 0.008, 0.46, yardStone, -0.14, 0.033, -0.17, 0, "soil"));

  // 2. Каменно-оштукатуренная ренессансная овчарня с угловым рустом и кровлей coppi (слева-сзади)
  const bx = -0.18;
  const bz = -0.2;
  const bw = 0.44;
  const bd = 0.38;
  const frontZ = bz + bd / 2;

  m.add(box(bw + 0.03, 0.055, bd + 0.03, darkStone, bx, 0.058, bz));
  m.add(box(bw, 0.23, bd, limePlaster, bx, 0.2, bz));

  m.add(
    buildCornerQuoins({
      x: bx,
      z: bz,
      halfW: bw / 2,
      halfD: bd / 2,
      startY: 0.115,
      rows: 3,
      stepY: 0.06,
      longSize: 0.056,
      shortSize: 0.04,
      outset: 0.006,
      color: travertine,
    }),
  );

  m.add(box(bw + 0.04, 0.022, bd + 0.04, travertine, bx, 0.326, bz));

  // Широкие ворота овчарни в каменном наличнике с сандриком и сеновальный люк на фронтоне
  m.add(
    buildRenaissanceDoor({
      x: bx,
      y: 0.172,
      z: frontZ,
      w: 0.16,
      h: 0.17,
      frameColor: darkWood,
      leafColor: oakWood,
      ironColor: iron,
      surroundColor: travertine,
      withPediment: true,
      step: { w: 0.19, h: 0.022, d: 0.06, y: 0.088, z: frontZ + 0.022 },
    }),
  );

  m.add(
    buildCoppiRoof({
      w: bw + 0.08,
      h: 0.22,
      d: bd + 0.08,
      x: bx,
      y: 0.337,
      z: bz,
      roofColor: coppiTile,
      ridgeColor: coppiDark,
      gableColor: limePlaster,
      consoleColor: darkWood,
      withGable: true,
      consolesZ: bd / 2 + 0.015,
      consoleXs: Array.of(bx - 0.16, bx, bx + 0.16),
    }),
  );

  // Глухой деревянный сеновальный люк на фронтоне
  m.add(box(0.092, 0.082, 0.018, travertine, bx, 0.425, frontZ + 0.014));
  m.add(box(0.072, 0.064, 0.022, oakWood, bx, 0.425, frontZ + 0.016));
  m.add(box(0.008, 0.064, 0.024, darkWood, bx, 0.425, frontZ + 0.017));

  // 3. Навес стригалей с черепичной кровлей и тюками тонкорунной шерсти (справа-сзади)
  const sx = 0.23;
  const sz = -0.23;
  m.add(box(0.26, 0.024, 0.22, travertine, sx, 0.042, sz));
  for (const dx of Array.of(sx - 0.105, sx + 0.105)) {
    for (const dz of Array.of(sz - 0.085, sz + 0.085)) {
      m.add(box(0.024, 0.24, 0.024, darkWood, dx, 0.17, dz));
    }
  }
  m.add(
    buildCoppiRoof({
      w: 0.3,
      h: 0.105,
      d: 0.26,
      x: sx,
      y: 0.29,
      z: sz,
      roofColor: coppiDark,
      ridgeColor: darkWood,
      gableColor: limePlaster,
      withGable: true,
    }),
  );

  // Перевязанные тюки шерсти под навесом
  for (const [bxBale, byBale, bzBale, col] of Array.of(
    Array.of(sx - 0.055, 0.09, sz - 0.038, woolWhite),
    Array.of(sx + 0.055, 0.09, sz - 0.038, woolCream),
    Array.of(sx - 0.055, 0.09, sz + 0.042, woolCream),
    Array.of(sx + 0.055, 0.09, sz + 0.042, woolWhite),
    Array.of(sx, 0.16, sz, woolWhite),
  )) {
    m.add(box(0.095, 0.068, 0.072, col, bxBale, byBale, bzBale));
    m.add(box(0.103, 0.011, 0.08, warmTimber, bxBale, byBale, bzBale));
  }

  // 4. Каменная поильная купель-фонтанчик со шлюзом (справа в центре)
  m.add(cyl(0.058, 0.064, 0.13, 10, lightStone, 0.31, 0.095, -0.02));
  m.add(cyl(0.066, 0.066, 0.018, 10, travertine, 0.31, 0.165, -0.02));
  m.add(box(0.16, 0.056, 0.082, lightStone, 0.2, 0.058, -0.02));
  m.add(box(0.172, 0.012, 0.094, travertine, 0.2, 0.088, -0.02));
  m.add(box(0.13, 0.01, 0.056, waterBlue, 0.2, 0.086, -0.02));

  // 5. Ренессансная ограда с каменным цоколем и дубовыми перекладинами + кормушка с сеном
  for (const [w, d, fx, fz] of SHEEP_FENCE_RAILS) {
    const isX = w > 0;
    m.add(
      box(
        isX ? w + 0.02 : 0.028,
        0.022,
        isX ? 0.028 : d + 0.02,
        travertine,
        fx,
        0.036,
        fz,
      ),
    );
  }
  m.add(
    fenceBox(
      SHEEP_FENCE_POSTS,
      SHEEP_FENCE_RAILS,
      darkWood,
      oakWood,
      0.024,
      0.125,
      0.088,
      Array.of(0.07, 0.125),
      0.014,
    ),
  );

  m.add(box(0.18, 0.058, 0.078, oakWood, -0.24, 0.058, 0.26));
  m.add(box(0.15, 0.038, 0.058, hayGold, -0.24, 0.094, 0.26));

  addSheepFlock(m, woolWhite);

  return m;
}

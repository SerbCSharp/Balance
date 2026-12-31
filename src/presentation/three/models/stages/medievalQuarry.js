import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildTimberCanopy } from "../../prefabs/era1Prefabs.js";

function createStrutBetween(x0, y0, z0, x1, y1, z1, thickness, color) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const dz = z1 - z0;
  const len = Math.hypot(dx, dy, dz);
  const mesh = box(
    thickness,
    len,
    thickness,
    color,
    (x0 + x1) / 2,
    (y0 + y1) / 2,
    (z0 + z1) / 2,
  );
  const dir = new THREE.Vector3(dx, dy, dz).normalize();
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  return mesh;
}

export function buildMedievalQuarry() {
  const m = new THREE.Group();
  const rockDark = 0x8f897f;
  const rockMid = 0xa6a095;
  const rockLight = 0xbdb7ab;
  const hewnStone = 0xc8c2b8;
  const hewnPale = 0xd6d0c4;
  const yardGravel = 0x6e5c49;
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const iron = 0x262626;

  // 1. Щебёночно-земляной двор каменоломни (верх на y = 0.036)
  m.add(box(0.88, 0.03, 0.88, rockMid, 0, 0.015, 0, 0, "soil"));
  m.add(box(0.76, 0.01, 0.56, yardGravel, 0, 0.034, 0.12, 0, "soil"));

  // 2. Монолитный ступенчатый массив известняка (единая мелкозернистая текстура с блоками)
  m.add(box(0.84, 0.34, 0.24, rockLight, 0, 0.2, -0.3, 0, "soil"));
  m.add(box(0.6, 0.22, 0.19, rockMid, -0.09, 0.48, -0.315, 0, "soil"));
  m.add(box(0.34, 0.14, 0.15, rockDark, -0.18, 0.66, -0.33, 0, "soil"));

  // Левое и правое скальные крылья с нахлёстом на заднюю стену без зазоров
  m.add(box(0.22, 0.28, 0.26, rockMid, -0.31, 0.17, -0.06, 0, "soil"));
  m.add(box(0.16, 0.16, 0.2, rockLight, -0.32, 0.39, -0.09, 0, "soil"));

  m.add(box(0.22, 0.25, 0.24, rockLight, 0.31, 0.155, -0.07, 0, "soil"));
  m.add(box(0.16, 0.15, 0.18, rockMid, 0.3, 0.355, -0.1, 0, "soil"));

  // Отколотый нижний уступ известняка с железными клиньями раскола
  m.add(box(0.36, 0.2, 0.16, hewnStone, 0.02, 0.13, -0.14, 0, "soil"));
  for (const wx of Array.of(-0.08, 0.02, 0.12)) {
    m.add(box(0.016, 0.036, 0.018, iron, wx, 0.24, -0.14));
  }

  // 3. Деревянный кран-тренога с точным схождением ног в оголовке
  const apexX = 0.03;
  const apexY = 0.74;
  const apexZ = 0.05;

  const frontFoot = { x: 0.03, y: 0.03, z: 0.23 };
  const legs = Array.of(
    { x: -0.15, y: 0.03, z: -0.03 },
    { x: 0.19, y: 0.03, z: -0.03 },
    frontFoot,
  );
  for (const foot of legs) {
    m.add(
      createStrutBetween(
        foot.x,
        foot.y,
        foot.z,
        apexX,
        apexY,
        apexZ,
        0.028,
        darkWood,
      ),
    );
  }

  m.add(box(0.082, 0.052, 0.082, agedWood, apexX, apexY, apexZ));
  m.add(box(0.09, 0.016, 0.09, iron, apexX, apexY, apexZ));

  // Лебёдка ворота на передней ноге треноги
  const winchT = (0.24 - frontFoot.y) / (apexY - frontFoot.y);
  const winchX = frontFoot.x + (apexX - frontFoot.x) * winchT;
  const winchY = 0.24;
  const winchZ = frontFoot.z + (apexZ - frontFoot.z) * winchT;

  m.add(box(0.11, 0.03, 0.036, darkWood, winchX, winchY, winchZ));

  const medRotor = new THREE.Group();
  medRotor.position.set(winchX, winchY, winchZ);
  const drum = cyl(0.022, 0.022, 0.13, 10, agedWood, 0, 0, 0);
  drum.rotation.z = Math.PI / 2;
  medRotor.add(drum);
  const ropeCoil = cyl(0.027, 0.027, 0.055, 10, weatheredTimber, 0, 0, 0);
  ropeCoil.rotation.z = Math.PI / 2;
  medRotor.add(ropeCoil);
  medRotor.add(box(0.012, 0.048, 0.012, iron, 0.072, 0.018, 0));
  medRotor.add(box(0.036, 0.013, 0.013, weatheredTimber, 0.092, 0.038, 0));
  m.add(medRotor);

  // Трос полиспаста, железные клещи и подвешенный тёсаный блок
  m.add(box(0.012, 0.36, 0.012, iron, apexX, 0.54, apexZ));
  m.add(box(0.145, 0.105, 0.125, hewnPale, apexX, 0.31, apexZ, 0, "soil"));
  m.add(box(0.155, 0.014, 0.135, iron, apexX, 0.31, apexZ));
  m.add(box(0.016, 0.12, 0.135, iron, apexX, 0.315, apexZ));

  // 4. Навес каменотёсов с дощатой кровлей (префаб buildTimberCanopy), верстаком и киркой
  m.add(
    buildTimberCanopy({
      x: -0.28,
      z: 0.26,
      baseY: 0.04,
      postSpanX: 0.22,
      postSpanZ: 0.24,
      postH: 0.28,
      roofSpanX: 0.28,
      roofHeight: 0.11,
      roofLengthZ: 0.3,
    }),
  );

  // 5. Штабель готовых тёсаных каменных блоков на деревянных слегах (справа спереди)
  m.add(box(0.28, 0.024, 0.2, darkWood, 0.25, 0.052, 0.28, 0, "wood"));
  for (const [bx, by, bz, w, h, d, col] of Array.of(
    Array.of(0.18, 0.098, 0.23, 0.12, 0.068, 0.085, hewnPale),
    Array.of(0.32, 0.098, 0.23, 0.12, 0.068, 0.085, hewnStone),
    Array.of(0.18, 0.098, 0.33, 0.12, 0.068, 0.085, hewnStone),
    Array.of(0.32, 0.098, 0.33, 0.12, 0.068, 0.085, hewnPale),
    Array.of(0.21, 0.162, 0.28, 0.11, 0.06, 0.12, hewnPale),
    Array.of(0.31, 0.162, 0.28, 0.09, 0.06, 0.12, hewnStone),
  )) {
    m.add(box(w, h, d, col, bx, by, bz, 0, "soil"));
  }

  return { group: m, rotor: medRotor };
}

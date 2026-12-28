import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildSawPitTimberRoof(
  spanX,
  height,
  lengthZ,
  roofTint,
  gableTint,
  ridgeColor,
  x,
  y,
  z,
) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  const innerW = spanX - 0.04;
  const innerD = lengthZ - 0.04;
  const gableH = height * (innerW / spanX);
  roof.add(pitchedRoof(innerW, gableH, innerD, gableTint, 0, 0, 0, "wood"));
  roof.add(pitchedRoof(spanX, height, lengthZ, roofTint, 0, 0.005, 0, "wood"));

  const ridgeLog = cyl(
    0.016,
    0.016,
    lengthZ + 0.018,
    8,
    ridgeColor,
    0,
    height + 0.008,
    0,
  );
  ridgeLog.rotation.x = Math.PI / 2;
  roof.add(ridgeLog);

  const slopeAngle = Math.atan2(height, spanX / 2);
  const slopeLen = Math.hypot(spanX / 2, height);
  for (const endZ of Array.of(-lengthZ / 2 + 0.008, lengthZ / 2 - 0.008)) {
    for (const side of Array.of(-1, 1)) {
      const barge = box(
        slopeLen,
        0.016,
        0.014,
        ridgeColor,
        side * (spanX / 4),
        height / 2 + 0.003,
        endZ,
      );
      barge.rotation.z = -side * slopeAngle;
      roof.add(barge);
    }
  }

  return roof;
}

export function buildSawPit(g) {
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const boardTint = 0x9c8770;
  const roofTint = 0x8c6d4f;
  const freshPlank = 0xd6c7a9;
  const cutCream = 0xe8dec8;
  const sawdust = 0xc49a45;
  const earthGround = 0x6e5c49;
  const yardGravel = 0x78736a;
  const bladeSteel = 0x94a3b8;
  const iron = 0x262626;

  // 1. Земляная площадка двора с гравийной отмосткой (верх на y = 0.036)
  g.add(box(0.88, 0.028, 0.88, earthGround, 0, 0.014, 0, 0, "soil"));
  g.add(box(0.82, 0.008, 0.82, yardGravel, 0, 0.032, 0, 0, "soil"));

  // 2. Углублённая пильная яма с бревенчатым окладом и мостками
  const pitX = -0.07;
  const pitZ = -0.06;

  g.add(box(0.5, 0.008, 0.34, 0x171717, pitX, 0.04, pitZ));
  g.add(
    box(0.18, 0.014, 0.14, sawdust, pitX + 0.04, 0.048, pitZ, 0, "soil"),
  );

  for (let row = 0; row < 2; row++) {
    const ry = 0.05 + row * 0.028;
    const col = row === 0 ? darkWood : agedWood;

    for (const dz of Array.of(-0.185, 0.185)) {
      const sideLog = cyl(0.017, 0.017, 0.56, 8, col, pitX, ry, pitZ + dz);
      sideLog.rotation.z = Math.PI / 2;
      g.add(sideLog);
    }
    for (const dx of Array.of(-0.26, 0.26)) {
      const endLog = cyl(0.017, 0.017, 0.41, 8, col, pitX + dx, ry, pitZ);
      endLog.rotation.x = Math.PI / 2;
      g.add(endLog);
    }
  }

  // Продольные мостки верхнего пильщика поверх сруба
  for (const dz of Array.of(-0.145, 0.145)) {
    g.add(
      box(
        0.52,
        0.016,
        0.062,
        boardTint,
        pitX,
        0.096,
        pitZ + dz,
        0,
        "wood",
      ),
    );
  }

  // Приставная лестница нижнего пильщика у правого торца ямы
  for (const lz of Array.of(-0.035, 0.035)) {
    const rail = box(
      0.16,
      0.013,
      0.013,
      darkWood,
      pitX + 0.21,
      0.072,
      pitZ + lz,
    );
    rail.rotation.z = -0.58;
    g.add(rail);
  }
  for (let s = 0; s < 3; s++) {
    g.add(
      box(
        0.012,
        0.01,
        0.08,
        agedWood,
        pitX + 0.165 + s * 0.04,
        0.048 + s * 0.025,
        pitZ,
      ),
    );
  }

  // 3. Поперечные дубовые лежни и обтёсанный ствол на пилении
  for (const dx of Array.of(-0.23, 0.08)) {
    g.add(
      box(0.046, 0.038, 0.42, darkWood, dx, 0.123, pitZ, 0, "wood"),
    );
    g.add(box(0.054, 0.02, 0.14, iron, dx, 0.148, pitZ));
  }

  const log = cyl(0.062, 0.062, 0.56, 12, weatheredTimber, pitX, 0.2, pitZ);
  log.rotation.z = Math.PI / 2;
  g.add(log);

  const logCore = cyl(0.052, 0.052, 0.572, 12, cutCream, pitX, 0.2, pitZ);
  logCore.rotation.z = Math.PI / 2;
  g.add(logCore);

  g.add(box(0.3, 0.12, 0.01, 0x1e293b, pitX - 0.11, 0.2, pitZ));
  g.add(box(0.034, 0.048, 0.018, darkWood, pitX - 0.18, 0.272, pitZ));

  // 4. Возвратно-поступательное движение продольной пилы
  const rotor = new THREE.Group();
  rotor.position.set(pitX + 0.045, 0.26, pitZ);

  const sawBlade = box(0.044, 0.33, 0.008, bladeSteel, 0, -0.02, 0);
  sawBlade.rotation.z = -0.1;
  rotor.add(sawBlade);

  rotor.add(box(0.022, 0.022, 0.17, darkWood, -0.018, 0.142, 0));
  rotor.add(box(0.038, 0.032, 0.065, agedWood, 0.018, -0.182, 0));

  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";
  g.userData.rotorMode = "reciprocating";
  g.userData.rotorAmp = 0.05;

  // 5. Открытый навес на брёвнах-стойках с тёсовой крышей
  for (const dx of Array.of(-0.36, 0.22)) {
    for (const dz of Array.of(-0.31, 0.19)) {
      g.add(cyl(0.02, 0.024, 0.48, 8, darkWood, dx, 0.268, dz));
    }
    g.add(box(0.03, 0.03, 0.54, darkWood, dx, 0.51, pitZ));
  }

  for (const [bx, rot] of Array.of(
    Array.of(-0.31, -0.68),
    Array.of(0.17, 0.68),
  )) {
    const brace = box(0.02, 0.13, 0.02, darkWood, bx, 0.46, 0.19);
    brace.rotation.z = rot;
    g.add(brace);
  }

  g.add(
    buildSawPitTimberRoof(
      0.68,
      0.22,
      0.58,
      roofTint,
      boardTint,
      darkWood,
      pitX,
      0.525,
      pitZ,
    ),
  );

  // 6. Штабель готовых струганых досок на прокладках (слева спереди)
  g.add(box(0.4, 0.022, 0.16, darkWood, -0.15, 0.039, 0.33, 0, "wood"));
  for (let row = 0; row < 3; row++) {
    const py = 0.062 + row * 0.036;
    g.add(
      box(0.38, 0.022, 0.145, freshPlank, -0.15, py, 0.33, 0, "wood"),
    );
    if (row < 2) {
      g.add(box(0.022, 0.013, 0.155, darkWood, -0.27, py + 0.018, 0.33));
      g.add(box(0.022, 0.013, 0.155, darkWood, -0.03, py + 0.018, 0.33));
    }
  }

  // 7. Запас кругляка на слегах справа + горка опилок с деревянной лопатой
  g.add(box(0.21, 0.02, 0.44, darkWood, 0.335, 0.038, -0.06, 0, "wood"));
  for (const [lx, ly] of Array.of(
    Array.of(0.285, 0.09),
    Array.of(0.385, 0.09),
    Array.of(0.335, 0.162),
  )) {
    const spareLog = cyl(0.044, 0.044, 0.44, 10, weatheredTimber, lx, ly, -0.06);
    spareLog.rotation.x = Math.PI / 2;
    g.add(spareLog);

    const endF = cyl(0.035, 0.035, 0.008, 10, cutCream, lx, ly, 0.162);
    endF.rotation.x = Math.PI / 2;
    g.add(endF);
  }

  g.add(
    box(0.19, 0.05, 0.14, sawdust, 0.28, 0.053, 0.33, 0, "soil"),
  );
  g.add(
    box(0.12, 0.035, 0.09, cutCream, 0.28, 0.09, 0.33, 0, "soil"),
  );
  g.add(box(0.044, 0.06, 0.012, agedWood, 0.16, 0.062, 0.33));
  const shovel = box(0.015, 0.21, 0.015, weatheredTimber, 0.16, 0.165, 0.35);
  shovel.rotation.x = 0.24;
  g.add(shovel);

  return 0.82;
}

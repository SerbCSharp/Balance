import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildTimberCanopy, buildLogPile } from "../../prefabs/era1Prefabs.js";

export function addSawPitPlankStack(parent, x, z, bearerColor, plankColor) {
  parent.add(box(0.32, 0.022, 0.16, bearerColor, x, 0.039, z, 0, "wood"));
  for (let row = 0; row < 3; row++) {
    const py = 0.062 + row * 0.036;
    parent.add(box(0.3, 0.022, 0.145, plankColor, x, py, z, 0, "wood"));
    if (row < 2) {
      parent.add(box(0.022, 0.013, 0.155, bearerColor, x - 0.1, py + 0.018, z));
      parent.add(box(0.022, 0.013, 0.155, bearerColor, x + 0.1, py + 0.018, z));
    }
  }
}

export function buildSawPitMedieval() {
  const m = new THREE.Group();
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const boardTint = 0x9c8770;
  const freshPlank = 0xd6c7a9;
  const cutCream = 0xe8dec8;
  const sawdust = 0xc49a45;
  const earthGround = 0x6e5c49;
  const yardGravel = 0x78736a;
  const bladeSteel = 0x94a3b8;
  const iron = 0x262626;

  // 1. Земляная площадка двора с гравийной отмосткой (верх на y = 0.036)
  m.add(box(0.88, 0.028, 0.88, earthGround, 0, 0.014, 0, 0, "soil"));
  m.add(box(0.82, 0.008, 0.82, yardGravel, 0, 0.032, 0, 0, "soil"));

  // 2. Углублённая пильная яма с бревенчатым окладом и мостками
  const pitX = -0.07;
  const pitZ = -0.06;

  m.add(box(0.5, 0.008, 0.34, 0x171717, pitX, 0.04, pitZ));
  m.add(box(0.18, 0.014, 0.14, sawdust, pitX + 0.04, 0.048, pitZ, 0, "soil"));

  for (let row = 0; row < 2; row++) {
    const ry = 0.05 + row * 0.028;
    const col = row === 0 ? darkWood : agedWood;

    for (const dz of Array.of(-0.185, 0.185)) {
      const sideLog = cyl(0.017, 0.017, 0.56, 8, col, pitX, ry, pitZ + dz);
      sideLog.rotation.z = Math.PI / 2;
      m.add(sideLog);
    }
    for (const dx of Array.of(-0.26, 0.26)) {
      const endLog = cyl(0.017, 0.017, 0.41, 8, col, pitX + dx, ry, pitZ);
      endLog.rotation.x = Math.PI / 2;
      m.add(endLog);
    }
  }

  for (const dz of Array.of(-0.145, 0.145)) {
    m.add(
      box(0.52, 0.016, 0.062, boardTint, pitX, 0.096, pitZ + dz, 0, "wood"),
    );
  }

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
    m.add(rail);
  }
  for (let s = 0; s < 3; s++) {
    m.add(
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
    m.add(box(0.046, 0.038, 0.42, darkWood, dx, 0.123, pitZ, 0, "wood"));
    m.add(box(0.054, 0.02, 0.14, iron, dx, 0.148, pitZ));
  }

  const log = cyl(0.062, 0.062, 0.56, 12, weatheredTimber, pitX, 0.2, pitZ);
  log.rotation.z = Math.PI / 2;
  m.add(log);

  const logCore = cyl(0.052, 0.052, 0.572, 12, cutCream, pitX, 0.2, pitZ);
  logCore.rotation.z = Math.PI / 2;
  m.add(logCore);

  m.add(box(0.3, 0.12, 0.01, 0x1e293b, pitX - 0.11, 0.2, pitZ));
  m.add(box(0.034, 0.048, 0.018, darkWood, pitX - 0.18, 0.272, pitZ));

  // 4. Возвратно-поступательное движение продольной пилы
  const rotor = new THREE.Group();
  rotor.position.set(pitX + 0.045, 0.26, pitZ);
  rotor.userData.rotorMode = "reciprocating";
  rotor.userData.rotorAxis = "y";
  rotor.userData.rotorAmp = 0.045;

  const sawBlade = box(0.044, 0.33, 0.008, bladeSteel, 0, -0.02, 0);
  sawBlade.rotation.z = -0.1;
  rotor.add(sawBlade);

  rotor.add(box(0.022, 0.022, 0.17, darkWood, -0.018, 0.142, 0));
  rotor.add(box(0.038, 0.032, 0.065, agedWood, 0.018, -0.182, 0));
  m.add(rotor);

  // 5. Открытый навес с тёсовой крышей
  m.add(
    buildTimberCanopy({
      x: pitX,
      z: pitZ,
      baseY: 0.03,
      postSpanX: 0.58,
      postSpanZ: 0.5,
      postH: 0.495,
      postSize: 0.036,
      roofSpanX: 0.68,
      roofHeight: 0.22,
      roofLengthZ: 0.58,
    }),
  );

  for (const dx of Array.of(-0.36, 0.22)) {
    m.add(box(0.03, 0.03, 0.54, darkWood, dx, 0.51, pitZ));
  }
  for (const [bx, rot] of Array.of(
    Array.of(-0.31, -0.68),
    Array.of(0.17, 0.68),
  )) {
    const brace = box(0.02, 0.13, 0.02, darkWood, bx, 0.46, 0.19);
    brace.rotation.z = rot;
    m.add(brace);
  }

  // 6. Штабель готовых струганых досок
  addSawPitPlankStack(m, -0.15, 0.33, darkWood, freshPlank);

  // 7. Запас кругляка на слегах справа + горка опилок с деревянной лопатой
  m.add(box(0.21, 0.02, 0.44, darkWood, 0.335, 0.038, -0.06, 0, "wood"));
  m.add(
    buildLogPile({
      length: 0.44,
      radius: 0.044,
      segments: 10,
      logs: Array.of(
        Array.of(0.285, 0.09, -0.06),
        Array.of(0.385, 0.09, -0.06),
        Array.of(0.335, 0.162, -0.06),
      ),
    }),
  );

  m.add(box(0.19, 0.05, 0.14, sawdust, 0.28, 0.053, 0.33, 0, "soil"));
  m.add(box(0.12, 0.035, 0.09, cutCream, 0.28, 0.09, 0.33, 0, "soil"));
  m.add(box(0.044, 0.06, 0.012, agedWood, 0.16, 0.062, 0.33));
  const shovel = box(0.015, 0.21, 0.015, weatheredTimber, 0.16, 0.165, 0.35);
  shovel.rotation.x = 0.24;
  m.add(shovel);

  return { group: m, rotor };
}

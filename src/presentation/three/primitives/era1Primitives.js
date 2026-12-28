import * as THREE from "three";
import { box, cyl } from "./corePrimitives.js";

/** Каменный фундамент/цоколь I эпохи с бутовой кладкой по бокам и накрывочной карнизной плитой сверху */
export function stonePlinth(
  w,
  h,
  d,
  wallColor,
  capColor,
  x = 0,
  y = 0,
  z = 0,
  capH = 0.014,
  overhang = 0.012,
) {
  const g = new THREE.Group();
  const bodyH = Math.max(0.01, h - capH);
  g.add(box(w, bodyH, d, wallColor, 0, -capH * 0.5, 0, 0, "stone"));
  g.add(
    box(
      w + overhang * 2,
      capH,
      d + overhang * 2,
      capColor,
      0,
      bodyH * 0.5,
      0,
      0,
      "soil",
    ),
  );
  g.position.set(x, y, z);
  return g;
}

/** Ажурное спицованное водяное колесо с двумя сегментными ободами, радиальными спицами и лопатками */
export function waterWheel(
  radius,
  width,
  rimColor,
  spokeColor,
  paddleColor,
  x,
  y,
  z,
  bladeCount = 12,
  hubColor = 0x1e293b,
) {
  const g = new THREE.Group();
  const halfSpan = Math.max(0.01, width * 0.5 - 0.008);
  const rimThick = Math.max(0.014, radius * 0.11);
  const spokeCount = 8;
  const segCount = 16;
  const segLen = (2 * Math.PI * radius) / segCount + 0.004;

  for (const ox of [-halfSpan, halfSpan]) {
    for (let i = 0; i < segCount; i++) {
      const a = (i * Math.PI * 2) / segCount;
      const seg = box(
        0.014,
        rimThick,
        segLen,
        rimColor,
        ox,
        Math.cos(a) * (radius - rimThick * 0.5),
        Math.sin(a) * (radius - rimThick * 0.5),
      );
      seg.rotation.x = a;
      g.add(seg);
    }
  }

  const spokeLen = Math.max(0.02, radius - rimThick);
  for (const ox of [-halfSpan, halfSpan]) {
    for (let i = 0; i < spokeCount; i++) {
      const a = (i * Math.PI * 2) / spokeCount;
      const spoke = box(
        0.01,
        spokeLen,
        0.011,
        spokeColor,
        ox,
        Math.cos(a) * (spokeLen * 0.5),
        Math.sin(a) * (spokeLen * 0.5),
      );
      spoke.rotation.x = a;
      g.add(spoke);
    }
  }

  const paddleR = radius - rimThick * 0.65;
  const paddleDepth = Math.max(0.024, radius * 0.19);
  for (let i = 0; i < bladeCount; i++) {
    const a = (i * Math.PI * 2) / bladeCount;
    const paddle = box(
      width - 0.01,
      paddleDepth,
      0.009,
      paddleColor,
      0,
      Math.cos(a) * paddleR,
      Math.sin(a) * paddleR,
    );
    paddle.rotation.x = a;
    g.add(paddle);
  }

  const hub = cyl(0.024, 0.024, width + 0.014, 10, hubColor, 0, 0, 0);
  hub.rotation.z = Math.PI / 2;
  g.add(hub);
  g.position.set(x, y, z);
  return g;
}

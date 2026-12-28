import * as THREE from "three";
import {
  box,
  cyl,
  pitchedRoof,
  getCachedGeometry,
  getStandardMaterial,
} from "./corePrimitives.js";

/** Полуциркульная ренессансная арка без Z-fighting на внутреннем своде */
export function romanArch(
  innerR,
  thickness,
  depth,
  color,
  x = 0,
  y = 0,
  z = 0,
  keystoneColor = 0xf8fafc,
) {
  const g = new THREE.Group();
  const outerW = (innerR + thickness) * 2;
  const topH = innerR + thickness;
  const bodyInnerR = innerR + 0.002;
  const key = "arch_solid_" + innerR + "_" + thickness + "_" + depth;

  const geo = getCachedGeometry(key, () => {
    const shape = new THREE.Shape();
    shape.moveTo(-outerW / 2, 0);
    shape.lineTo(-bodyInnerR, 0);
    shape.absarc(0, 0, bodyInnerR, Math.PI, 0, true);
    shape.lineTo(outerW / 2, 0);
    shape.lineTo(outerW / 2, topH);
    shape.lineTo(-outerW / 2, topH);
    shape.closePath();

    const extrude = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: false,
      curveSegments: 14,
    });
    extrude.translate(0, 0, -depth / 2);
    return extrude;
  });

  g.add(new THREE.Mesh(geo, getStandardMaterial(color, 0.85)));

  const ringKey = "arch_ring_" + innerR + "_" + thickness + "_" + depth;
  const ringGeo = getCachedGeometry(ringKey, () => {
    const rOuter = innerR + thickness * 0.45;
    const shape = new THREE.Shape();
    shape.absarc(0, 0, rOuter, 0, Math.PI, false);
    shape.lineTo(-innerR, 0);
    shape.absarc(0, 0, innerR, Math.PI, 0, true);
    shape.closePath();

    const extrude = new THREE.ExtrudeGeometry(shape, {
      depth: depth + 0.008,
      bevelEnabled: false,
      curveSegments: 14,
    });
    extrude.translate(0, 0, -(depth + 0.008) / 2);
    return extrude;
  });
  g.add(new THREE.Mesh(ringGeo, getStandardMaterial(keystoneColor, 0.82)));

  g.add(
    box(
      thickness * 0.85,
      thickness * 1.15,
      depth + 0.016,
      keystoneColor,
      0,
      innerR + thickness * 0.48,
      0,
    ),
  );

  g.position.set(x, y, z);
  return g;
}

/** Единый бесшовный арочный проём огня */
export function solidArchGlow(
  innerR,
  legH,
  depth,
  color,
  emissive,
  x = 0,
  y = 0,
  z = 0,
  emissiveIntensity = 0.45,
) {
  const geo = getCachedGeometry(
    "solid_arch_glow_" + innerR + "_" + legH + "_" + depth,
    () => {
      const shape = new THREE.Shape();
      shape.moveTo(-innerR, 0);
      shape.lineTo(-innerR, legH);
      shape.absarc(0, legH, innerR, Math.PI, 0, true);
      shape.lineTo(innerR, 0);
      shape.closePath();

      const extrude = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: false,
        curveSegments: 14,
      });
      extrude.translate(0, 0, -depth / 2);
      return extrude;
    },
  );

  const mat = getStandardMaterial(color, 0.38, emissive, emissiveIntensity);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  return mesh;
}

/** Классическая колонна с базой, стволом с энтазисом и капителью */
export function renaissanceColumn(
  radius,
  height,
  color,
  x = 0,
  y = 0,
  z = 0,
  trimColor = 0xe2e8f0,
) {
  const g = new THREE.Group();
  const baseH = 0.016;
  const capH = 0.018;
  const shaftH = Math.max(0.02, height - baseH - capH);

  g.add(box(radius * 2.7, baseH, radius * 2.7, trimColor, 0, baseH / 2, 0));
  g.add(
    cyl(radius * 0.86, radius, shaftH, 12, color, 0, baseH + shaftH / 2, 0),
  );
  g.add(
    cyl(
      radius * 1.35,
      radius * 0.9,
      capH * 0.6,
      12,
      trimColor,
      0,
      height - capH * 0.7,
      0,
    ),
  );
  g.add(
    box(
      radius * 2.8,
      capH * 0.45,
      radius * 2.8,
      trimColor,
      0,
      height - capH * 0.22,
      0,
    ),
  );

  g.position.set(x, y, z);
  return g;
}

/** Ренессансное окно с контрастным сандриком */
export function pedimentWindow(
  w,
  h,
  x,
  y,
  z,
  {
    frameColor = 0x94a3b8,
    pedimentColor = 0xcbd5e1,
    glassColor = 0xfef08a,
    emissive = 0xf59e0b,
  } = {},
) {
  const g = new THREE.Group();
  g.add(box(w + 0.024, h + 0.024, 0.02, frameColor, 0, 0, 0));
  g.add(box(w, h, 0.024, glassColor, 0, 0, 0.002, emissive));
  g.add(box(w + 0.04, 0.014, 0.034, pedimentColor, 0, -h / 2 - 0.012, 0.006));
  g.add(box(w + 0.042, 0.012, 0.034, frameColor, 0, h / 2 + 0.014, 0.006));
  g.add(
    pitchedRoof(w + 0.044, 0.026, 0.032, pedimentColor, 0, h / 2 + 0.02, 0.006),
  );
  g.position.set(x, y, z);
  return g;
}

/** Каменная балюстрада с резными балясинами */
export function balustrade(
  length,
  x,
  y,
  z,
  rotY = 0,
  color = 0xcbd5e1,
  topColor = 0xf8fafc,
) {
  const g = new THREE.Group();
  g.add(box(length, 0.014, 0.032, color, 0, 0.007, 0));
  g.add(box(length + 0.012, 0.014, 0.038, topColor, 0, 0.056, 0));
  const count = Math.max(2, Math.floor(length / 0.042));
  const step = (length - 0.03) / count;
  for (let i = 0; i <= count; i++) {
    const bx = -length / 2 + 0.015 + i * step;
    g.add(cyl(0.008, 0.011, 0.036, 8, topColor, bx, 0.032, 0));
  }
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  return g;
}

/** Рельефная черепичная кровля с рядами черепицы coppi */
export function tiledRoof(w, h, d, roofColor, ridgeColor, x = 0, y = 0, z = 0) {
  const g = new THREE.Group();
  g.add(pitchedRoof(w, h, d, roofColor, 0, 0, 0));
  g.add(box(0.028, 0.028, d + 0.014, ridgeColor, 0, h, 0));
  const slopeLen = Math.hypot(w / 2, h);
  const slopeAngle = Math.atan2(h, w / 2);
  const ribs = Math.max(3, Math.floor(d / 0.085));
  for (let i = 0; i < ribs; i++) {
    const rz = -d / 2 + 0.05 + (i * (d - 0.1)) / Math.max(1, ribs - 1);
    for (const side of [-1, 1]) {
      const rib = cyl(
        0.008,
        0.01,
        slopeLen * 0.94,
        6,
        ridgeColor,
        side * (w / 4),
        h / 2 - 0.001,
        rz,
      );
      rib.rotation.z = side * (Math.PI / 2 - slopeAngle);
      g.add(rib);
    }
  }
  g.position.set(x, y, z);
  return g;
}

import * as THREE from "three";
import { getTexturedMaterial } from "./proceduralTextures.js";

const materialCache = new Map();
const geometryCache = new Map();
const WARM_NEUTRAL = new THREE.Color(0xd6d3cb);
const COLOR_SOFTEN = 0.12;

function getCachedGeometry(key, factory) {
  let geo = geometryCache.get(key);
  if (!geo) {
    geo = factory();
    geo.userData.shared = true;
    geometryCache.set(key, geo);
  }
  return geo;
}

function getStandardMaterial(
  color,
  roughness = 0.9,
  emissive = 0x000000,
  emissiveIntensity = 0.45,
) {
  const key =
    color + "_" + roughness + "_" + emissive + "_" + emissiveIntensity;
  let mat = materialCache.get(key);
  if (!mat) {
    const baseColor = new THREE.Color(color);
    if (!emissive) {
      baseColor.lerp(WARM_NEUTRAL, COLOR_SOFTEN);
    }

    mat = new THREE.MeshStandardMaterial({
      color: baseColor,
      roughness,
      emissive,
      emissiveIntensity: emissive ? emissiveIntensity : 0,
    });
    mat.userData.shared = true;
    materialCache.set(key, mat);
  }
  return mat;
}

export function getGlassDomeMaterial(color = 0xbae6fd, emissive = 0x0284c7) {
  const key = "glass_dome_" + color + "_" + emissive;
  let mat = materialCache.get(key);
  if (!mat) {
    mat = new THREE.MeshStandardMaterial({
      color,
      emissive,
      emissiveIntensity: 0.28,
      roughness: 0.15,
      metalness: 0.2,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    mat.userData.shared = true;
    materialCache.set(key, mat);
  }
  return mat;
}

function applyBoxWorldUV(geo, w, h, d, tileScale = 5.5) {
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const norm = geo.attributes.normal;
  if (!pos || !uv || !norm) return;

  const halfW = w * 0.5;
  const halfH = h * 0.5;
  const halfD = d * 0.5;

  for (let i = 0; i < uv.count; i++) {
    const nx = norm.getX(i);
    const ny = norm.getY(i);
    const nz = norm.getZ(i);
    const px = pos.getX(i);
    const py = pos.getY(i);
    const pz = pos.getZ(i);

    if (ny > 0.5) {
      const u = (px + halfW) * tileScale;
      const v = (halfH + (halfD - pz)) * tileScale;
      uv.setXY(i, u, v);
    } else if (ny < -0.5) {
      const u = (px + halfW) * tileScale;
      const v = (-halfH - (halfD - pz)) * tileScale;
      uv.setXY(i, u, v);
    } else if (nz > 0.5) {
      uv.setXY(i, (px + halfW) * tileScale, py * tileScale);
    } else if (nx > 0.5) {
      uv.setXY(i, (w + (halfD - pz)) * tileScale, py * tileScale);
    } else if (nz < -0.5) {
      uv.setXY(i, (w + d + (halfW - px)) * tileScale, py * tileScale);
    } else {
      uv.setXY(i, (2 * w + d + (pz + halfD)) * tileScale, py * tileScale);
    }
  }
  uv.needsUpdate = true;
}

export function box(
  w,
  h,
  d,
  color,
  x = 0,
  y = 0,
  z = 0,
  emissive = 0x000000,
  surfaceType = null,
) {
  const geoKey = surfaceType
    ? "box_uv_" + w + "_" + h + "_" + d
    : "box_" + w + "_" + h + "_" + d;
  const geo = getCachedGeometry(geoKey, () => {
    const g = new THREE.BoxGeometry(w, h, d);
    g.userData.isSmallDetail =
      Math.max(w, h, d) < 0.14 || Math.min(w, h, d) < 0.032;
    if (surfaceType) {
      applyBoxWorldUV(g, w, h, d);
    }
    return g;
  });
  const bump = surfaceType === "stone" ? 0.065 : 0.018;
  const mat = surfaceType
    ? getTexturedMaterial(surfaceType, color, {
        roughness: 0.9,
        bumpScale: bump,
      })
    : getStandardMaterial(color, 0.9, emissive);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  return mesh;
}

export function cyl(rt, rb, h, seg, color, x = 0, y = 0, z = 0) {
  const geo = getCachedGeometry(
    "cyl_" + rt + "_" + rb + "_" + h + "_" + seg,
    () => {
      const g = new THREE.CylinderGeometry(rt, rb, h, seg);
      const maxR = Math.max(rt, rb);
      g.userData.isSmallDetail = maxR < 0.035 && h < 0.25;
      return g;
    },
  );
  const mesh = new THREE.Mesh(geo, getStandardMaterial(color, 0.9));
  mesh.position.set(x, y, z);
  return mesh;
}

export function cone(r, h, seg, color, x = 0, y = 0, z = 0) {
  const geo = getCachedGeometry("cone_" + r + "_" + h + "_" + seg, () => {
    const g = new THREE.ConeGeometry(r, h, seg);
    g.userData.isSmallDetail = r < 0.04 && h < 0.1;
    return g;
  });
  const mesh = new THREE.Mesh(geo, getStandardMaterial(color, 0.88));
  mesh.position.set(x, y, z);
  return mesh;
}

export function pitchedRoof(
  w,
  h,
  d,
  color,
  x = 0,
  y = 0,
  z = 0,
  surfaceType = null,
) {
  const geo = getCachedGeometry("roof_" + w + "_" + h + "_" + d, () => {
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2, 0);
    shape.lineTo(w / 2, 0);
    shape.lineTo(0, h);
    shape.closePath();

    const g = new THREE.ExtrudeGeometry(shape, {
      depth: d,
      bevelEnabled: false,
    });
    g.translate(0, 0, -d / 2);

    const pos = g.attributes.position;
    const uv = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      uv[i * 2] = (pos.getZ(i) + d / 2) / Math.max(0.01, d);
      uv[i * 2 + 1] = pos.getY(i) / Math.max(0.01, h);
    }
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    return g;
  });

  const mat = surfaceType
    ? getTexturedMaterial(surfaceType, color, {
        roughness: 0.94,
        bumpScale: 0.024,
      })
    : getStandardMaterial(color, 0.88);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  return mesh;
}

export function windowBox(
  w,
  h,
  x,
  y,
  z,
  frameColor = 0x451a03,
  glassColor = 0xfef08a,
  emissive = 0xf59e0b,
) {
  const g = new THREE.Group();
  g.add(box(w, h, 0.022, glassColor, x, y, z, emissive));
  g.add(box(w + 0.005, 0.014, 0.032, frameColor, x, y, z + 0.006));
  g.add(box(0.014, h + 0.005, 0.032, frameColor, x, y, z + 0.006));
  return g;
}

export function fenceBox(
  posts,
  rails,
  postColor,
  railColor,
  postW = 0.026,
  postH = 0.12,
  postY = 0.08,
  railYs = Array.of(0.06, 0.105),
  railT = 0.015,
) {
  const g = new THREE.Group();
  for (const [px, pz] of posts) {
    g.add(box(postW, postH, postW, postColor, px, postY, pz));
  }
  for (const ry of railYs) {
    for (const [w, d, x, z] of rails) {
      g.add(box(w || railT, railT, d || railT, railColor, x, ry, z));
    }
  }
  return g;
}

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

import * as THREE from "three";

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

function getStandardMaterial(color, roughness = 0.9, emissive = 0x000000) {
  const key = `${color}_${roughness}_${emissive}`;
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
      emissiveIntensity: emissive ? 0.45 : 0,
    });
    mat.userData.shared = true;
    materialCache.set(key, mat);
  }
  return mat;
}

export function getGlassDomeMaterial(color = 0xbae6fd, emissive = 0x0284c7) {
  const key = `glass_dome_${color}_${emissive}`;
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

export function box(w, h, d, color, x = 0, y = 0, z = 0, emissive = 0x000000) {
  const geo = getCachedGeometry(`box_${w}_${h}_${d}`, () => {
    const g = new THREE.BoxGeometry(w, h, d);
    g.userData.isSmallDetail =
      Math.max(w, h, d) < 0.14 || Math.min(w, h, d) < 0.032;
    return g;
  });
  const mat = getStandardMaterial(color, 0.9, emissive);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  return mesh;
}

export function cyl(rt, rb, h, seg, color, x = 0, y = 0, z = 0) {
  const geo = getCachedGeometry(`cyl_${rt}_${rb}_${h}_${seg}`, () => {
    const g = new THREE.CylinderGeometry(rt, rb, h, seg);
    const maxR = Math.max(rt, rb);
    g.userData.isSmallDetail = maxR < 0.035 && h < 0.25;
    return g;
  });
  const mesh = new THREE.Mesh(geo, getStandardMaterial(color, 0.9));
  mesh.position.set(x, y, z);
  return mesh;
}

export function cone(r, h, seg, color, x = 0, y = 0, z = 0) {
  const geo = getCachedGeometry(`cone_${r}_${h}_${seg}`, () => {
    const g = new THREE.ConeGeometry(r, h, seg);
    g.userData.isSmallDetail = r < 0.04 && h < 0.1;
    return g;
  });
  const mesh = new THREE.Mesh(geo, getStandardMaterial(color, 0.88));
  mesh.position.set(x, y, z);
  return mesh;
}

export function pitchedRoof(w, h, d, color, x = 0, y = 0, z = 0) {
  const geo = getCachedGeometry(`roof_${w}_${h}_${d}`, () => {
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
    return g;
  });

  const mesh = new THREE.Mesh(geo, getStandardMaterial(color, 0.88));
  mesh.position.set(x, y, z);
  return mesh;
}

export function windowBox(w, h, x, y, z, frameColor = 0x451a03, glassColor = 0xfef08a, emissive = 0xf59e0b) {
  const g = new THREE.Group();
  g.add(box(w, h, 0.022, glassColor, x, y, z, emissive));
  g.add(box(w + 0.005, 0.014, 0.032, frameColor, x, y, z + 0.006));
  g.add(box(0.014, h + 0.005, 0.032, frameColor, x, y, z + 0.006));
  return g;
}

export function fenceBox(posts, rails, postColor, railColor, postW = 0.026, postH = 0.12, postY = 0.08, railYs = Array.of(0.06, 0.105), railT = 0.015) {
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

import * as THREE from "three";

const materialCache = new Map();
const WARM_NEUTRAL = new THREE.Color(0xd6d3cb);
const COLOR_SOFTEN = 0.12;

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
    materialCache.set(key, mat);
  }
  return mat;
}

export function box(w, h, d, color, x = 0, y = 0, z = 0, emissive = 0x000000) {
  const mat = getStandardMaterial(color, 0.9, emissive);
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  return mesh;
}

export function cyl(rt, rb, h, seg, color, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(rt, rb, h, seg),
    getStandardMaterial(color, 0.9),
  );
  mesh.position.set(x, y, z);
  return mesh;
}

export function cone(r, h, seg, color, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(
    new THREE.ConeGeometry(r, h, seg),
    getStandardMaterial(color, 0.88),
  );
  mesh.position.set(x, y, z);
  return mesh;
}

export function pitchedRoof(w, h, d, color, x = 0, y = 0, z = 0) {
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, 0);
  shape.lineTo(w / 2, 0);
  shape.lineTo(0, h);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: d,
    bevelEnabled: false,
  });
  geo.translate(0, 0, -d / 2);

  const mesh = new THREE.Mesh(geo, getStandardMaterial(color, 0.88));
  mesh.position.set(x, y, z);
  return mesh;
}

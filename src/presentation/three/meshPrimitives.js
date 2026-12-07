import * as THREE from "three";

export function box(w, h, d, color, x = 0, y = 0, z = 0, emissive = 0x000000) {
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.8,
    emissive,
    emissiveIntensity: emissive ? 0.55 : 0,
  });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  return mesh;
}

export function cyl(rt, rb, h, seg, color, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(rt, rb, h, seg),
    new THREE.MeshStandardMaterial({ color, roughness: 0.8 }),
  );
  mesh.position.set(x, y, z);
  return mesh;
}

export function cone(r, h, seg, color, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(
    new THREE.ConeGeometry(r, h, seg),
    new THREE.MeshStandardMaterial({ color, roughness: 0.78 }),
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

  const mesh = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({ color, roughness: 0.78 }),
  );
  mesh.position.set(x, y, z);
  return mesh;
}

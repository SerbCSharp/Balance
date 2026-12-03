import * as THREE from "three";

export const MATS = {
  road: new THREE.MeshStandardMaterial({ color: 0x7f8c8d, roughness: 0.85 }),
  roadEdge: new THREE.MeshStandardMaterial({ color: 0x636e72, roughness: 0.9 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x8d6e63, roughness: 0.75 }),
  darkWood: new THREE.MeshStandardMaterial({ color: 0x4e342e, roughness: 0.8 }),
  plaster: new THREE.MeshStandardMaterial({ color: 0xf7f1e3, roughness: 0.72 }),
  warmStone: new THREE.MeshStandardMaterial({
    color: 0xd1ccc0,
    roughness: 0.8,
  }),
  stone: new THREE.MeshStandardMaterial({ color: 0x7f8fa6, roughness: 0.85 }),
  brick: new THREE.MeshStandardMaterial({ color: 0xb33939, roughness: 0.72 }),
  roofRed: new THREE.MeshStandardMaterial({ color: 0xcd6133, roughness: 0.65 }),
  roofTile: new THREE.MeshStandardMaterial({
    color: 0xc0392b,
    roughness: 0.65,
  }),
  roofSlate: new THREE.MeshStandardMaterial({
    color: 0x34495e,
    roughness: 0.7,
  }),
  roofPurple: new THREE.MeshStandardMaterial({
    color: 0x8e44ad,
    roughness: 0.6,
  }),
  goldTent: new THREE.MeshStandardMaterial({ color: 0xf39c12, roughness: 0.6 }),
  breadLoaf: new THREE.MeshStandardMaterial({
    color: 0xe67e22,
    roughness: 0.55,
  }),
  windowWarm: new THREE.MeshStandardMaterial({
    color: 0xffeaa7,
    emissive: 0xfdcb6e,
    emissiveIntensity: 0.35,
    roughness: 0.3,
  }),
  bush: new THREE.MeshStandardMaterial({ color: 0x2ecc71, roughness: 0.8 }),
  wheat: new THREE.MeshStandardMaterial({ color: 0xf1c40f, roughness: 0.75 }),
  soil: new THREE.MeshStandardMaterial({ color: 0x6e472b, roughness: 0.95 }),
  sail: new THREE.MeshStandardMaterial({
    color: 0xfdfefe,
    roughness: 0.5,
    side: THREE.DoubleSide,
  }),
  ironDark: new THREE.MeshStandardMaterial({
    color: 0x576574,
    roughness: 0.4,
    metalness: 0.6,
  }),
  ironBright: new THREE.MeshStandardMaterial({
    color: 0x718093,
    roughness: 0.35,
    metalness: 0.7,
  }),
  brass: new THREE.MeshStandardMaterial({
    color: 0xe67e22,
    roughness: 0.35,
    metalness: 0.7,
  }),
  spireTeal: new THREE.MeshStandardMaterial({
    color: 0x1abc9c,
    roughness: 0.4,
  }),
  clay: new THREE.MeshStandardMaterial({ color: 0xb5651d, roughness: 0.9 }),
  ore: new THREE.MeshStandardMaterial({
    color: 0x4b5563,
    roughness: 0.75,
    metalness: 0.3,
  }),
  coal: new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.85,
    metalness: 0.2,
  }),
  wool: new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.95,
  }),
  clothes: new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    roughness: 0.7,
  }),
};

const GEO_CACHE = new Map();

export class ModelPrimitives {
  static getCachedGeometry(key, factory) {
    let geo = GEO_CACHE.get(key);
    if (!geo) {
      geo = factory();
      GEO_CACHE.set(key, geo);
    }
    return geo;
  }

  static boxGeo(w, h, d) {
    const key = `box_${w.toFixed(3)}_${h.toFixed(3)}_${d.toFixed(3)}`;
    return this.getCachedGeometry(key, () => new THREE.BoxGeometry(w, h, d));
  }

  static coneGeo(r, h, seg) {
    const key = `cone_${r.toFixed(3)}_${h.toFixed(3)}_${seg}`;
    return this.getCachedGeometry(key, () => new THREE.ConeGeometry(r, h, seg));
  }

  static cylGeo(rt, rb, h, seg) {
    const key = `cyl_${rt.toFixed(3)}_${rb.toFixed(3)}_${h.toFixed(3)}_${seg}`;
    return this.getCachedGeometry(
      key,
      () => new THREE.CylinderGeometry(rt, rb, h, seg),
    );
  }

  static box(w, h, d, mat, x = 0, y = h / 2, z = 0, castShadow = true) {
    const geo = this.boxGeo(w, h, d);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    return mesh;
  }

  static createPitchedRoof(
    width,
    length,
    height,
    mat,
    yBase,
    xOffset = 0,
    zOffset = 0,
  ) {
    const roofGroup = new THREE.Group();
    roofGroup.position.set(xOffset, yBase, zOffset);

    const halfW = width / 2;
    const slopeAngle = Math.atan2(height, halfW);
    const slopeLen = Math.hypot(halfW, height) + 0.12;
    const thickness = 0.08;
    const depth = length + 0.16;

    const slopeGeo = this.boxGeo(slopeLen, thickness, depth);

    const leftSlope = new THREE.Mesh(slopeGeo, mat);
    leftSlope.position.set(-halfW / 2 - 0.03, height / 2, 0);
    leftSlope.rotation.z = slopeAngle;
    leftSlope.castShadow = true;
    leftSlope.receiveShadow = true;

    const rightSlope = new THREE.Mesh(slopeGeo, mat);
    rightSlope.position.set(halfW / 2 + 0.03, height / 2, 0);
    rightSlope.rotation.z = -slopeAngle;
    rightSlope.castShadow = true;
    rightSlope.receiveShadow = true;

    const ridgeGeo = this.boxGeo(0.12, 0.1, length + 0.18);
    const ridge = new THREE.Mesh(ridgeGeo, MATS.darkWood);
    ridge.position.set(0, height + 0.02, 0);
    ridge.castShadow = true;

    const gableKey = `gable_${width.toFixed(3)}_${length.toFixed(3)}_${height.toFixed(3)}`;
    const gableGeo = this.getCachedGeometry(gableKey, () => {
      const shape = new THREE.Shape();
      shape.moveTo(-halfW, 0);
      shape.lineTo(halfW, 0);
      shape.lineTo(0, height);
      shape.closePath();
      return new THREE.ExtrudeGeometry(shape, {
        depth: length - 0.04,
        bevelEnabled: false,
      });
    });

    const gable = new THREE.Mesh(gableGeo, MATS.plaster);
    gable.position.set(0, 0, -(length - 0.04) / 2);
    gable.castShadow = true;
    gable.receiveShadow = true;

    roofGroup.add(gable, leftSlope, rightSlope, ridge);
    return roofGroup;
  }
}

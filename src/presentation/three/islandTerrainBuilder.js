import * as THREE from "three";
import {
  extractContourLoops,
  smoothLoopChaikin,
  loopArea,
} from "./coastContourBuilder.js";

export { buildNaturalZones } from "./naturalZonesBuilder.js";

function buildLayerMesh(grid, predicate, height, color, roughness, y) {
  const loops = extractContourLoops(grid, predicate).map((loop) =>
    smoothLoopChaikin(loop, 2),
  );
  if (loops.length === 0) return null;

  loops.sort((a, b) => Math.abs(loopArea(b)) - Math.abs(loopArea(a)));

  const outer = loops[0];
  if (loopArea(outer) < 0) outer.reverse();

  const shape = new THREE.Shape();
  shape.moveTo(outer[0].x, -outer[0].z);
  for (let i = 1; i < outer.length; i++) {
    shape.lineTo(outer[i].x, -outer[i].z);
  }
  shape.closePath();

  for (let k = 1; k < loops.length; k++) {
    const holePts = loops[k];
    if (loopArea(holePts) > 0) holePts.reverse();
    const hole = new THREE.Path();
    hole.moveTo(holePts[0].x, -holePts[0].z);
    for (let i = 1; i < holePts.length; i++) {
      hole.lineTo(holePts[i].x, -holePts[i].z);
    }
    hole.closePath();
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: false,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -height / 2, 0);

  const mat = new THREE.MeshStandardMaterial({ color, roughness });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = y;
  return mesh;
}

export function buildIslandTerrain(scene, grid) {
  const rockMesh = buildLayerMesh(
    grid,
    (t) => t.isLand,
    1.55,
    0x768394,
    0.95,
    -0.92,
  );
  if (rockMesh) {
    rockMesh.material.polygonOffset = true;
    rockMesh.material.polygonOffsetFactor = 1;
    rockMesh.material.polygonOffsetUnits = 1;
  }

  const beachMesh = buildLayerMesh(
    grid,
    (t) => t.isLand,
    0.36,
    0xede0a6,
    0.95,
    0.04,
  );
  if (beachMesh) {
    beachMesh.receiveShadow = true;
    beachMesh.castShadow = true;
  }

  const grassMesh = buildLayerMesh(
    grid,
    (t) => t.isLand && !t.isBeach,
    0.4,
    0x7ea862,
    0.94,
    0.05,
  );
  if (grassMesh) {
    grassMesh.receiveShadow = true;
    grassMesh.castShadow = true;
  }

  for (const mesh of [rockMesh, beachMesh, grassMesh]) {
    if (mesh) scene.add(mesh);
  }
}

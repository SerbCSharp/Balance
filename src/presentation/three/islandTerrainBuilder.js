import * as THREE from "three";
import {
  extractContourLoops,
  smoothLoopChaikin,
  loopArea,
} from "./coastContourBuilder.js";

export { buildNaturalZones } from "./naturalZonesBuilder.js";

function applyCloudShadowShader(material, cloudTimeUniform) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uCloudTime = cloudTimeUniform;

    shader.vertexShader =
      `
      varying vec3 vCloudWorldPos;
      ` + shader.vertexShader;

    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      `
      #include <begin_vertex>
      vCloudWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
      `,
    );

    shader.fragmentShader =
      `
      uniform float uCloudTime;
      varying vec3 vCloudWorldPos;
      ` + shader.fragmentShader;

    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      `
      #include <map_fragment>
      // Единый вектор ветра, вдоль которого плывут облака
      vec2 windOffset = vec2(0.72, 0.42) * uCloudTime;
      vec2 p = vCloudWorldPos.xz - windOffset;

      // Повёрнутые октавы под некратными углами и частотами (крупные рваные облака)
      vec2 p1 = vec2(p.x * 0.866 - p.y * 0.500, p.x * 0.500 + p.y * 0.866);
      vec2 p2 = vec2(p.x * 0.540 + p.y * 0.841, -p.x * 0.841 + p.y * 0.540);
      vec2 p3 = vec2(p.x * 0.961 - p.y * 0.276, p.x * 0.276 + p.y * 0.961);

      float n1 = sin(p1.x * 0.105 + sin(p1.y * 0.085) * 1.15);
      float n2 = cos(p2.y * 0.18 + sin(p2.x * 0.145) * 1.1);
      float n3 = sin(p3.x * 0.30 + p3.y * 0.26);

      float cloudField = n1 * 0.52 + n2 * 0.34 + n3 * 0.14;
      float cloudShadow = smoothstep(0.12, 0.60, cloudField);
      diffuseColor.rgb *= (1.0 - cloudShadow * 0.19);
      `,
    );
  };
  material.customProgramCacheKey = () => "island_cloud_shadows_v4";
}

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
  const cloudTimeUniform = { value: 0 };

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
    applyCloudShadowShader(beachMesh.material, cloudTimeUniform);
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
    applyCloudShadowShader(grassMesh.material, cloudTimeUniform);
    grassMesh.receiveShadow = true;
    grassMesh.castShadow = true;
  }

  const meshes = [rockMesh, beachMesh, grassMesh].filter(Boolean);
  for (const mesh of meshes) {
    scene.add(mesh);
  }

  return { cloudTimeUniform, meshes };
}

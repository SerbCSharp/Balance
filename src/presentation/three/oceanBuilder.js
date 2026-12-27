import * as THREE from "three";

export function buildStyledOcean(scene, grid) {
  const waterTimeUniform = { value: 0 };

  const waterGeo = new THREE.PlaneGeometry(400, 400);
  waterGeo.rotateX(-Math.PI / 2);

  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x5ea9cf,
    roughness: 0.36,
    metalness: 0.04,
  });

  const centerX = grid.width / 2;
  const centerZ = grid.height / 2;

  waterMat.onBeforeCompile = (shader) => {
    shader.uniforms.uWaterTime = waterTimeUniform;
    shader.uniforms.uIslandCenter = {
      value: new THREE.Vector2(centerX, centerZ),
    };

    shader.vertexShader =
      `
      varying vec3 vOceanWorldPos;
      ` + shader.vertexShader;

    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      `
      #include <begin_vertex>
      vOceanWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
      `,
    );

    shader.fragmentShader =
      `
      uniform float uWaterTime;
      uniform vec2 uIslandCenter;
      varying vec3 vOceanWorldPos;
      ` + shader.fragmentShader;

    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      `
      #include <map_fragment>
      vec2 wp = vOceanWorldPos.xz;
      float distFromIsland = length(wp - uIslandCenter);
      float detailFade = 1.0 - smoothstep(55.0, 120.0, distFromIsland);

      // Мелкая мягкая рябь без резких полос
      vec2 p1 = vec2(wp.x * 0.866 - wp.y * 0.500, wp.x * 0.500 + wp.y * 0.866);
      vec2 p2 = vec2(wp.x * 0.540 + wp.y * 0.841, -wp.x * 0.841 + wp.y * 0.540);

      float r1 = sin(p1.x * 1.45 + uWaterTime * 1.3 + cos(p1.y * 1.25 - uWaterTime * 1.0) * 1.1);
      float r2 = cos(p2.y * 1.75 - uWaterTime * 1.15 + sin(p2.x * 1.35 + uWaterTime * 0.9) * 1.1);
      float ripple = (r1 * 0.5 + r2 * 0.5) * detailFade;

      diffuseColor.rgb *= (1.0 + ripple * 0.032);
      `,
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <normal_fragment_maps>",
      `
      #include <normal_fragment_maps>
      vec2 nWp = vOceanWorldPos.xz;
      float nFade = 1.0 - smoothstep(55.0, 120.0, length(nWp - uIslandCenter));
      float nx = cos(nWp.x * 1.6 + uWaterTime * 1.5) * sin(nWp.y * 1.4 - uWaterTime * 1.1);
      float nz = sin(nWp.x * 1.3 - uWaterTime * 1.2) * cos(nWp.y * 1.65 + uWaterTime * 1.4);
      normal = normalize(normal + vec3(nx, 0.0, nz) * 0.055 * nFade);
      `,
    );
  };
  waterMat.customProgramCacheKey = () => "styled_cartoon_ocean_v2";

  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.position.set(centerX, 0.0, centerZ);
  waterMesh.receiveShadow = true;
  scene.add(waterMesh);

  return { waterTimeUniform, waterMesh };
}

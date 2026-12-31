import * as THREE from "three";
import { box } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function addMedievalFabricStall(
  m,
  { x, z, rotY = 0, mainColor, stripeColor, darkWood, buildGoods },
) {
  const stall = new THREE.Group();
  stall.position.set(x, 0, z);
  stall.rotation.y = rotY;

  const stripes = Array.of(-0.105, -0.035, 0.035, 0.105);
  const items = Array.of(
    {
      prefab: "workBench",
      props: {
        w: 0.28,
        h: 0.088,
        d: 0.17,
        y: 0.086,
        topH: 0.014,
        overhang: 0.01,
      },
    },
    {
      box: [0.017, 0.26, 0.017],
      color: darkWood,
      pos: [-0.125, 0.172, -0.072],
    },
    { box: [0.017, 0.2, 0.017], color: darkWood, pos: [-0.125, 0.142, 0.072] },
    {
      box: [0.017, 0.26, 0.017],
      color: darkWood,
      pos: [0.125, 0.172, -0.072],
    },
    { box: [0.017, 0.2, 0.017], color: darkWood, pos: [0.125, 0.142, 0.072] },
    { box: [0.27, 0.014, 0.014], color: darkWood, pos: [0, 0.295, -0.072] },
    { box: [0.27, 0.014, 0.014], color: darkWood, pos: [0, 0.235, 0.072] },
    ...stripes.map((sx, idx) => ({
      box: [0.07, 0.026, 0.01],
      color: idx % 2 === 0 ? mainColor : stripeColor,
      pos: [sx, 0.224, 0.098],
      surface: "fabric",
    })),
  );
  buildBlueprintGroup(items, stall);

  const awning = new THREE.Group();
  awning.position.set(0, 0.272, 0);
  awning.rotation.x = 0.34;
  stripes.forEach((sx, idx) => {
    const col = idx % 2 === 0 ? mainColor : stripeColor;
    awning.add(box(0.07, 0.012, 0.21, col, sx, 0, 0, 0, "fabric"));
  });
  stall.add(awning);

  if (buildGoods) buildGoods(stall);
  m.add(stall);
}

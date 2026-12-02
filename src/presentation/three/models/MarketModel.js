import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";

export class MarketModel {
  static create() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.85, 0.12, 1.85, MATS.stone, 0, 0.06, 0));
    group.add(ModelPrimitives.box(0.95, 0.68, 0.95, MATS.plaster, 0, 0.46, 0));

    const roof = new THREE.Mesh(
      ModelPrimitives.coneGeo(0.92, 0.58, 4),
      MATS.roofPurple,
    );
    roof.position.set(0, 1.08, 0);
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    group.add(roof);

    // Торговые прилавки по периметру
    group.add(ModelPrimitives.box(0.32, 0.28, 0.85, MATS.wood, 0.68, 0.26, 0));
    group.add(
      ModelPrimitives.box(0.42, 0.05, 0.92, MATS.goldTent, 0.68, 0.6, 0),
    );

    group.add(
      ModelPrimitives.box(0.85, 0.28, 0.32, MATS.wood, 0, 0.26, 0.68),
    );
    group.add(
      ModelPrimitives.box(0.92, 0.05, 0.42, MATS.roofRed, 0, 0.6, 0.68),
    );

    group.add(
      ModelPrimitives.box(0.32, 0.28, 0.32, MATS.goldTent, -0.66, 0.26, 0.42),
    );
    group.add(
      ModelPrimitives.box(0.28, 0.24, 0.28, MATS.darkWood, -0.66, 0.24, -0.35),
    );

    return { mesh: group, height: 1.45, animate: null };
  }
}

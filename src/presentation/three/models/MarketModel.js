import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";

export class MarketModel {
  static create(tier = 1) {
    return tier >= 2 ? this._createTier2() : this._createTier1();
  }

  static _createTier1() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.85, 0.14, 1.85, MATS.stone, 0, 0.07, 0));
    group.add(ModelPrimitives.box(1.15, 0.75, 1.15, MATS.plaster, 0, 0.51, 0));

    const roof = new THREE.Mesh(
      ModelPrimitives.coneGeo(1.05, 0.65, 4),
      MATS.roofPurple,
    );
    roof.position.set(0, 1.2, 0);
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    group.add(roof);

    group.add(ModelPrimitives.box(0.35, 0.32, 0.9, MATS.wood, 0.72, 0.3, 0));
    group.add(
      ModelPrimitives.box(0.45, 0.06, 0.95, MATS.goldTent, 0.72, 0.65, 0),
    );
    group.add(
      ModelPrimitives.box(0.32, 0.3, 0.32, MATS.goldTent, -0.68, 0.29, 0.45),
    );
    group.add(
      ModelPrimitives.box(0.28, 0.26, 0.28, MATS.darkWood, -0.68, 0.27, -0.35),
    );

    return { mesh: group, height: 1.55, animate: null };
  }

  static _createTier2() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.92, 0.16, 1.92, MATS.stone, 0, 0.08, 0));
    group.add(
      ModelPrimitives.box(1.45, 0.85, 1.25, MATS.warmStone, 0, 0.58, -0.1),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        1.48,
        1.28,
        0.48,
        MATS.roofPurple,
        1.0,
        0,
        -0.1,
      ),
    );

    group.add(ModelPrimitives.box(0.45, 0.5, 0.45, MATS.brick, 0, 1.55, -0.1));
    const spire = new THREE.Mesh(
      ModelPrimitives.coneGeo(0.36, 0.48, 4),
      MATS.goldTent,
    );
    spire.position.set(0, 2.02, -0.1);
    spire.rotation.y = Math.PI / 4;
    spire.castShadow = true;
    group.add(spire);

    group.add(ModelPrimitives.box(1.55, 0.3, 0.38, MATS.wood, 0, 0.31, 0.68));
    group.add(
      ModelPrimitives.box(1.65, 0.06, 0.46, MATS.goldTent, 0, 0.68, 0.68),
    );

    return { mesh: group, height: 2.25, animate: null };
  }
}

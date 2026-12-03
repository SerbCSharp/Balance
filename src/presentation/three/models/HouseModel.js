import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";

export class HouseModel {
  static create(tier = 1) {
    if (tier >= 3) return this._createTier3();
    return tier >= 2 ? this._createTier2() : this._createTier1();
  }

  static _createTier1() {
    const group = new THREE.Group();

    group.add(ModelPrimitives.box(1.26, 0.12, 1.06, MATS.stone, 0, 0.06, 0));
    group.add(ModelPrimitives.box(1.2, 0.62, 1.0, MATS.plaster, 0, 0.43, 0));

    const corners = [
      [-0.58, -0.48],
      [0.58, -0.48],
      [-0.58, 0.48],
      [0.58, 0.48],
    ];
    for (const [cx, cz] of corners) {
      group.add(
        ModelPrimitives.box(0.08, 0.64, 0.08, MATS.darkWood, cx, 0.43, cz),
      );
    }
    group.add(ModelPrimitives.box(1.24, 0.07, 1.04, MATS.darkWood, 0, 0.73, 0));
    group.add(
      ModelPrimitives.createPitchedRoof(1.24, 1.04, 0.48, MATS.roofTile, 0.75),
    );

    group.add(
      ModelPrimitives.box(0.36, 0.08, 0.22, MATS.stone, -0.22, 0.04, 0.56),
    );
    group.add(
      ModelPrimitives.box(0.24, 0.42, 0.05, MATS.darkWood, -0.22, 0.31, 0.51),
    );

    group.add(
      ModelPrimitives.box(0.26, 0.24, 0.05, MATS.darkWood, 0.26, 0.44, 0.51),
    );
    group.add(
      ModelPrimitives.box(0.2, 0.18, 0.06, MATS.windowWarm, 0.26, 0.44, 0.515),
    );
    group.add(
      ModelPrimitives.box(0.05, 0.24, 0.26, MATS.windowWarm, 0.61, 0.44, 0),
    );

    group.add(
      ModelPrimitives.box(0.18, 0.45, 0.18, MATS.brick, -0.35, 1.08, -0.22),
    );
    group.add(
      ModelPrimitives.box(0.24, 0.05, 0.24, MATS.stone, -0.35, 1.32, -0.22),
    );

    const bushGeo = ModelPrimitives.getCachedGeometry(
      "bush_0.18",
      () => new THREE.DodecahedronGeometry(0.18, 0),
    );
    const bush = new THREE.Mesh(bushGeo, MATS.bush);
    bush.position.set(0.68, 0.16, 0.42);
    bush.castShadow = true;
    group.add(bush);

    return { mesh: group, height: 1.4, animate: null };
  }

  static _createTier2() {
    const group = new THREE.Group();

    group.add(ModelPrimitives.box(1.38, 0.58, 1.18, MATS.stone, 0, 0.29, 0));
    group.add(ModelPrimitives.box(1.34, 0.58, 1.14, MATS.brick, 0, 0.87, 0));
    group.add(ModelPrimitives.box(1.4, 0.08, 1.2, MATS.darkWood, 0, 0.58, 0));
    group.add(
      ModelPrimitives.createPitchedRoof(1.38, 1.18, 0.52, MATS.roofSlate, 1.16),
    );
    group.add(
      ModelPrimitives.box(0.4, 0.08, 0.24, MATS.warmStone, -0.26, 0.04, 0.65),
    );
    group.add(
      ModelPrimitives.box(0.26, 0.44, 0.05, MATS.darkWood, -0.26, 0.26, 0.6),
    );

    // Окна переднего фасада
    group.add(
      ModelPrimitives.box(0.24, 0.22, 0.06, MATS.windowWarm, 0.28, 0.34, 0.6),
    );
    group.add(
      ModelPrimitives.box(0.24, 0.22, 0.06, MATS.windowWarm, -0.26, 0.88, 0.58),
    );
    group.add(
      ModelPrimitives.box(0.24, 0.22, 0.06, MATS.windowWarm, 0.28, 0.88, 0.58),
    );

    // Два окна на втором этаже сзади
    group.add(
      ModelPrimitives.box(0.24, 0.22, 0.06, MATS.windowWarm, -0.26, 0.88, -0.58),
    );
    group.add(
      ModelPrimitives.box(0.24, 0.22, 0.06, MATS.windowWarm, 0.28, 0.88, -0.58),
    );

    group.add(
      ModelPrimitives.box(0.22, 0.52, 0.22, MATS.stone, -0.4, 1.48, -0.25),
    );

    return { mesh: group, height: 1.85, animate: null };
  }

  static _createTier3() {
    const group = new THREE.Group();

    // Цоколь и 4-этажный кирпично-бетонный корпус
    group.add(ModelPrimitives.box(1.62, 0.22, 1.38, MATS.stone, 0, 0.11, 0));
    group.add(ModelPrimitives.box(1.56, 1.85, 1.32, MATS.brick, 0, 1.14, 0));

    // Межэтажные карнизы и плоская крыша с парапетом
    for (const cy of [0.68, 1.15, 1.62]) {
      group.add(
        ModelPrimitives.box(1.6, 0.06, 1.36, MATS.warmStone, 0, cy, 0),
      );
    }
    group.add(
      ModelPrimitives.box(1.64, 0.12, 1.4, MATS.ironDark, 0, 2.12, 0),
    );

    // Сетка освещённых окон спереди и сзади
    for (const wy of [0.46, 0.92, 1.38, 1.84]) {
      for (const wx of [-0.46, 0, 0.46]) {
        group.add(
          ModelPrimitives.box(0.22, 0.22, 0.04, MATS.windowWarm, wx, wy, 0.67),
        );
        group.add(
          ModelPrimitives.box(0.22, 0.22, 0.04, MATS.windowWarm, wx, wy, -0.67),
        );
      }
    }

    return { mesh: group, height: 2.35, animate: null };
  }
}

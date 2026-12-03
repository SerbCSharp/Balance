import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";

export class TextileFarmModel {
  static create() {
    const group = new THREE.Group();

    // Зелёное пастбище с деревянной оградой
    group.add(
      ModelPrimitives.box(1.88, 0.06, 1.88, MATS.bush, 0, 0.03, 0, false),
    );
    group.add(
      ModelPrimitives.box(0.75, 0.56, 0.68, MATS.wood, -0.46, 0.34, -0.46),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        0.78,
        0.72,
        0.34,
        MATS.roofTile,
        0.62,
        -0.46,
        -0.46,
      ),
    );

    // Ограждение загона
    group.add(
      ModelPrimitives.box(1.75, 0.14, 0.05, MATS.darkWood, 0, 0.13, 0.84),
    );
    group.add(
      ModelPrimitives.box(0.05, 0.14, 1.75, MATS.darkWood, 0.84, 0.13, 0),
    );

    // Овцы на пастбище
    const sheepOffsets = [
      [0.32, -0.35],
      [0.48, 0.18],
      [-0.18, 0.42],
      [0.25, 0.55],
    ];
    for (const [sx, sz] of sheepOffsets) {
      group.add(
        ModelPrimitives.box(0.24, 0.18, 0.16, MATS.wool, sx, 0.16, sz),
      );
      group.add(
        ModelPrimitives.box(
          0.09,
          0.11,
          0.09,
          MATS.darkWood,
          sx + 0.14,
          0.2,
          sz,
        ),
      );
    }

    return { mesh: group, height: 1.05, animate: null };
  }
}

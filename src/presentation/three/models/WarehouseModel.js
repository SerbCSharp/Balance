import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";
import { SmokeEffect } from "../SmokeEffect.js";

export class WarehouseModel {
  static create(tier = 1) {
    if (tier >= 3) return this._createTier3();
    return tier >= 2 ? this._createTier2() : this._createTier1();
  }

  static _createTier1() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.86, 0.14, 1.86, MATS.stone, 0, 0.07, 0));

    group.add(
      ModelPrimitives.box(1.35, 0.85, 1.15, MATS.wood, 0, 0.56, -0.18),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        1.4,
        1.18,
        0.48,
        MATS.roofSlate,
        0.98,
        0,
        -0.18,
      ),
    );

    group.add(
      ModelPrimitives.box(0.56, 0.62, 0.06, MATS.darkWood, 0, 0.45, 0.4),
    );

    group.add(
      ModelPrimitives.box(0.36, 0.28, 0.36, MATS.wood, -0.58, 0.28, 0.62),
    );
    group.add(
      ModelPrimitives.box(0.28, 0.22, 0.28, MATS.darkWood, -0.54, 0.53, 0.6),
    );
    group.add(
      ModelPrimitives.box(0.38, 0.26, 0.34, MATS.warmStone, 0.56, 0.27, 0.62),
    );

    return { mesh: group, height: 1.55, animate: null };
  }

  static _createTier2() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.94, 0.16, 1.94, MATS.stone, 0, 0.08, 0));

    group.add(
      ModelPrimitives.box(1.56, 1.05, 1.28, MATS.warmStone, 0, 0.68, -0.15),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        1.6,
        1.32,
        0.52,
        MATS.roofTile,
        1.2,
        0,
        -0.15,
      ),
    );

    group.add(
      ModelPrimitives.box(0.46, 0.42, 0.44, MATS.brick, 0, 1.62, 0.15),
    );
    group.add(
      ModelPrimitives.box(0.12, 0.12, 0.52, MATS.darkWood, 0, 1.72, 0.48),
    );

    group.add(
      ModelPrimitives.box(0.72, 0.72, 0.06, MATS.darkWood, 0, 0.52, 0.5),
    );

    group.add(
      ModelPrimitives.box(0.42, 0.32, 0.38, MATS.wood, -0.62, 0.32, 0.68),
    );
    group.add(
      ModelPrimitives.box(0.32, 0.24, 0.3, MATS.goldTent, -0.6, 0.6, 0.66),
    );
    group.add(
      ModelPrimitives.box(0.42, 0.3, 0.38, MATS.brick, 0.62, 0.31, 0.68),
    );

    return { mesh: group, height: 1.95, animate: null };
  }

  static _createTier3() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.98, 0.18, 1.98, MATS.stone, 0, 0.09, 0));

    // Индустриальный двухэтажный кирпичный пакгауз
    group.add(
      ModelPrimitives.box(1.72, 1.28, 1.38, MATS.brick, 0, 0.82, -0.14),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        1.76,
        1.42,
        0.52,
        MATS.ironDark,
        1.46,
        0,
        -0.14,
      ),
    );

    // Стальной портальный кран на погрузочной рампе
    group.add(
      ModelPrimitives.box(0.1, 1.15, 0.1, MATS.ironBright, -0.72, 0.75, 0.68),
    );
    group.add(
      ModelPrimitives.box(0.1, 1.15, 0.1, MATS.ironBright, 0.72, 0.75, 0.68),
    );
    group.add(
      ModelPrimitives.box(1.56, 0.12, 0.14, MATS.brass, 0, 1.32, 0.68),
    );

    // Паровой генератор крана с трубой
    group.add(
      ModelPrimitives.box(0.36, 0.45, 0.36, MATS.ironDark, -0.76, 0.4, -0.62),
    );
    group.add(
      ModelPrimitives.box(0.12, 1.35, 0.12, MATS.ironDark, -0.76, 0.85, -0.62),
    );

    // Двойные стальные ворота
    group.add(
      ModelPrimitives.box(0.95, 0.82, 0.06, MATS.ironDark, 0, 0.59, 0.56),
    );

    const smoke = new SmokeEffect(
      group,
      new THREE.Vector3(-0.76, 1.56, -0.62),
      1.4,
    );

    return {
      mesh: group,
      height: 2.1,
      animate: (dt, isWorking) => smoke.update(dt, isWorking),
    };
  }
}

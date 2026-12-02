import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";

export class WarehouseModel {
  static create(tier = 1) {
    return tier >= 2 ? this._createTier2() : this._createTier1();
  }

  static _createTier1() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.86, 0.14, 1.86, MATS.stone, 0, 0.07, 0));

    // Основной деревянный амбар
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

    // Двойные ворота склада
    group.add(
      ModelPrimitives.box(0.56, 0.62, 0.06, MATS.darkWood, 0, 0.45, 0.4),
    );

    // Погрузочная площадка с ящиками и бочками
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

    // Большой каменный логистический корпус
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

    // Надстройка с подъёмным блоком (кран-балка)
    group.add(
      ModelPrimitives.box(0.46, 0.42, 0.44, MATS.brick, 0, 1.62, 0.15),
    );
    group.add(
      ModelPrimitives.box(0.12, 0.12, 0.52, MATS.darkWood, 0, 1.72, 0.48),
    );

    // Широкие ворота
    group.add(
      ModelPrimitives.box(0.72, 0.72, 0.06, MATS.darkWood, 0, 0.52, 0.5),
    );

    // Грузовые паллеты на рампе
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
}

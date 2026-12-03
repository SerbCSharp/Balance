import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";

export class MarketModel {
  static create(tier = 1) {
    return tier >= 2 ? this._createTier2() : this._createTier1();
  }

  static _createTier1() {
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

  static _createTier2() {
    const group = new THREE.Group();

    // Гранитный стилобат (цоколь) со ступенями спереди
    group.add(ModelPrimitives.box(1.88, 0.14, 1.82, MATS.stone, 0, 0.07, 0));
    group.add(
      ModelPrimitives.box(0.76, 0.08, 0.18, MATS.warmStone, 0, 0.04, 0.94),
    );

    // Основной двухэтажный корпус универмага (чуть компактнее по глубине, с выступающим портиком)
    group.add(
      ModelPrimitives.box(1.54, 1.06, 1.32, MATS.plaster, 0, 0.67, -0.04),
    );

    // Угловые и фасадные пилястры (колонны) для рельефа стен
    for (const px of [-0.72, -0.26, 0.26, 0.72]) {
      group.add(
        ModelPrimitives.box(0.1, 1.08, 0.08, MATS.warmStone, px, 0.68, 0.64),
      );
      group.add(
        ModelPrimitives.box(0.1, 1.08, 0.08, MATS.warmStone, px, 0.68, -0.72),
      );
    }

    // Межэтажный карниз и верхний парапет крыши
    group.add(
      ModelPrimitives.box(1.62, 0.07, 1.4, MATS.warmStone, 0, 0.68, -0.04),
    );
    group.add(
      ModelPrimitives.box(1.66, 0.12, 1.44, MATS.roofSlate, 0, 1.24, -0.04),
    );
    group.add(
      ModelPrimitives.box(1.58, 0.08, 1.36, MATS.goldTent, 0, 1.33, -0.04),
    );

    // Центральный входной портал и козырёк
    group.add(
      ModelPrimitives.box(0.46, 0.54, 0.14, MATS.darkWood, 0, 0.41, 0.66),
    );
    group.add(
      ModelPrimitives.box(0.32, 0.42, 0.04, MATS.windowWarm, 0, 0.36, 0.74),
    );
    group.add(
      ModelPrimitives.box(0.64, 0.06, 0.28, MATS.roofPurple, 0, 0.72, 0.74),
    );

    // Большие витрины 1-го и 2-го этажей спереди и по бокам
    for (const vx of [-0.49, 0.49]) {
      group.add(
        ModelPrimitives.box(0.32, 0.36, 0.04, MATS.windowWarm, vx, 0.4, 0.63),
      );
      group.add(
        ModelPrimitives.box(0.32, 0.32, 0.04, MATS.windowWarm, vx, 0.94, 0.63),
      );
    }
    group.add(
      ModelPrimitives.box(0.36, 0.32, 0.04, MATS.windowWarm, 0, 0.94, 0.63),
    );

    for (const vz of [-0.34, 0.26]) {
      group.add(
        ModelPrimitives.box(0.04, 0.34, 0.36, MATS.windowWarm, -0.78, 0.42, vz),
      );
      group.add(
        ModelPrimitives.box(0.04, 0.34, 0.36, MATS.windowWarm, 0.78, 0.42, vz),
      );
      group.add(
        ModelPrimitives.box(0.04, 0.3, 0.36, MATS.windowWarm, -0.78, 0.94, vz),
      );
      group.add(
        ModelPrimitives.box(0.04, 0.3, 0.36, MATS.windowWarm, 0.78, 0.94, vz),
      );
    }

    // Стеклянный купол-фонарь (атриум) с металлическим каркасом и шпилем
    const atriumBase = ModelPrimitives.box(
      0.78,
      0.16,
      0.78,
      MATS.warmStone,
      0,
      1.44,
      -0.04,
    );
    const dome = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.18, 0.42, 0.38, 8),
      MATS.spireTeal,
    );
    dome.position.set(0, 1.7, -0.04);
    dome.castShadow = true;

    const spire = new THREE.Mesh(
      ModelPrimitives.coneGeo(0.06, 0.28, 8),
      MATS.brass,
    );
    spire.position.set(0, 2.02, -0.04);
    group.add(atriumBase, dome, spire);

    return { mesh: group, height: 2.2, animate: null };
  }
}

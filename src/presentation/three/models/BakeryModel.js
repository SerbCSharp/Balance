import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";
import { SmokeEffect } from "../SmokeEffect.js";

export class BakeryModel {
  static create(tier = 1) {
    if (tier >= 3) return this._createTier3();
    return tier >= 2 ? this._createTier2() : this._createTier1();
  }

  static _createTier1() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.5, 0.12, 1.25, MATS.stone, -0.05, 0.06, 0));
    group.add(
      ModelPrimitives.box(1.15, 0.68, 1.05, MATS.warmStone, -0.18, 0.46, -0.05),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        1.18,
        1.08,
        0.46,
        MATS.roofSlate,
        0.78,
        -0.18,
        -0.05,
      ),
    );

    const ovenBase = ModelPrimitives.box(
      0.54,
      0.52,
      0.65,
      MATS.brick,
      0.58,
      0.38,
      -0.15,
    );
    const ovenDome = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.28, 0.32, 0.54, 10),
      MATS.brick,
    );
    ovenDome.rotation.z = Math.PI / 2;
    ovenDome.position.set(0.58, 0.64, -0.15);
    ovenDome.castShadow = true;
    group.add(ovenBase, ovenDome);

    group.add(
      ModelPrimitives.box(0.26, 1.38, 0.26, MATS.brick, 0.62, 0.72, -0.25),
    );
    group.add(
      ModelPrimitives.box(0.34, 0.06, 0.34, MATS.stone, 0.62, 1.42, -0.25),
    );
    group.add(
      ModelPrimitives.box(0.85, 0.28, 0.32, MATS.wood, -0.2, 0.26, 0.6),
    );

    const awning = ModelPrimitives.box(
      0.95,
      0.05,
      0.44,
      MATS.roofRed,
      -0.2,
      0.62,
      0.62,
    );
    awning.rotation.x = 0.22;
    group.add(awning);

    const loafGeo = ModelPrimitives.getCachedGeometry(
      "loaf_0.06_0.08",
      () => new THREE.CapsuleGeometry(0.06, 0.08, 4, 6),
    );
    for (const lx of [-0.42, -0.2, 0.02]) {
      const loaf = new THREE.Mesh(loafGeo, MATS.breadLoaf);
      loaf.rotation.z = Math.PI / 2;
      loaf.position.set(lx, 0.44, 0.6);
      group.add(loaf);
    }
    group.add(
      ModelPrimitives.box(0.32, 0.26, 0.42, MATS.darkWood, 0.62, 0.25, 0.42),
    );

    const smoke = new SmokeEffect(group, new THREE.Vector3(0.62, 1.48, -0.25));

    return {
      mesh: group,
      height: 1.55,
      animate: (dt, isWorking) => smoke.update(dt, isWorking),
    };
  }

  static _createTier2() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.75, 0.14, 1.45, MATS.stone, 0, 0.07, 0));
    group.add(
      ModelPrimitives.box(1.25, 0.92, 1.15, MATS.brick, -0.2, 0.6, -0.05),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        1.28,
        1.18,
        0.48,
        MATS.roofTile,
        1.06,
        -0.2,
        -0.05,
      ),
    );

    for (const oz of [-0.32, 0.22]) {
      const dome = new THREE.Mesh(
        ModelPrimitives.cylGeo(0.25, 0.28, 0.5, 10),
        MATS.warmStone,
      );
      dome.rotation.z = Math.PI / 2;
      dome.position.set(0.58, 0.48, oz);
      dome.castShadow = true;
      group.add(dome);
    }

    group.add(
      ModelPrimitives.box(0.32, 1.58, 0.32, MATS.brick, 0.62, 0.85, -0.28),
    );
    group.add(
      ModelPrimitives.box(0.4, 0.06, 0.4, MATS.stone, 0.62, 1.65, -0.28),
    );
    group.add(
      ModelPrimitives.box(1.05, 0.3, 0.34, MATS.wood, -0.2, 0.29, 0.65),
    );

    const awning = ModelPrimitives.box(
      1.15,
      0.06,
      0.48,
      MATS.goldTent,
      -0.2,
      0.68,
      0.67,
    );
    awning.rotation.x = 0.22;
    group.add(awning);

    const loafGeo = ModelPrimitives.getCachedGeometry(
      "loaf_0.06_0.08",
      () => new THREE.CapsuleGeometry(0.06, 0.08, 4, 6),
    );
    for (const lx of [-0.52, -0.3, -0.08, 0.14]) {
      const loaf = new THREE.Mesh(loafGeo, MATS.breadLoaf);
      loaf.rotation.z = Math.PI / 2;
      loaf.position.set(lx, 0.48, 0.65);
      group.add(loaf);
    }

    const smoke = new SmokeEffect(
      group,
      new THREE.Vector3(0.62, 1.72, -0.28),
      1.8,
    );

    return {
      mesh: group,
      height: 1.75,
      animate: (dt, isWorking) => smoke.update(dt, isWorking),
    };
  }

  static _createTier3() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.88, 0.16, 1.68, MATS.stone, 0, 0.08, 0));

    // Индустриальный хлебозавод со стеклянным фасадом
    group.add(
      ModelPrimitives.box(1.62, 1.25, 1.35, MATS.plaster, 0, 0.78, -0.05),
    );
    group.add(
      ModelPrimitives.box(1.68, 0.08, 1.42, MATS.ironDark, 0, 1.44, -0.05),
    );

    // Бункеры для муки на крыше
    for (const bx of [-0.45, 0.15]) {
      const tank = new THREE.Mesh(
        ModelPrimitives.cylGeo(0.22, 0.22, 0.48, 10),
        MATS.ironBright,
      );
      tank.position.set(bx, 1.7, -0.25);
      tank.castShadow = true;
      group.add(tank);
    }

    // Широкое ленточное остекление цеха
    group.add(
      ModelPrimitives.box(1.36, 0.34, 0.04, MATS.windowWarm, 0, 0.92, 0.64),
    );
    group.add(
      ModelPrimitives.box(0.68, 0.42, 0.06, MATS.spireTeal, -0.32, 0.36, 0.64),
    );

    return { mesh: group, height: 2.0, animate: null };
  }
}

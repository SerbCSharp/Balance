import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";

export class UniversityModel {
  static create() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.85, 0.16, 1.65, MATS.stone, 0, 0.08, 0));
    group.add(
      ModelPrimitives.box(1.65, 0.78, 1.15, MATS.plaster, 0, 0.55, -0.1),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        1.68,
        1.18,
        0.45,
        MATS.roofSlate,
        0.94,
        0,
        -0.1,
      ),
    );

    const colGeo = ModelPrimitives.cylGeo(0.055, 0.065, 0.72, 8);
    for (const cx of [-0.55, -0.2, 0.2, 0.55]) {
      const col = new THREE.Mesh(colGeo, MATS.warmStone);
      col.position.set(cx, 0.52, 0.54);
      col.castShadow = true;
      group.add(col);
    }

    group.add(
      ModelPrimitives.box(1.35, 0.12, 0.24, MATS.warmStone, 0, 0.92, 0.54),
    );
    group.add(
      ModelPrimitives.box(0.46, 0.45, 0.46, MATS.warmStone, 0, 1.45, 0.1),
    );
    group.add(
      ModelPrimitives.box(0.28, 0.28, 0.04, MATS.windowWarm, 0, 1.46, 0.34),
    );

    const spire = new THREE.Mesh(
      ModelPrimitives.coneGeo(0.36, 0.48, 4),
      MATS.spireTeal,
    );
    spire.position.set(0, 1.91, 0.1);
    spire.rotation.y = Math.PI / 4;
    spire.castShadow = true;
    group.add(spire);

    return { mesh: group, height: 2.15, animate: null };
  }
}

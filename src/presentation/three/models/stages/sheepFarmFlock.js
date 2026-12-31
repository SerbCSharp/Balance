import * as THREE from "three";
import { box } from "../../meshPrimitives.js";

export const SHEEP_FENCE_POSTS = Array.of(
  Array.of(-0.4, 0.08),
  Array.of(-0.4, 0.4),
  Array.of(-0.12, 0.4),
  Array.of(0.16, 0.4),
  Array.of(0.4, 0.4),
  Array.of(0.4, 0.12),
  Array.of(0.4, -0.16),
  Array.of(0.4, -0.4),
  Array.of(0.14, -0.4),
);

export const SHEEP_FENCE_RAILS = Array.of(
  Array.of(0.82, 0, 0, 0.4),
  Array.of(0, 0.82, 0.4, 0),
  Array.of(0, 0.34, -0.4, 0.24),
  Array.of(0.3, 0, 0.26, -0.4),
);

export function addSheepFlock(m, woolWhite) {
  const flock = Array.of(
    { x: 0.12, z: 0.16, rot: 0.4, scale: 1.0 },
    { x: -0.06, z: 0.22, rot: -0.6, scale: 1.0 },
    { x: 0.22, z: 0.28, rot: 2.3, scale: 0.95 },
    { x: 0.04, z: 0.29, rot: 0.1, scale: 0.68 },
  );

  for (const s of flock) {
    const w = 0.14 * s.scale;
    const h = 0.1 * s.scale;
    const d = 0.095 * s.scale;
    const legH = 0.032 * s.scale;
    const bodyY = 0.03 + legH + h * 0.5;
    const sheep = new THREE.Group();
    sheep.position.set(s.x, bodyY, s.z);
    sheep.rotation.y = -s.rot;

    for (const lx of Array.of(-w * 0.32, w * 0.32)) {
      for (const lz of Array.of(-d * 0.3, d * 0.3)) {
        sheep.add(
          box(
            0.016 * s.scale,
            legH + 0.008,
            0.016 * s.scale,
            0x334155,
            lx,
            -h * 0.5 - legH * 0.5 + 0.004,
            lz,
          ),
        );
      }
    }

    sheep.add(box(w, h, d, woolWhite, 0, 0, 0));
    sheep.add(
      box(
        0.028 * s.scale,
        0.032 * s.scale,
        0.028 * s.scale,
        woolWhite,
        -w * 0.54,
        0.01 * s.scale,
        0,
      ),
    );

    const headX = w * 0.55;
    const headY = 0.02 * s.scale;
    sheep.add(
      box(
        0.055 * s.scale,
        0.062 * s.scale,
        0.058 * s.scale,
        0x334155,
        headX,
        headY,
        0,
      ),
    );

    for (const ez of Array.of(-0.036, 0.036)) {
      sheep.add(
        box(
          0.02 * s.scale,
          0.026 * s.scale,
          0.016 * s.scale,
          0x1e293b,
          headX - 0.005 * s.scale,
          headY + 0.008 * s.scale,
          ez * s.scale,
        ),
      );
    }

    m.add(sheep);
  }
}

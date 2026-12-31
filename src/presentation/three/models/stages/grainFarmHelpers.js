import * as THREE from "three";
import { cyl, cone } from "../../meshPrimitives.js";

/** Сноп сжатого зерна, перевязанный соломенным жгутом */
export function buildGrainSheaf(parent, x, y, z, strawColor, bandColor) {
  const sheaf = new THREE.Group();
  sheaf.position.set(x, y, z);

  sheaf.add(cyl(0.013, 0.022, 0.064, 8, strawColor, 0, 0.032, 0));
  sheaf.add(cone(0.021, 0.042, 8, 0xd9b86c, 0, 0.082, 0));
  sheaf.add(cyl(0.015, 0.015, 0.008, 8, bandColor, 0, 0.054, 0));

  parent.add(sheaf);
}

/** Пирамидальный суслон (бабка) из 4 снопов для просушки зерна в поле */
export function buildGrainShock(parent, x, y, z, strawColor, bandColor) {
  const shock = new THREE.Group();
  shock.position.set(x, y, z);

  for (const [dx, dz, tiltX, tiltZ] of Array.of(
    Array.of(-0.017, -0.017, 0.16, -0.16),
    Array.of(0.017, -0.017, 0.16, 0.16),
    Array.of(-0.017, 0.017, -0.16, -0.16),
    Array.of(0.017, 0.017, -0.16, 0.16),
  )) {
    const sheaf = new THREE.Group();
    sheaf.position.set(dx, 0, dz);
    sheaf.rotation.set(tiltX, 0, tiltZ);
    sheaf.add(cyl(0.012, 0.02, 0.064, 8, strawColor, 0, 0.032, 0));
    sheaf.add(cone(0.019, 0.04, 8, 0xd9b86c, 0, 0.08, 0));
    sheaf.add(cyl(0.014, 0.014, 0.008, 8, bandColor, 0, 0.053, 0));
    shock.add(sheaf);
  }

  parent.add(shock);
}

/** Ряд густых спелых колосьев на вспаханной полосе */
export function buildWheatRow(
  parent,
  rx,
  baseY,
  startZ,
  endZ,
  stepZ,
  stemColor,
  earWarm,
  earBright,
  seedOffset = 0,
) {
  let rowIdx = 0;
  for (let kz = startZ; kz <= endZ; kz += stepZ) {
    rowIdx++;
    for (const [ox, hScale, tiltZ, tiltX] of Array.of(
      Array.of(-0.022, 0.94, 0.07, 0.04),
      Array.of(0.0, 1.06, -0.04, -0.05),
      Array.of(0.022, 0.92, -0.08, 0.05),
    )) {
      const jitterZ = (((rowIdx * 17 + seedOffset * 7) % 5) - 2) * 0.004;
      const stalkH = 0.072 * hScale;
      const col = (rowIdx + seedOffset) % 2 === 0 ? earBright : earWarm;

      const stalk = cyl(
        0.013,
        0.009,
        stalkH,
        5,
        stemColor,
        rx + ox,
        baseY + stalkH * 0.5,
        kz + jitterZ,
      );
      stalk.rotation.set(tiltX, 0, tiltZ);
      parent.add(stalk);

      const ear = cone(
        0.014,
        0.034,
        5,
        col,
        rx + ox - tiltZ * 0.04,
        baseY + stalkH + 0.012,
        kz + jitterZ + tiltX * 0.04,
      );
      ear.rotation.set(tiltX * 1.4, 0, tiltZ * 1.4);
      parent.add(ear);
    }
  }
}

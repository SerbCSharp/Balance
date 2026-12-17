import * as THREE from "three";
import { BuildingMeshFactory } from "./BuildingMeshFactory.js";

const WARNING_DOT_COLORS = {
  PAUSED: 0x38bdf8,
  NO_ROAD: 0xef4444,
  NO_POWER: 0xef4444,
  NO_WORKERS: 0xef4444,
  SHUTDOWN: 0xef4444,
  NO_INPUTS: 0xf59e0b,
  OUTPUT_FULL: 0xc084fc,
};

export function resolveBuildingModelStage(buildingCfg, unlockedTechs) {
  let stage = "medieval";
  const stages = buildingCfg?.visualStages;
  if (!Array.isArray(stages) || !unlockedTechs) return stage;

  for (const item of stages) {
    if (item?.afterTech && unlockedTechs.has(item.afterTech) && item.model) {
      stage = item.model;
    }
  }
  return stage;
}

export class BuildingsView {
  constructor(scene, worldGrid) {
    this.scene = scene;
    this.grid = worldGrid;
    this.meshes = new Map();
    this.statusDotGeo = new THREE.SphereGeometry(0.09, 8, 8);
    this.statusDotGeo.userData.shared = true;
    this._waveTime = 0;
  }

  sync(buildings, dt = 0.016, { shipTier = "cog", unlockedTechs = null } = {}) {
    this._waveTime += dt;
    const activeIds = new Set();

    for (const b of buildings) {
      activeIds.add(b.id);

      let group = this.meshes.get(b.id);
      if (!group) {
        group = this.#createBuildingMesh(b);
        this.scene.add(group);
        this.meshes.set(b.id, group);
      }

      if (group.userData.monumentStages) {
        const completed = b.stageIndex || 0;
        group.userData.monumentStages.forEach((stageMesh, idx) => {
          stageMesh.visible = completed > idx;
        });
        if (group.userData.monumentCranes) {
          group.userData.monumentCranes.visible = !b.isMonumentComplete;
        }
      }

      if (group.userData.eraModels) {
        const models = group.userData.eraModels;
        const effectiveStage = resolveBuildingModelStage(
          b.config,
          unlockedTechs,
        );
        const activeModel = models[effectiveStage] || models.medieval;
        for (const model of Object.values(models)) {
          model.visible = model === activeModel;
        }
        if (group.userData.eraChimneys) {
          group.userData.chimneys =
            group.userData.eraChimneys[effectiveStage] ||
            group.userData.eraChimneys.medieval ||
            [];
        }
      }

      if (group.userData.rotor && b.status === "WORKING") {
        let rotorVisible = true;
        let p = group.userData.rotor;
        while (p && p !== group) {
          if (!p.visible) {
            rotorVisible = false;
            break;
          }
          p = p.parent;
        }
        if (rotorVisible) {
          const axis = group.userData.rotorAxis || "z";
          const spin = dt * 1.8 * Math.max(0.3, b.efficiency);
          const subRotors = group.userData.rotor.userData?.subRotors;
          if (Array.isArray(subRotors) && subRotors.length > 0) {
            for (const sub of subRotors) {
              sub.rotation[axis] += spin;
              sub.updateMatrix();
            }
          } else {
            group.userData.rotor.rotation[axis] += spin;
          }
        }
      }

      if (group.userData.shipGroup) {
        const ship = group.userData.shipGroup;
        ship.visible = Boolean(b.shipPresent);

        if (group.userData.shipModels) {
          const activeModel =
            group.userData.shipModels[shipTier] ||
            group.userData.shipModels.cog;
          for (const model of Object.values(group.userData.shipModels)) {
            model.visible = model === activeModel;
          }
        }

        if (ship.visible) {
          ship.position.y = -0.18 + Math.sin(this._waveTime * 2.0) * 0.012;
          ship.rotation.z = Math.sin(this._waveTime * 1.6) * 0.028;
          ship.rotation.x = Math.cos(this._waveTime * 1.4) * 0.018;
        }
      }

      const statusDot = group.userData.statusDot;
      if (statusDot) {
        const warnColor = this.#getWarningDotColor(b);
        statusDot.visible = warnColor !== null;
        if (warnColor !== null) {
          statusDot.material.color.setHex(warnColor);
        }
      }
    }

    for (const [id, group] of Array.from(this.meshes.entries())) {
      if (!activeIds.has(id)) {
        this.scene.remove(group);

        const statusDot = group.userData.statusDot;
        if (statusDot?.material) {
          statusDot.material.dispose();
        }

        group.traverse((child) => {
          if (child.geometry && !child.geometry.userData?.shared) {
            child.geometry.dispose();
          }
        });

        this.meshes.delete(id);
      }
    }
  }

  #getWarningDotColor(building) {
    if (building.isPaused) return WARNING_DOT_COLORS.PAUSED;
    if (building.status === "WORKING") return null;

    const needsRoad =
      building.isProduction ||
      building.kind === "market" ||
      building.kind === "pier" ||
      (building.isMonument && !building.isMonumentComplete);

    if (
      needsRoad &&
      building.hasRoadAccess &&
      building.cachedDeliveryTime === null
    ) {
      return 0xef4444;
    }

    return WARNING_DOT_COLORS[building.status] ?? null;
  }

  #createBuildingMesh(building) {
    const tile = this.grid.getTile(building.x, building.y);
    const groundY = tile && tile.isBeach ? 0.22 : 0.25;

    const seed = building.x * 7 + building.y * 13;
    const { group, topHeight } = BuildingMeshFactory.create(
      building.type,
      seed,
    );
    group.position.set(building.x + 0.5, groundY, building.y + 0.5);
    group.rotation.y = -(building.rotation ?? 0) * (Math.PI / 2);
    group.matrixAutoUpdate = false;
    group.updateMatrix();
    group.userData.tileCoords = { x: building.x, y: building.y };

    const dot = new THREE.Mesh(
      this.statusDotGeo,
      new THREE.MeshBasicMaterial({ color: 0xef4444 }),
    );
    dot.position.y = topHeight + 0.16;
    dot.matrixAutoUpdate = false;
    dot.updateMatrix();
    dot.visible = false;
    group.add(dot);
    group.userData.statusDot = dot;

    return group;
  }
}

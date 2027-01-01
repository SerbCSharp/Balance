import * as THREE from "three";
import { BuildingMeshFactory } from "./BuildingMeshFactory.js";

const STATUS_MAT_RED = new THREE.MeshBasicMaterial({ color: 0xef4444 });
const STATUS_MAT_AMBER = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
const STATUS_MAT_BLUE = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
const STATUS_MAT_PURPLE = new THREE.MeshBasicMaterial({ color: 0xc084fc });

const WARNING_DOT_MATERIALS = {
  PAUSED: STATUS_MAT_BLUE,
  NO_ROAD: STATUS_MAT_RED,
  OUT_OF_RANGE: STATUS_MAT_RED,
  NO_POWER: STATUS_MAT_RED,
  NO_WORKERS: STATUS_MAT_RED,
  SHUTDOWN: STATUS_MAT_RED,
  NO_INPUTS: STATUS_MAT_AMBER,
  OUTPUT_FULL: STATUS_MAT_PURPLE,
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

function isRotorChainVisible(rotor, rootGroup) {
  let p = rotor;
  while (p && p !== rootGroup) {
    if (!p.visible) return false;
    p = p.parent;
  }
  return true;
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

  dispose() {
    for (const group of this.meshes.values()) {
      this.scene.remove(group);
      group.traverse((child) => {
        if (child.geometry && !child.geometry.userData?.shared) {
          child.geometry.dispose();
        }
      });
    }
    this.meshes.clear();
    this.statusDotGeo.dispose();
  }

  sync(
    buildings,
    dt = 0.016,
    { shipTier = "cog", unlockedTechs = null, movingBuildingId = null } = {},
  ) {
    this._waveTime += dt;
    const activeIds = new Set();

    for (const b of buildings) {
      activeIds.add(b.id);

      let group = this.meshes.get(b.id);
      if (!group) {
        group = this.#createBuildingMesh(b, unlockedTechs);
        this.scene.add(group);
        this.meshes.set(b.id, group);
      } else {
        const coords = group.userData.tileCoords;
        if (
          coords.x !== b.x ||
          coords.y !== b.y ||
          group.userData.rotation !== (b.rotation ?? 0)
        ) {
          this.#updateBuildingTransform(group, b);
        }
      }

      group.visible = b.id !== movingBuildingId;
      if (!group.visible) continue;

      if (group.userData.monumentStages) {
        const completed = b.stageIndex || 0;
        if (group.userData._lastCompletedStage !== completed) {
          group.userData._lastCompletedStage = completed;
          group.userData.monumentStages.forEach((stageMesh, idx) => {
            stageMesh.visible = completed > idx;
            if (stageMesh.visible) {
              BuildingMeshFactory.ensureSubtreeMerged(group, stageMesh);
            }
          });
          if (group.userData.monumentCranes) {
            group.userData.monumentCranes.visible = !b.isMonumentComplete;
            if (group.userData.monumentCranes.visible) {
              BuildingMeshFactory.ensureSubtreeMerged(
                group,
                group.userData.monumentCranes,
              );
            }
          }
        }
      }

      if (group.userData.eraModels) {
        const effectiveStage = resolveBuildingModelStage(
          b.config,
          unlockedTechs,
        );
        if (group.userData._activeStage !== effectiveStage) {
          group.userData._activeStage = effectiveStage;
          const models = group.userData.eraModels;
          const activeModel = models[effectiveStage] || models.medieval;
          BuildingMeshFactory.ensureSubtreeMerged(group, activeModel);
          for (const model of Object.values(models)) {
            model.visible = model === activeModel;
          }
          if (group.userData.eraChimneys) {
            group.userData.chimneys =
              group.userData.eraChimneys[effectiveStage] ||
              group.userData.eraChimneys.medieval ||
              [];
          }
          if (group.userData.eraSparks) {
            group.userData.sparks =
              group.userData.eraSparks[effectiveStage] ||
              group.userData.eraSparks.medieval ||
              [];
          }
          if (group.userData.rotor) {
            group.userData._rotorVisible = isRotorChainVisible(
              group.userData.rotor,
              group,
            );
          }
        }
      }

      const isRotorActive = b.isProduction
        ? b.status === "WORKING"
        : b.effectiveStatus !== "PAUSED" &&
          b.effectiveStatus !== "SHUTDOWN" &&
          b.effectiveStatus !== "NO_POWER";

      if (
        group.userData.rotor &&
        group.userData._rotorVisible &&
        isRotorActive
      ) {
        const axis = group.userData.rotorAxis || "z";
        const eff = b.isProduction ? Math.max(0.3, b.efficiency) : 0.85;
        const spin = dt * 1.8 * eff;

        if (group.userData.rotorMode === "reciprocating") {
          const rObj = group.userData.rotor;
          if (rObj.userData._basePos === undefined) {
            rObj.userData._basePos = rObj.position[axis];
            rObj.userData._phase = 0;
          }
          rObj.userData._phase += spin * 3.4;
          const amp = rObj.userData.rotorAmp || 0.05;
          rObj.position[axis] =
            rObj.userData._basePos + Math.sin(rObj.userData._phase) * amp;
          rObj.rotation.z = Math.sin(rObj.userData._phase) * 0.08;
        } else {
          const subRotors = group.userData.rotor.userData?.subRotors;
          if (Array.isArray(subRotors) && subRotors.length > 0) {
            for (const sub of subRotors) {
              if (!isRotorChainVisible(sub, group)) continue;
              const subAxis = sub.userData?.rotorAxis || axis;
              if (sub.userData?.rotorMode === "reciprocating") {
                if (sub.userData._basePos === undefined) {
                  sub.userData._basePos = sub.position[subAxis];
                  sub.userData._phase = 0;
                }
                sub.userData._phase += spin * 3.4;
                const amp = sub.userData.rotorAmp || 0.05;
                sub.position[subAxis] =
                  sub.userData._basePos + Math.sin(sub.userData._phase) * amp;
                sub.rotation.z = Math.sin(sub.userData._phase) * 0.08;
              } else {
                sub.rotation[subAxis] += spin;
              }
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

        if (
          group.userData.shipModels &&
          group.userData._activeShipTier !== shipTier
        ) {
          group.userData._activeShipTier = shipTier;
          const activeModel =
            group.userData.shipModels[shipTier] ||
            group.userData.shipModels.cog;
          BuildingMeshFactory.ensureSubtreeMerged(group, activeModel);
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
        const warnMat = WARNING_DOT_MATERIALS[b.effectiveStatus] ?? null;
        statusDot.visible = warnMat !== null;
        if (warnMat !== null && statusDot.material !== warnMat) {
          statusDot.material = warnMat;
        }
      }
    }

    for (const [id, group] of Array.from(this.meshes.entries())) {
      if (!activeIds.has(id)) {
        this.scene.remove(group);

        group.traverse((child) => {
          if (child.geometry && !child.geometry.userData?.shared) {
            child.geometry.dispose();
          }
        });

        this.meshes.delete(id);
      }
    }
  }

  #updateBuildingTransform(group, building) {
    const tile = this.grid.getTile(building.x, building.y);
    const groundY = tile && tile.isBeach ? 0.22 : 0.25;
    group.position.set(building.x + 0.5, groundY, building.y + 0.5);
    group.rotation.y = -(building.rotation ?? 0) * (Math.PI / 2);
    group.updateMatrix();
    group.userData.tileCoords = { x: building.x, y: building.y };
    group.userData.rotation = building.rotation ?? 0;
  }

  #createBuildingMesh(building, unlockedTechs = null) {
    const seed = building.x * 7 + building.y * 13;
    const initialStage = resolveBuildingModelStage(
      building.config,
      unlockedTechs,
    );
    const { group, topHeight } = BuildingMeshFactory.create(
      building.type,
      seed,
      initialStage,
    );
    group.matrixAutoUpdate = false;
    this.#updateBuildingTransform(group, building);

    if (group.userData.rotor) {
      group.userData._rotorVisible = isRotorChainVisible(
        group.userData.rotor,
        group,
      );
    }

    const dot = new THREE.Mesh(this.statusDotGeo, STATUS_MAT_RED);
    dot.position.y = topHeight + 0.16;
    dot.matrixAutoUpdate = false;
    dot.updateMatrix();
    dot.visible = false;
    group.add(dot);
    group.userData.statusDot = dot;

    return group;
  }
}

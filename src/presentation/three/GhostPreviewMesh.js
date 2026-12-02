import * as THREE from "three";
import { BuildingModelFactory } from "./BuildingModelFactory.js";

export class GhostPreviewMesh {
  constructor() {
    this.group = new THREE.Group();
    this.modelCache = new Map();
    this.currentModel = null;

    this.validMaterial = new THREE.MeshBasicMaterial({
      color: 0x2ecc71,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });

    this.invalidMaterial = new THREE.MeshBasicMaterial({
      color: 0xe74c3c,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
  }

  _getModel(type) {
    if (!this.modelCache.has(type)) {
      const { mesh } = BuildingModelFactory.create(type, 1);

      mesh.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = false;
          child.receiveShadow = false;
          child.material = this.validMaterial;
        }
      });

      this.modelCache.set(type, mesh);
    }

    return this.modelCache.get(type);
  }

  _setMaterial(model, material) {
    if (model.userData.activeMaterial === material) return;
    model.userData.activeMaterial = material;

    model.traverse((child) => {
      if (child.isMesh) {
        child.material = material;
      }
    });
  }

  sync(ghost) {
    if (!ghost) {
      if (this.currentModel) {
        this.currentModel.visible = false;
      }
      return;
    }

    const nextModel = this._getModel(ghost.type);

    if (this.currentModel !== nextModel) {
      if (this.currentModel) {
        this.currentModel.visible = false;
      }
      if (!nextModel.parent) {
        this.group.add(nextModel);
      }
      this.currentModel = nextModel;
    }

    const targetMaterial = ghost.canBuild
      ? this.validMaterial
      : this.invalidMaterial;

    this._setMaterial(this.currentModel, targetMaterial);
    this.currentModel.position.set(ghost.worldPos.x, 0.01, ghost.worldPos.z);
    this.currentModel.visible = true;
  }
}


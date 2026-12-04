import * as THREE from "three";
import { warehouseMeshes } from "./meshes/warehouse.js";
import { lumberjackMeshes } from "./meshes/lumberjack.js";
import { sawmillMeshes } from "./meshes/sawmill.js";
import { quarryMeshes } from "./meshes/quarry.js";
import { houseMeshes } from "./meshes/house.js";

const BUILDING_BLUEPRINTS = {
    warehouse: warehouseMeshes,
    lumberjack: lumberjackMeshes,
    sawmill: sawmillMeshes,
    quarry: quarryMeshes,
    house: houseMeshes
};

const materialCache = new Map();

function getMaterial(color, roughness = 0.7) {
    const key = `${color}_${roughness}`;
    if (!materialCache.has(key)) {
        materialCache.set(key, new THREE.MeshStandardMaterial({ color, roughness }));
    }
    return materialCache.get(key);
}

function createGeometry(shape, size) {
    switch (shape) {
        case 'box':      return new THREE.BoxGeometry(...size);
        case 'cone':     return new THREE.ConeGeometry(...size);
        case 'cylinder': return new THREE.CylinderGeometry(...size);
        case 'rock':     return new THREE.DodecahedronGeometry(...size);
    }
}

export class BuildingMeshFactory {
    static create(type) {
        const group = new THREE.Group();
        const buildingTiers = BUILDING_BLUEPRINTS[type];

        const parts = (buildingTiers && buildingTiers[1]) || [
            { shape: 'box', size: [0.7, 0.7, 0.7], pos: [0, 0.35, 0], color: 0xadb5bd }
        ];

        for (const p of parts) {
            const mesh = new THREE.Mesh(
                createGeometry(p.shape, p.size),
                getMaterial(p.color, p.roughness)
            );
            if (p.pos) mesh.position.set(...p.pos);
            if (p.rot) mesh.rotation.set(...p.rot);
            group.add(mesh);
        }

        return group;
    }
}

import * as THREE from "three";

export class SceneView {
    constructor(container, gridWidth, gridHeight, eventBus) {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x87ceeb);

        this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(gridWidth / 2, 15, gridHeight + 10);
        this.camera.lookAt(gridWidth / 2, 0, gridHeight / 2);

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        container.appendChild(this.renderer.domElement);

        this._initLights();
        this._initGround(gridWidth, gridHeight);
        this._bindEvents(eventBus);
    }

    _initLights() {
        const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
        dirLight.position.set(10, 20, 10);
        this.scene.add(dirLight, new THREE.AmbientLight(0xffffff, 0.5));
    }

    _initGround(w, h) {
        const gridHelper = new THREE.GridHelper(w, w);
        gridHelper.position.set(w / 2 - 0.5, 0, h / 2 - 0.5);
        this.scene.add(gridHelper);
    }

    _bindEvents(eventBus) {
        // Реакция на постройку дороги
        eventBus.on('ROAD_BUILT', ({ x, y }) => {
            const geo = new THREE.BoxGeometry(0.9, 0.05, 0.9);
            const mat = new THREE.MeshStandardMaterial({ color: 0x555555 });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(x, 0.025, y);
            this.scene.add(mesh);
        });

        // Реакция на постройку здания
        eventBus.on('BUILDING_BUILT', (building) => {
            const color = building.type === 'lumberjack' ? 0x2e8b57 : 0xd2691e;
            const geo = new THREE.BoxGeometry(0.8, 1, 0.8);
            const mat = new THREE.MeshStandardMaterial({ color });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(building.x, 0.5, building.y);
            this.scene.add(mesh);
        });
    }

    render() {
        this.renderer.render(this.scene, this.camera);
    }
}

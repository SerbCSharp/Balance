import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { BuildingMeshFactory } from "./BuildingMeshFactory.js";

export class SceneView {
    constructor(container, gridMap, eventBus) {
        this.gridMap = gridMap;
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x87ceeb);
        this.scene.fog = new THREE.FogExp2(0x87ceeb, 0.012);

        const w = gridMap.width;
        const h = gridMap.height;

        this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(w / 2, 22, h + 12);

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(this.renderer.domElement);

        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.tileMeshes = [];
        this.onTileClick = null;

        this._initControls(w, h);
        this._initLights();
        this._initOcean();
        this._buildIslandMesh();
        this._initCursor();
        this._bindEvents(eventBus);

        window.addEventListener('resize', this._onResize.bind(this));
        this.renderer.domElement.addEventListener('pointermove', this._onPointerMove.bind(this));
        this.renderer.domElement.addEventListener('click', this._onClick.bind(this));
    }

    _initControls(w, h) {
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.target.set(w / 2 - 0.5, 0, h / 2 - 0.5);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.maxPolarAngle = Math.PI / 2.2;
        this.controls.minDistance = 5;
        this.controls.maxDistance = 60;
        this.controls.update();
    }

    _initLights() {
        const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
        dirLight.position.set(20, 35, 15);
        this.scene.add(dirLight, new THREE.AmbientLight(0xffffff, 0.6));
    }

    _initOcean() {
        const waterGeo = new THREE.PlaneGeometry(300, 300);
        const waterMat = new THREE.MeshStandardMaterial({
            color: 0x1e6091,
            roughness: 0.3,
            metalness: 0.1
        });
        const ocean = new THREE.Mesh(waterGeo, waterMat);
        ocean.rotation.x = -Math.PI / 2;
        ocean.position.y = -0.1;
        this.scene.add(ocean);
    }

    _buildIslandMesh() {
        const sandMat = new THREE.MeshStandardMaterial({ color: 0xe9c46a });
        const grassMat = new THREE.MeshStandardMaterial({ color: 0x52b788 });
        const lineMat = new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.12 });

        const tileGeo = new THREE.BoxGeometry(1, 0.4, 1);
        const edgesGeo = new THREE.EdgesGeometry(tileGeo);

        for (let y = 0; y < this.gridMap.height; y++) {
            for (let x = 0; x < this.gridMap.width; x++) {
                const tile = this.gridMap.getTile(x, y);
                if (tile.terrain === 'water') continue;

                const isSand = tile.terrain === 'sand';
                const mesh = new THREE.Mesh(tileGeo, isSand ? sandMat : grassMat);
                const heightOffset = isSand ? -0.05 : 0.05;
                mesh.position.set(x, heightOffset, y);
                mesh.userData = { x, y };

                const wireframe = new THREE.LineSegments(edgesGeo, lineMat);
                mesh.add(wireframe);

                this.tileMeshes.push(mesh);
                this.scene.add(mesh);
            }
        }
    }

    _initCursor() {
        const geo = new THREE.BoxGeometry(1.02, 0.45, 1.02);
        const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true });
        this.cursorMesh = new THREE.Mesh(geo, mat);
        this.cursorMesh.visible = false;
        this.scene.add(this.cursorMesh);
    }

    _getHoveredTile(event) {
        const rect = this.renderer.domElement.getBoundingClientRect();
        this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.camera);
        const hits = this.raycaster.intersectObjects(this.tileMeshes, false);
        return hits.length > 0 ? hits[0].object.userData : null;
    }

    _onPointerMove(event) {
        const coords = this._getHoveredTile(event);
        if (coords) {
            const tile = this.gridMap.getTile(coords.x, coords.y);
            const yPos = tile && tile.terrain === 'sand' ? -0.05 : 0.05;
            this.cursorMesh.visible = true;
            this.cursorMesh.position.set(coords.x, yPos, coords.y);
        } else {
            this.cursorMesh.visible = false;
        }
    }

    _onClick(event) {
        const coords = this._getHoveredTile(event);
        if (coords && this.onTileClick) {
            this.onTileClick(coords.x, coords.y);
        }
    }

    _bindEvents(eventBus) {
        eventBus.on('ROAD_BUILT', ({ x, y }) => {
            const tile = this.gridMap.getTile(x, y);
            const surfaceY = tile && tile.terrain === 'sand' ? 0.15 : 0.25;
            const geo = new THREE.BoxGeometry(0.9, 0.05, 0.9);
            const mat = new THREE.MeshStandardMaterial({ color: 0x6c584c });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(x, surfaceY + 0.025, y);
            this.scene.add(mesh);
        });

        eventBus.on('BUILDING_BUILT', (building) => {
            const tile = this.gridMap.getTile(building.x, building.y);
            const surfaceY = tile && tile.terrain === 'sand' ? 0.15 : 0.25;
            const buildingGroup = BuildingMeshFactory.create(building.type);
            buildingGroup.position.set(building.x, surfaceY, building.y);
            this.scene.add(buildingGroup);
        });
    }

    _onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    render() {
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }
}
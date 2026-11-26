import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Light } from 'three';
import { Sky } from 'three/addons/objects/Sky.js';

import { degToRad } from '/math-utils.js'

// Point
export class Scene {
    constructor() {
        // create three scene and camera
        this.instance = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        
        // create three renderer
        this.renderer = new THREE.WebGLRenderer();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        // enable fancy lighting on this renderer!
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFShadowMap;    
        document.body.appendChild(this.renderer.domElement);
        
        // create three controls
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        // lets add camera damping for smoother movement!
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.15;
    }

    // Internal methods
    _animate() {
        this.controls.update();
        this.renderer.render(this.instance, this.camera);
    }

    _handleResize() {
        const width = window.innerWidth;
        const height = window.innerHeight;

        // Update camera aspect and projection matrix
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();

        // Update renderer size and pixel ratio
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }

    // Public methods
    // construct geometry
    initGeometry() {
        // create three plane for ground
        const floorGeometry = new THREE.PlaneGeometry(10, 10);
        const floorMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00, side: THREE.DoubleSide });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        floor.receiveShadow = true;
        floor.castShadow = true;
        floor.rotation.x = degToRad(90);

        this.instance.add(floor);

        this.camera.position.set(0, 5, 10);
        this.camera.lookAt(floor.position);
        this.controls.update();

        // create a light
        const _sunLight = new THREE.DirectionalLight(0xffffff, 2);
        _sunLight.position.set(5, 10, 7);
        _sunLight.castShadow = true;
        this.instance.add(_sunLight);

        // create a sky
        // 1. Initialize and scale the sky dome
        const sky = new Sky();
        sky.scale.setScalar(450000);

        // 2. Configure atmospheric uniforms
        const uniforms = sky.material.uniforms;
        uniforms['turbidity'].value = 10;
        uniforms['rayleigh'].value = 3;
        uniforms['mieCoefficient'].value = 0.005;
        uniforms['mieDirectionalG'].value = 0.7;

        // 3. Position the sun
        const sun = new THREE.Vector3();
        const phi = THREE.MathUtils.degToRad(90 - 2); // Elevation (2 degrees above horizon)
        const theta = THREE.MathUtils.degToRad(180);  // Azimuth

        sun.setFromSphericalCoords(1, phi, theta);
        uniforms['sunPosition'].value.copy(sun);

        this.instance.add(sky);
    }

    // bind/unbind methods
    bindProcesses() {
        this.renderer.setAnimationLoop(this._animate.bind(this));
    }

    unbindProcesses() {
        this.renderer.setAnimationLoop(null)
    }
    
    unbindEvents() {
        window.removeEventListener('resize', this._handleResize.bind(this));
    }

    bindEvents() {
        window.addEventListener('resize', this._handleResize.bind(this));
    }

}
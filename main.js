// import * as THREE from 'three';
// import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// // Create a scene
// const scene = new THREE.Scene();

// // Create a camera
// const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
// camera.position.z = 5;

// // Create a renderer
// const renderer = new THREE.WebGLRenderer();
// renderer.setSize(window.innerWidth, window.innerHeight);
// document.body.appendChild(renderer.domElement);

// // Create a floor
// const floorGeometry = new THREE.PlaneGeometry(10, 10);
// const floorMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00, side: THREE.DoubleSide });
// const floor = new THREE.Mesh(floorGeometry, floorMaterial);
// floor.rotation.x = Math.PI / 2;
// scene.add(floor);

// // Move camera away from the floor
// camera.position.y = 5;
// camera.lookAt(floor.position);

// // Create a cube
// const geometry = new THREE.BoxGeometry();
// const material = new THREE.MeshBasicMaterial({ color: 0x0000ff });
// const cube = new THREE.Mesh(geometry, material);
// scene.add(cube);

// window.addEventListener('resize', () => {
//   const width = window.innerWidth;
//   const height = window.innerHeight;

//   // Update camera aspect and projection matrix
//   camera.aspect = width / height;
//   camera.updateProjectionMatrix();
  

//   // Update renderer size and pixel ratio
//   renderer.setSize(width, height);
//   renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
// });

// const controls = new OrbitControls( camera, renderer.domElement );
// camera.position.set( 0, 5, 0 );
// controls.update();


// // Animation loop
// function animate() {
//     requestAnimationFrame(animate);
//     cube.rotation.x += 0.01;
//     cube.rotation.y += 0.01;
//     // required if controls.enableDamping or controls.autoRotate are set to true
// 	controls.update();
//     renderer.render(scene, camera);
// }

// animate();
import { Scene } from '/scene-handler.js'

// Start
const myScene = new Scene();
myScene.initGeometry();
myScene.bindProcesses();
myScene.bindEvents();
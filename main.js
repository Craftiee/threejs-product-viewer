//Import THREE and OrbitControls
import * as THREE from "three";
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// 1. Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

// 2. Camera
const camera = new THREE.PerspectiveCamera(
    75,                                         // FOV (degrees)
    window.innerWidth / window.innerHeight,     //aspect ratio
    0.1,                                        // near clipping plane
    1000                                        // far clipping plane
);

camera.position.z = 5;

// 3. Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById('viewer'), //user viewer identifier in HTML
    antialias: true

});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true; //Enable shadow render
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

//OrbitControls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxDistance = 10;
controls.minDistance = 2;

controls.autoRotate = true;
controls.autoRotateSpeed = 1.5;


//Creating cube gemometry

const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ color: 0x00d2ff });
const cube = new THREE.Mesh(geometry, material);
//scene.add(cube);

//Creating phone-like geometry

const phoneGeometry = new THREE.BoxGeometry(1.5, 2.8, 0.15, 4, 4, 4);
const phoneMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x1a1a2e,
    metalness: 0.7,
    roughness: 0.2,
    reflectivity: 1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1
});
const phone = new THREE.Mesh(phoneGeometry, phoneMaterial);
phone.castShadow = true;
//Add phone to scene
scene.add(phone);
phone.rotation.x = -0.1;
phone.rotation.y = 0.3;


//Creating the phone screen
const screenGeometry = new THREE.PlaneGeometry(1.3, 2.5);
const screenMaterial = new THREE.MeshStandardMaterial({
    color: 0x00d2ff,
    emissive: 0x00d2ff,
    emissiveIntensity: 0.3
});

const phoneScreen = new THREE.Mesh(screenGeometry, screenMaterial);
phoneScreen.position.z = 0.08;
phone.add(phoneScreen);



//Set soft ambient light, eliminates darkness

const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

//Set Directional Light

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5);
//scene.add(directionalLight);


//Additional lighting setup

//Main light
const mainLight = new THREE.DirectionalLight(0xffffff, 1);
mainLight.position.set(5, 5, 5);
mainLight.castShadow = true;
scene.add(mainLight);

//Fill light
const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
fillLight.position.set(-5, 0, 5);
scene.add(fillLight);

//Rim light
const rimLight = new THREE.DirectionalLight(0xffffff, 0.5);
rimLight.position.set(0, 0, -5);
scene.add(rimLight);


//Floor
const floorGeometry = new THREE.PlaneGeometry(20, 20);
const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x111122,
    roughness: 0.8
});
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -2;
floor.receiveShadow = true;
scene.add(floor);


//Animate function
function animate() {
    requestAnimationFrame(animate);

    controls.update();

    renderer.render(scene, camera);

}

animate();

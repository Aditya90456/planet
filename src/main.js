import './style.css' 
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { gsap } from 'gsap/gsap-core';
// Get the canvas element
const canvas = document.getElementById('canvas');

// Set up renderer with device pixel ratio
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

// Create a new scene
const scene = new THREE.Scene();

// Set up a camera
const camera = new THREE.PerspectiveCamera(
  30,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z=10;

// Add OrbitControls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
const radius = 1;
const segments = 32;
const color=[0x44aa88,0x8844aa,0xaa8844,0x4488aa];
const group=new THREE.Group();
// Add a simple object (optional, for visualization)  
// Create a large sphere for the star background
const starTexture = new THREE.TextureLoader().load('/stars.jpg');
const starGeometry = new THREE.SphereGeometry(50, 64, 64);
const starMaterial = new THREE.MeshBasicMaterial({
  map: starTexture,
  side: THREE.BackSide
});
const starSphere = new THREE.Mesh(starGeometry, starMaterial);
scene.add(starSphere);
// Throttle the 'wheel' event to run at most once every 2 seconds\
let lastWheel = 0; 

window.addEventListener('click', () => {
  const now = Date.now();

  if (now - lastWheel >= 2000) { 
    lastWheel = now;
}

    const headings = document.querySelectorAll('.h1');
    gsap.to(headings, {
      
      y: `-=${100}em`, // Move up by one-third of the height
      duration: 1,
      ease: 'power2.out'
    });
  
});



const orbitradius=4.5;

// HDR environment lighting
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';

// Set renderer to use physically correct lighting and output encoding for HDR
renderer.physicallyCorrectLights = true;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;

// Load an HDR environment map and set it as the scene's environment and background
new RGBELoader()
  .setPath('https://cdn.jsdelivr.net/gh/pmndrs/drei-assets@master/hdri/')
  .load('venice_sunset_1k.hdr', function (texture) {
    texture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = texture; 
  });
const textures=['/csilla/color.png','/earth/map.jpg','/venus/map.jpg','/volcanic/color.png'];
for(let i=0;i<4;i++){
  const texture=new THREE.TextureLoader().load(textures[i]);
  texture.colorSpace=THREE.SRGBColorSpace;
  // Create a sphere geometry and a basic material
  const geometry = new THREE.SphereGeometry(radius, segments, segments);
  const material = new THREE.MeshStandardMaterial({ map: texture, wireframe: false });
  const sphere = new THREE.Mesh(geometry, material);
  const angle=i/4*(Math.PI*2);
  sphere.position.x=orbitradius*Math.cos(angle);
  sphere.position.z=orbitradius*Math.sin(angle);
  group.add(sphere);
}
// Add a light
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 10, 7.5);
scene.add(light);
scene.add(group);

// Handle window resize
window.addEventListener('resize', () => {
  const width = window.innerWidth;
  const height = window.innerHeight;
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
});

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

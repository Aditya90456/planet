import './style.css' 
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// Get the canvas element
const canvas = document.getElementById('canvas');

// Set up renderer with device pixel ratio
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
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
camera.position.set(0, 0, 10);

// Add OrbitControls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
const radius = 5;
const segments = 32;
const color=[0x44aa88,0x8844aa,0xaa8844,0x4488aa];
const group=new THREE.Group();
// Add a simple object (optional, for visualization) 
for(let i=0;i<4;i++){
  // Create a sphere geometry and a basic material
  const geometry = new THREE.SphereGeometry(radius, segments, segments);
  const material = new THREE.MeshBasicMaterial({ color: color[i], wireframe: false });
  const sphere = new THREE.Mesh(geometry, material);
  const angle=i/4*(Math.PI*2);
  sphere.position.x=Math.cos(angle);
  sphere.position.z=Math.sin(angle);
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

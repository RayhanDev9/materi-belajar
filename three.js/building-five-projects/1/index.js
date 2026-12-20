import * as THREE from "three";
import { OrbitControls } from "jsm/controls/OrbitControls.js";

const w = window.innerWidth;
const h = window.innerHeight;

// Inisialisasi renderer WebGL dengan antialias agar tepi objek lebih halus
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);

// Pengaturan kamera perspektif (FOV, rasio aspek, batas dekat & jauh)
const fov = 75;
const aspect = w / h;
const near = 0.1;
const far = 10;

const camere = new THREE.PerspectiveCamera(fov, aspect, near, far);

camere.position.z = 2;
const scene = new THREE.Scene();

// Kontrol orbit untuk memutar/zoom kamera dengan mouse (dengan efek damping)
const controls = new OrbitControls(camere, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.03;

// Geometri ikosahedron (jari-jari 1.0, detail subdivisi 2) & material standar flat-shaded
const geo = new THREE.IcosahedronGeometry(1.0, 2);
// const mat = new THREE.MeshBasicMaterial({
//   color: 0xccff,
// });

const mat = new THREE.MeshStandardMaterial({
  color: 0xccff,
  flatShading: true,
});

const mesh = new THREE.Mesh(geo, mat);
scene.add(mesh);

// Lapisan wireframe sedikit lebih besar (1.001x) agar garis terlihat di atas mesh utama
const wireMat = new THREE.MeshBasicMaterial({
  color: 0xffff,
  wireframe: true,
});

const wireMesh = new THREE.Mesh(geo, wireMat);
wireMesh.scale.setScalar(1.001);
scene.add(wireMesh);

// Cahaya hemisphere (warna langit di atas, warna pantulan tanah di bawah)
const hemiLight = new THREE.HemisphereLight(0x0099ff, 0xaa5500);
scene.add(hemiLight);

// Loop animasi per frame
function animate(t = 0) {
  console.log(t);

  requestAnimationFrame(animate);

  mesh.rotation.y = t * 0.0001;

  // mesh.scale.setScalar(Math.cos(t * 0.001) + 1.0);
  renderer.render(scene, camere);
  controls.update();
}

animate();

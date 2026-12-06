import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makePost } from '/core/three/post.js';
import { clamp, lerp, seg, ss, eio, eo, back, track, mulberry } from '/core/lib.js';

const W = 1920, H = 1080;
const S = 1 / 500;
const QS = new URLSearchParams(location.search);

// ---------------------------------------------------------------- renderer, room, post
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(2); renderer.setSize(W, H);
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = .92;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 60);
const post = makePost(renderer, scene, camera, W, H, { ssaa: 2, ao: true, aoRadius: .03, aoScale: 1.3, aoThickness: .05, aoAmt: .8 });
post.bloom.strength = .22; post.bloom.radius = .5; post.bloom.threshold = 1.0;
post.dof.ao.updateGtaoMaterial({ samples: 24 }); post.dof.ao.updatePdMaterial({ radius: 10, samples: 24, rings: 3 });
post.vig.uniforms.amt.value = .4;
// glowing, themed background: redrawn each frame with the section's glow colour
const bgc = document.createElement('canvas'); bgc.width = 512; bgc.height = 288;
const bgt = new THREE.CanvasTexture(bgc); bgt.colorSpace = THREE.SRGBColorSpace; scene.background = bgt;
const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .02).texture;
scene.environmentIntensity = .22; scene.backgroundIntensity = 1.0;
scene.environmentIntensity = .22; scene.backgroundIntensity = 1.0;
function drawBg(t) {
  const g = bgc.getContext('2d'), gr = g.createRadialGradient(256, 160, 10, 256, 160, 330);
  gr.addColorStop(0, '#15171b'); gr.addColorStop(.55, '#0a0b0d'); gr.addColorStop(1, '#030304');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 288); bgt.needsUpdate = true;
}

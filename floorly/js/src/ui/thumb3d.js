// 3D pictures for the Furnish tiles: each catalogue item is rendered once from its real 3D model
// (front-right view, soft shadow, transparent background) and kept for the rest of the visit.
import * as THREE from "../vendor/three.module.js";
import { FURNITURE_BY_KIND, itemDef } from "../lib/furniture.js";
import { itemModel } from "./three3d.js";

const W = 280, H = 210; // 4:3, like the tiles
const cache = new Map(), queued = new Set(), queue = [];
let R = null, busy = false, failed = false;

function setup() {
  const canvas = document.createElement("canvas"); canvas.width = W; canvas.height = H;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false); renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd9d3c7, 1.7));
  const sun = new THREE.DirectionalLight(0xfff6ea, 2.2); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 6; sun.shadow.bias = -0.0005;
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0xe8f0ff, 0.6); fill.position.set(-3, 2, 4); scene.add(fill);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ opacity: 0.18 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const camera = new THREE.PerspectiveCamera(28, W / H, 0.01, 200);
  return { renderer, scene, sun, ground, camera };
}

function render(kind) {
  const def = itemDef({ kind }) || FURNITURE_BY_KIND[kind];
  if (!def) return null;
  R ||= setup();
  const { renderer, scene, sun, ground, camera } = R;
  const model = itemModel(def, null);
  scene.add(model);
  const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
  const radius = Math.max(size.length() / 2, 0.05);
  // Front-right, slightly from above (item fronts face +z).
  const dir = new THREE.Vector3(0.62, size.y < 0.08 ? 1.4 : 0.55, 1).normalize();
  // Start from a sphere fit, then measure the projected box and move in until it fills ~86% of the picture.
  const fov = (camera.fov * Math.PI) / 180;
  let dist = radius / Math.sin(fov / 2);
  const corners = [];
  for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) corners.push(new THREE.Vector3(x, y, z));
  for (let i = 0; i < 3; i++) {
    camera.position.copy(mid).addScaledVector(dir, dist); camera.near = dist / 50; camera.far = dist * 4; camera.lookAt(mid); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    let ext = 0;
    for (const c of corners) { const v = c.clone().project(camera); ext = Math.max(ext, Math.abs(v.x), Math.abs(v.y)); }
    dist *= Math.max(0.3, ext / 0.86);
  }
  camera.position.copy(mid).addScaledVector(dir, dist); camera.near = dist / 50; camera.far = dist * 4; camera.lookAt(mid); camera.updateProjectionMatrix();
  ground.position.set(mid.x, box.min.y - 0.001, mid.z); ground.scale.setScalar(radius * 8);
  sun.position.set(mid.x - radius * 1.5, mid.y + radius * 4, mid.z + radius * 2.5); sun.target.position.copy(mid);
  const sc = sun.shadow.camera; sc.left = sc.bottom = -radius * 2; sc.right = sc.top = radius * 2; sc.near = 0.01; sc.far = radius * 12; sc.updateProjectionMatrix();
  renderer.render(scene, camera);
  const url = renderer.domElement.toDataURL("image/png");
  scene.remove(model); model.traverse((o) => o.geometry?.dispose());
  return url;
}

function pump() {
  if (busy) return; busy = true;
  requestAnimationFrame(() => {
    const t0 = performance.now();
    while (queue.length && performance.now() - t0 < 24) {
      const kind = queue.shift();
      let url = null;
      try { url = render(kind); } catch (e) { console.warn("Furnish picture failed for", kind, e); }
      if (!url) continue;
      cache.set(kind, url);
      document.querySelectorAll(`[data-t3="${CSS.escape(kind)}"]`).forEach((el) => { el.outerHTML = imgTag(kind, url); });
    }
    busy = false;
    if (queue.length) pump();
  });
}

const imgTag = (kind, url) => `<img class="pv3" src="${url}" alt="" draggable="false">`;

/** 3D picture of an item as an <img>, or null while it is still being rendered (it then replaces the placeholder marked data-t3). */
export function thumb3d(kind) {
  if (failed || kind === "_draft") return null;
  if (cache.has(kind)) return imgTag(kind, cache.get(kind));
  if (!queued.has(kind)) {
    queued.add(kind); queue.push(kind); pump();
  }
  return null;
}

/** Forget a picture (for example after a custom item was edited). */
export const forgetThumb = (kind) => { cache.delete(kind); queued.delete(kind); };

try { if (!document.createElement("canvas").getContext("webgl2") && !document.createElement("canvas").getContext("webgl")) failed = true; } catch { failed = true; }

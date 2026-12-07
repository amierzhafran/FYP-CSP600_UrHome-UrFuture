// Real-time 3D view (Three.js r160, from floorplan-3d). Builds walls with door / window
// openings, textured floors and simple furniture models from the plan, with an orbit
// camera and a first-person walk mode. Plan units are centimetres; the scene uses metres.
import * as THREE from "../vendor/three.module.js";
import { OrbitControls } from "../vendor/addons/OrbitControls.js";
import { FURNITURE_BY_KIND, itemDef } from "../lib/furniture.js";
import { FP3D_COLORS, buildFp3dModel } from "./fp3dModels.js";
import { WALL_HEIGHT, WALL_THICKNESS, closestOnSegment, interiorPoint, isEmptyPlan, planBounds, signedArea } from "../lib/planner.js";
import { LEVEL_H, RAIL_H, levelsBounds } from "../lib/levels.js";
import { isUnder } from "./glyph.js";

const M = 0.01;
const T = WALL_THICKNESS * M;
const DOOR_H = 2.1, SILL = 0.9, HEAD = 2.1, CUT_H = 1.1, EYE = 1.6;

const TONES = {
  fabric: "#8fa3b7", wood: "#b88a5c", white: "#f5f4f0", metal: "#c4c8cd", plant: "#4f9a4e", rug: "#e2b3a0",
  dark: "#45484b", red: "#c4463d", yellow: "#e8c34a", green: "#4f9a6a", blue: "#78a6d3", pink: "#e8b0bc",
  beige: "#e4d9c1", gray: "#73777e", orange: "#e5994a", glass: "#cfe3ee", deck: "#a77d52", edge: "#3a3d40",
  grass: "#5fa64a", paving: "#b8826a", gravel: "#cfcac0",
};

/* ---------- procedural textures (canvas, so they work offline and from file://) ---------- */
function rnd(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
function canvasTex(draw, metres = 2, size = 512) {
  const c = document.createElement("canvas"); c.width = c.height = size;
  draw(c.getContext("2d"), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / metres, 1 / metres);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
function planks(base, vary, seed) {
  return (g, n) => {
    const r = rnd(seed), rows = 8, ph = n / rows;
    for (let i = 0; i < rows; i++) {
      let x = -r() * n;
      while (x < n) {
        const len = n * (0.7 + r() * 0.6), l = vary * (r() - 0.5);
        g.fillStyle = `hsl(${base[0] + l * 0.4}, ${base[1]}%, ${base[2] + l}%)`;
        g.fillRect(x, i * ph, len, ph);
        g.globalAlpha = 0.08;
        for (let k = 0; k < 7; k++) { g.fillStyle = r() > 0.5 ? "#000" : "#fff"; g.fillRect(x, i * ph + r() * ph, len, 1 + r() * 1.5); }
        g.globalAlpha = 0.35; g.fillStyle = "#5a3d24"; g.fillRect(x, i * ph, 1.5, ph); g.globalAlpha = 1;
        x += len;
      }
      g.globalAlpha = 0.3; g.fillStyle = "#5a3d24"; g.fillRect(0, i * ph, n, 1.5); g.globalAlpha = 1;
    }
  };
}
function tiles(fill, grout, count, seed, noise = 6) {
  return (g, n) => {
    const r = rnd(seed), s = n / count;
    g.fillStyle = grout; g.fillRect(0, 0, n, n);
    for (let i = 0; i < count; i++) for (let j = 0; j < count; j++) {
      const l = (r() - 0.5) * noise; g.fillStyle = `hsl(${fill[0]}, ${fill[1]}%, ${fill[2] + l}%)`;
      g.fillRect(i * s + 1.5, j * s + 1.5, s - 3, s - 3);
    }
  };
}
function speckle(fill, amount, seed) {
  return (g, n) => {
    const r = rnd(seed); g.fillStyle = `hsl(${fill[0]}, ${fill[1]}%, ${fill[2]}%)`; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 9000; i++) { g.fillStyle = `hsla(${fill[0]}, ${fill[1]}%, ${fill[2] + (r() - 0.5) * amount}%, .6)`; g.fillRect(r() * n, r() * n, 2, 2); }
  };
}
function bricks(fill, joint, seed) {
  return (g, n) => {
    const r = rnd(seed), rows = 10, bh = n / rows, bw = bh * 2;
    g.fillStyle = joint; g.fillRect(0, 0, n, n);
    for (let i = 0; i < rows; i++) for (let x = i % 2 ? -bw / 2 : 0; x < n; x += bw) {
      const l = (r() - 0.5) * 10; g.fillStyle = `hsl(${fill[0]}, ${fill[1]}%, ${fill[2] + l}%)`;
      g.fillRect(x + 2, i * bh + 2, bw - 4, bh - 4);
    }
  };
}
/** A ground material whose pattern keeps its real size on an item w × d metres big. */
function groundMat(key, w, d) {
  const base = floorMats()[key]; if (!base) return null;
  const k = key + w.toFixed(2) + "x" + d.toFixed(2);
  if (!matCache.has(k)) {
    const t = base.map.clone(); t.needsUpdate = true;
    const metres = 1 / base.map.repeat.x; t.repeat.set(w / metres, d / metres);
    matCache.set(k, new THREE.MeshStandardMaterial({ map: t, roughness: base.roughness }));
  }
  return matCache.get(k);
}
let FLOOR_MATS = null;
function floorMats() {
  if (FLOOR_MATS) return FLOOR_MATS;
  const mk = (draw, metres, rough = 0.75) => new THREE.MeshStandardMaterial({ map: canvasTex(draw, metres), roughness: rough });
  FLOOR_MATS = {
    wood: mk(planks([31, 45, 60], 4, 7), 2, 0.6),
    deck: mk(planks([24, 36, 46], 4, 11), 2, 0.8),
    tile: mk(tiles([210, 12, 90], "#c9ced3", 4, 3), 2, 0.4),
    stone: mk(tiles([40, 10, 83], "#b9b3a6", 3, 5, 8), 2, 0.6),
    carpet: mk(speckle([140, 22, 78], 10, 9), 1, 1),
    grass: mk(speckle([110, 45, 52], 18, 13), 1, 1),
    paving: mk(bricks([16, 38, 56], "#8f7a6a", 21), 1.2, 0.85),
    gravel: mk(speckle([40, 8, 78], 22, 17), 0.6, 1),
  };
  return FLOOR_MATS;
}

/* ---------- small mesh helpers ---------- */
const matCache = new Map();
function mat(color, opts = {}) {
  const k = color + JSON.stringify(opts);
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshStandardMaterial({ color, roughness: 0.7, ...opts }));
  return matCache.get(k);
}
function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(Math.max(w, 0.005), Math.max(h, 0.005), Math.max(d, 0.005)), m);
  o.position.set(x, y + h / 2, z); o.castShadow = o.receiveShadow = true; return o;
}
function cyl(rt, rb, h, m, x = 0, y = 0, z = 0, seg = 24) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  o.position.set(x, y + h / 2, z); o.castShadow = o.receiveShadow = true; return o;
}
function ball(r, m, x = 0, y = 0, z = 0, sy = 1) {
  const o = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), m);
  o.position.set(x, y, z); o.scale.y = sy; o.castShadow = true; return o;
}
const lighter = (hex, f) => "#" + new THREE.Color(hex).lerp(new THREE.Color("#ffffff"), f).getHexString();
const darker = (hex, f) => "#" + new THREE.Color(hex).lerp(new THREE.Color("#000000"), f).getHexString();

/* Floorly items drawn with floorplan-3d's detailed models (Floorly kind -> floorplan-3d type). */
const FP3D = {
  sofa: "sofa", sofa2: "sofa", sofaGrey: "sofa", armchair: "armchair", armchairRed: "armchair", wingChair: "armchair", lounge: "armchair",
  sofaCorner: "cornersofa", doubleBed: "bed", singleBed: "bed", kingBed: "bed", queenBed: "bed", daybed: "bed", crib: "crib", cradle: "crib",
  nightstand: "nightstand", nightstand2: "nightstand", wardrobe: "wardrobe", wardrobeSmall: "wardrobe", wardrobe2: "wardrobe", hallCloset: "wardrobe",
  sideboard: "cabinet", kidCabinet: "cabinet", filingCab: "cabinet", dresser: "dresser", dresser3: "dresser",
  desk: "desk", deskStanding: "desk", kidDesk: "desk", officeSet: "desk", diningChair: "chair", chairModern: "chair", chairCane: "chair", gardenChair: "chair",
  officeChair: "officechair", chairExec: "officechair", chairMesh: "officechair", bookshelf: "bookshelf", kidShelf: "bookshelf",
  coffeeTable: "coffeetable", coffeeNest: "coffeetable", tvStand: "tvstand", rug: "rug", rugLarge: "rug", runner: "rug",
  plant: "plant", fern: "plant", plantBig: "plant", diningTable: "table", diningLong: "table", meetingTable: "table", gardenTable: "table", diningRound: "roundtable",
  counter: "counter", kitchenRow: "counter", kitchenSmall: "counter", base120: "counter", base60: "counter", island: "island", islandSmall: "island", islandL: "island",
  stove: "stove", sink: "ksink", fridge: "fridge", toilet: "toilet", toiletWall: "toilet", basinVanity: "vanity", basinDouble: "vanity",
  shower: "shower", showerLong: "shower", showerCorner: "shower", bathtub: "bathtub", bathFree: "bathtub", washer: "washer", dryer: "dryer",
  floorLamp: "floorlamp", barStool: "barstool", barStoolBack: "barstool", tv: "tv", ac: "acwall", dishwasher: "dishwasher", piano: "piano", treadmill: "treadmill",
  // items that came over from floorplan-3d
  beanbag: "beanbag", sideTable: "sidetable", waterHeater: "waterheater", airPurifier: "purifier", floorAC: "aircon", ovenTower: "ovencol", bayCushion: "baycushion", shoeCabinet: "shoecab",
};
const STRONG = new Set(["red", "gray", "dark", "blue", "pink", "green", "yellow", "orange"]);
const hashSeed = (str) => { let h = 7; for (const ch of String(str)) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h) % 100000; };
/** Detailed floorplan-3d model for an item, or null when there is no match. `f` is the placed item (for a user-picked colour). */
export function detailedModel(def, f) {
  const type = FP3D[def.kind];
  if (!type) return null;
  // A colour the user picked, or a distinctive catalogue colour (red armchair, grey sofa…), wins; otherwise floorplan-3d's own soft colour.
  const base = FURNITURE_BY_KIND[def.kind]?.tone, picked = f?.tone && f.tone !== base ? f.tone : null;
  const color = picked ? TONES[picked] : STRONG.has(base) ? TONES[base] : FP3D_COLORS[type];
  try { return buildFp3dModel({ type, w: def.w * 10, d: def.d * 10, color: color || "#dddddd", cx: hashSeed(f?.id ?? def.kind), cy: 0 }); }
  catch (e) { console.warn("3D model failed for", def.kind, e); return null; }
}

/** A simple but recognisable model for one catalogue item. Local axes: x = width, z = depth (back at -z), y = up. */
function furnitureModel(def) {
  const g = new THREE.Group(), w = def.w * M, d = def.d * M, h = Math.max(def.h * M, 0.01);
  const c = TONES[def.tone] || TONES.white, m = mat(c), dark = mat(darker(c, 0.35)), light = mat(lighter(c, 0.35));
  const legs = (top, inset, lm = dark) => { for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(box(0.045, top, 0.045, lm, sx * (w / 2 - inset), 0, sz * (d / 2 - inset))); };
  switch (def.shape) {
    case "table": g.add(box(w, 0.04, d, m, 0, h - 0.04)); legs(h - 0.04, 0.06); break;
    case "round": {
      const r = Math.min(w, d) / 2;
      if (h < 0.6) g.add(cyl(r, r, h, m));
      else { g.add(cyl(r, r, 0.04, m, 0, h - 0.04)); g.add(cyl(0.04, 0.04, h - 0.04, dark)); g.add(cyl(r * 0.5, r * 0.55, 0.03, dark)); }
      break;
    }
    case "chair": {
      const seat = Math.min(0.46, h * 0.5);
      g.add(box(w, 0.06, d, m, 0, seat)); legs(seat, 0.04);
      g.add(box(w, h - seat - 0.06, 0.05, m, 0, seat + 0.06, -d / 2 + 0.025));
      break;
    }
    case "sofa": {
      const seatH = h * 0.48, arm = Math.min(0.16, w * 0.12), back = Math.min(0.22, d * 0.28);
      g.add(box(w, seatH * 0.55, d, dark, 0, 0));
      g.add(box(w - arm * 2, seatH * 0.45, d - back, light, 0, seatH * 0.55, back / 2));
      g.add(box(w, h - seatH * 0.55, back, m, 0, seatH * 0.55, -d / 2 + back / 2));
      for (const s of [-1, 1]) g.add(box(arm, h * 0.68 - seatH * 0.55, d, m, s * (w / 2 - arm / 2), seatH * 0.55, 0));
      break;
    }
    case "bed": {
      const frame = Math.min(0.3, h * 0.55);
      g.add(box(w, frame, d, m));
      g.add(box(w - 0.06, Math.max(h - frame, 0.12), d - 0.12, mat("#fbfaf7"), 0, frame, 0.03));
      g.add(box(w, Math.max(h + 0.45, 0.9), 0.08, m, 0, 0, -d / 2 + 0.04));
      const top = frame + Math.max(h - frame, 0.12), n = w > 1.2 ? 2 : 1;
      for (let i = 0; i < n; i++) g.add(box(w / n - 0.14, 0.12, 0.38, mat("#ffffff"), (i - (n - 1) / 2) * (w / n), top, -d / 2 + 0.32));
      g.add(box(w - 0.04, 0.05, d * 0.55, mat(lighter(TONES.blue, 0.45)), 0, top, d * 0.2));
      break;
    }
    case "rug": { const o = box(w, 0.012, d, m); o.castShadow = false; g.add(o); break; }
    case "plant": {
      const r = Math.min(w, d) / 2;
      g.add(cyl(r * 0.7, r * 0.55, Math.min(0.4, h * 0.35), mat("#d9d2c5")));
      g.add(ball(r, m, 0, h * 0.62, 0, (h * 0.7) / (2 * r)));
      break;
    }
    case "tree": {
      const r = Math.min(w, d) / 2;
      g.add(cyl(r * 0.12, r * 0.16, h * 0.45, mat("#7a5a3c")));
      g.add(ball(r, m, 0, h * 0.62, 0, (h * 0.75) / (2 * r)));
      break;
    }
    case "lamp": {
      const r = Math.min(w, d) / 2;
      g.add(cyl(r * 0.6, r * 0.7, 0.03, dark)); g.add(cyl(0.015, 0.015, h * 0.8, dark));
      g.add(cyl(r * 0.55, r, h * 0.25, mat("#fff6df", { emissive: "#fff1c9", emissiveIntensity: 0.4 }), 0, h * 0.75));
      break;
    }
    case "counter": case "cabinet": case "appliance": {
      g.add(box(w, h - 0.04, d, m)); g.add(box(w + 0.01, 0.04, d + 0.01, def.shape === "counter" ? mat("#5f6366") : dark, 0, h - 0.04));
      const doors = Math.max(1, Math.round(w / 0.6));
      for (let i = 1; i < doors; i++) g.add(box(0.008, h * 0.8, 0.005, dark, -w / 2 + (i * w) / doors, h * 0.08, d / 2 + 0.002));
      break;
    }
    case "stove": g.add(box(w, h - 0.03, d, m)); g.add(box(w, 0.03, d, mat("#1f2124", { roughness: 0.3 }), 0, h - 0.03)); break;
    case "shelf": {
      g.add(box(w, h, d, m));
      for (let y = 0.35; y < h - 0.1; y += 0.38) g.add(box(w - 0.04, 0.012, 0.004, dark, 0, y, d / 2 + 0.002));
      break;
    }
    case "screen": g.add(box(w, Math.max(h, 0.5) , Math.min(d, 0.06), mat("#16181a", { roughness: 0.25 }), 0, def.z ? 0 : 0.5)); break;
    case "mirror": g.add(box(w, h, Math.min(d, 0.03), mat("#dbe8ef", { roughness: 0.05, metalness: 0.6 }))); break;
    case "toilet": {
      g.add(box(w * 0.8, 0.4, d * 0.6, m, 0, 0, d * 0.15)); g.add(box(w, h - 0.4 + 0.4, 0.18, m, 0, 0, -d / 2 + 0.09));
      g.add(box(w * 0.78, 0.03, d * 0.58, light, 0, 0.4, d * 0.15)); break;
    }
    case "sink": g.add(box(w, h - 0.12, d, mat(TONES.wood))); g.add(box(w, 0.12, d, m, 0, h - 0.12)); g.add(box(w * 0.7, 0.01, d * 0.6, mat("#dfe6ea"), 0, h + 0.001)); break;
    case "bath": g.add(box(w, h, d, m)); g.add(box(w - 0.12, 0.01, d - 0.12, mat("#d6e7ef", { roughness: 0.2 }), 0, h)); break;
    case "shower": {
      g.add(box(w, 0.06, d, mat("#f4f4f2")));
      g.add(box(w, h, 0.01, mat("#cfe6f0", { transparent: true, opacity: 0.3, roughness: 0.05 }), 0, 0.06, d / 2));
      g.add(cyl(0.012, 0.012, h, mat(TONES.metal, { metalness: 0.7, roughness: 0.3 }), -w / 2 + 0.1, 0, -d / 2 + 0.06));
      break;
    }
    case "stairs": {
      const n = Math.max(4, Math.round(h / 0.18)), sd = d / n;
      for (let i = 0; i < n; i++) g.add(box(w, (h * (i + 1)) / n, sd, m, 0, 0, d / 2 - sd * (i + 0.5)));
      break;
    }
    case "column": { const r = Math.min(w, d) / 2; g.add(cyl(r, r, h, m)); break; }
    case "terrace": g.add(box(w, h, d, FLOOR_MATS?.deck || m)); break;
    case "ground": { const o = box(w, h, d, groundMat(def.tone, w, d) || m); o.castShadow = false; g.add(o); break; }
    case "stones": {
      const n = Math.max(1, Math.round(d / 0.7)), gap = d / n, sm = mat("#9a9a94", { roughness: 0.9 });
      for (let i = 0; i < n; i++) { const s = cyl(w * 0.42, w * 0.44, Math.max(h, 0.03), sm, (i % 2 ? 1 : -1) * w * 0.08, 0, -d / 2 + gap * (i + 0.5)); s.scale.z = Math.min(1, (gap * 0.76) / (w * 0.84)); g.add(s); }
      break;
    }
    case "car": {
      // body + cabin + glass + wheels; front faces +z
      const k = def.kind, tyre = mat("#1b1c1e", { roughness: 0.9 }), rim = mat("#c8ccd0", { metalness: 0.7, roughness: 0.3 });
      const glass = mat("#2c3a48", { roughness: 0.1, metalness: 0.4 }), lamp = mat("#fff6d6", { emissive: "#fff1c9", emissiveIntensity: 0.5 });
      const r = Math.min(0.34, h * 0.24), clear = r * 0.55, bodyH = k === "sportsCar" ? h * 0.42 : h * 0.45;
      const cab = k === "mpv" || k === "vanCar" ? [0.18, 0.85] : k === "pickup" ? [0.3, 0.58] : k === "sportsCar" ? [0.36, 0.72] : k === "hatchback" ? [0.12, 0.66] : [0.25, 0.72];
      const paint = mat(c, { roughness: 0.35, metalness: 0.3 });
      g.add(box(w, bodyH, d, paint, 0, clear, 0));
      const z0 = -d / 2 + d * cab[0], z1 = -d / 2 + d * cab[1], cabH = h - clear - bodyH;
      g.add(box(w * 0.9, cabH, z1 - z0, glass, 0, clear + bodyH, (z0 + z1) / 2));
      g.add(box(w * 0.92, 0.05, (z1 - z0) * 0.86, paint, 0, h - 0.02, (z0 + z1) / 2));
      if (k === "pickup") g.add(box(w - 0.1, 0.02, d * 0.3 - 0.15, mat("#2a2c2e"), 0, clear + bodyH + 0.001, -d / 2 + d * 0.15));
      for (const sx of [-1, 1]) {
        g.add(box(0.28, 0.08, 0.02, lamp, sx * (w / 2 - 0.25), clear + bodyH * 0.6, d / 2 + 0.005));
        g.add(box(0.28, 0.07, 0.02, mat("#c0322b", { emissive: "#7a1410", emissiveIntensity: 0.4 }), sx * (w / 2 - 0.25), clear + bodyH * 0.65, -d / 2 - 0.005));
        for (const zz of [-d / 2 + d * 0.18, d / 2 - d * 0.18]) {
          const t = cyl(r, r, 0.22, tyre, 0, 0, 0); t.rotation.z = Math.PI / 2; t.position.set(sx * (w / 2 - 0.1), r, zz); g.add(t);
          const hub = cyl(r * 0.55, r * 0.55, 0.23, rim, 0, 0, 0); hub.rotation.z = Math.PI / 2; hub.position.set(sx * (w / 2 - 0.1), r, zz); g.add(hub);
        }
      }
      break;
    }
    case "moto": {
      const tyre = mat("#1b1c1e", { roughness: 0.9 }), r = Math.min(0.32, d * 0.17);
      for (const zz of [-d / 2 + r, d / 2 - r]) { const t = cyl(r, r, 0.1, tyre, 0, 0, 0); t.rotation.z = Math.PI / 2; t.position.set(0, r, zz); g.add(t); }
      g.add(box(Math.min(w * 0.4, 0.3), h * 0.3, d * 0.55, m, 0, r * 0.9, 0));
      g.add(box(Math.min(w * 0.35, 0.26), 0.1, d * 0.3, mat("#2a2c2e"), 0, r * 0.9 + h * 0.3, -d * 0.06));
      g.add(cyl(0.02, 0.02, h - r, mat("#8a8f94", { metalness: 0.7 }), 0, r, d / 2 - r * 1.4));
      const bar = cyl(0.018, 0.018, w * 0.9, mat("#2a2c2e"), 0, 0, 0); bar.rotation.z = Math.PI / 2; bar.position.set(0, h, d / 2 - r * 1.4); g.add(bar);
      break;
    }
    case "pool": {
      // deck slab, light coping, sunken-looking deep water, steel ladder
      const deck = Math.min(0.45, Math.min(w, d) * 0.1), edge = Math.min(0.22, Math.min(w, d) * 0.05), top = Math.max(h, 0.12);
      const deckM = mat("#1b7fa0", { roughness: 0.8 }), edgeM = mat("#84cfdc", { roughness: 0.6 }), steel = mat("#b9bec2", { metalness: 0.8, roughness: 0.25 });
      const iw = w - deck * 2, id = d - deck * 2;
      for (const s of [-1, 1]) { g.add(box(w, top, deck, deckM, 0, 0, s * (d / 2 - deck / 2))); g.add(box(deck, top, id, deckM, s * (w / 2 - deck / 2), 0, 0)); }
      for (const s of [-1, 1]) { g.add(box(iw, top + 0.02, edge, edgeM, 0, 0, s * (id / 2 - edge / 2))); g.add(box(edge, top + 0.02, id - edge * 2, edgeM, s * (iw / 2 - edge / 2), 0, 0)); }
      const water = box(iw - edge * 2, top - 0.06, id - edge * 2, mat("#0a3a9a", { roughness: 0.08, metalness: 0.1 })); water.castShadow = false; g.add(water);
      const lx = -iw / 2 + iw * 0.78 + Math.min(0.7, iw * 0.15) / 2, lz = id / 2 - edge;
      for (const s of [-1, 1]) {
        const x = lx + s * Math.min(0.3, iw * 0.07);
        g.add(cyl(0.02, 0.02, 0.75, steel, x, top, lz - 0.05));
        const bend = cyl(0.02, 0.02, 0.35, steel, x, top + 0.75, lz - 0.05); bend.rotation.x = Math.PI / 2; bend.position.set(x, top + 0.75, lz + 0.12); g.add(bend);
      }
      break;
    }
    case "person": { const r = Math.min(w, d) / 2; g.add(cyl(r * 0.6, r * 0.7, h * 0.82, m)); g.add(ball(r * 0.45, mat("#e8c4a8"), 0, h * 0.9)); break; }
    default: g.add(box(w, h, d, m));
  }
  return g;
}

/** The 3D model of one catalogue item (detailed floorplan-3d model when there is one). Used for the Furnish pictures too. */
export function itemModel(def, f) {
  floorMats();
  return detailedModel(def, f) || furnitureModel(def);
}

/* ---------- walls with door / window holes ---------- */
function wallPieces(plan) {
  const walls = plan.walls;
  // Each opening belongs to the wall it sits on.
  const onWall = new Map(walls.map((w) => [w.id, []]));
  for (const o of plan.openings) {
    let best = null;
    for (const w of walls) {
      const c = closestOnSegment(o, { x: w.x1, y: w.y1 }, { x: w.x2, y: w.y2 });
      if (c.dist < 3 && (!best || c.dist < best.dist)) best = { w, ...c };
    }
    if (best) onWall.get(best.w.id).push({ o, t: best.t });
  }
  const ends = new Map();
  const k = (x, y) => `${Math.round(x)},${Math.round(y)}`;
  for (const w of walls) for (const [x, y, ox, oy] of [[w.x1, w.y1, w.x2, w.y2], [w.x2, w.y2, w.x1, w.y1]]) {
    const key = k(x, y); if (!ends.has(key)) ends.set(key, []);
    const L = Math.hypot(ox - x, oy - y) || 1; ends.get(key).push({ dx: (ox - x) / L, dy: (oy - y) / L });
  }
  // Extend a wall end into the corner unless another wall continues straight on from it.
  const extend = (x, y, dx, dy) => (ends.get(k(x, y)) || []).some((e) => e.dx * dx + e.dy * dy < -0.999) ? 0 : T / 2 - 0.002;

  const pieces = [];
  for (const w of walls) {
    const L = Math.hypot(w.x2 - w.x1, w.y2 - w.y1) * M; if (L < 0.01) continue;
    const ux = (w.x2 - w.x1) * M / L, uz = (w.y2 - w.y1) * M / L;
    const e0 = extend(w.x1, w.y1, ux, uz), e1 = extend(w.x2, w.y2, -ux, -uz);
    const holes = onWall.get(w.id).map(({ o, t }) => ({ a: Math.max(0, t * L - (o.w * M) / 2), b: Math.min(L, t * L + (o.w * M) / 2), type: o.type })).sort((p, q) => p.a - q.a);
    let s = -e0;
    for (const hl of holes) {
      if (hl.a > s) pieces.push({ w, s, e: hl.a, y0: 0, y1: 1 });
      if (hl.type === "door") pieces.push({ w, s: hl.a, e: hl.b, y0: DOOR_H, y1: 1, over: true });
      else { pieces.push({ w, s: hl.a, e: hl.b, y0: 0, y1: SILL, under: true }); pieces.push({ w, s: hl.a, e: hl.b, y0: HEAD, y1: 1, over: true }); }
      s = Math.max(s, hl.b);
    }
    if (L + e1 > s) pieces.push({ w, s, e: L + e1, y0: 0, y1: 1 });
    for (const p of pieces) if (p.w === w) { p.ux = ux; p.uz = uz; p.x0 = w.x1 * M; p.z0 = w.y1 * M; }
  }
  return pieces;
}

/* ---------- roof on top of the house ---------- */
const ROOF_MAT = { tile: null };
function tri(pos, a, b, c) { pos.push(...a, ...b, ...c); }
function quad(pos, a, b, c, d) { tri(pos, a, b, c); tri(pos, a, c, d); }
/** Gable, hip or flat roof over a rectangle (metres): x0..x1 / z0..z1, eaves at height y. */
function roofMesh(style, r, y) {
  const g = new THREE.Group(), o = 0.45;
  const X0 = r.x0 - o, X1 = r.x1 + o, Z0 = r.z0 - o, Z1 = r.z1 + o, W = X1 - X0, D = Z1 - Z0;
  const tileMat = ROOF_MAT.tile || (ROOF_MAT.tile = new THREE.MeshStandardMaterial({ color: "#a4513a", roughness: 0.85, side: THREE.DoubleSide }));
  const gableMat = mat("#efe9df", { roughness: 0.9, side: THREE.DoubleSide });
  if (style === "flat") {
    g.add(box(W, 0.22, D, mat("#8d9196", { roughness: 0.9 }), (X0 + X1) / 2, y, (Z0 + Z1) / 2));
    for (const [w, d, x, z] of [[W, 0.15, (X0 + X1) / 2, Z0 + 0.075], [W, 0.15, (X0 + X1) / 2, Z1 - 0.075], [0.15, D, X0 + 0.075, (Z0 + Z1) / 2], [0.15, D, X1 - 0.075, (Z0 + Z1) / 2]])
      g.add(box(w, 0.45, d, mat("#e9e6df"), x, y + 0.22, z));
    return g;
  }
  const along = W >= D, span = along ? D : W, h = Math.tan((27 * Math.PI) / 180) * (span / 2), top = y + h;
  const slopes = [], ends = [];
  if (along) {
    const zm = (Z0 + Z1) / 2, inset = style === "hip" ? span / 2 : 0, ra = X0 + inset, rb = X1 - inset;
    quad(slopes, [X0, y, Z0], [X1, y, Z0], [rb, top, zm], [ra, top, zm]);
    quad(slopes, [X1, y, Z1], [X0, y, Z1], [ra, top, zm], [rb, top, zm]);
    (style === "hip" ? slopes : ends).push(...[X0, y, Z1, X0, y, Z0, ra, top, zm], ...[X1, y, Z0, X1, y, Z1, rb, top, zm]);
  } else {
    const xm = (X0 + X1) / 2, inset = style === "hip" ? span / 2 : 0, ra = Z0 + inset, rb = Z1 - inset;
    quad(slopes, [X0, y, Z1], [X0, y, Z0], [xm, top, ra], [xm, top, rb]);
    quad(slopes, [X1, y, Z0], [X1, y, Z1], [xm, top, rb], [xm, top, ra]);
    (style === "hip" ? slopes : ends).push(...[X0, y, Z0, X1, y, Z0, xm, top, ra], ...[X1, y, Z1, X0, y, Z1, xm, top, rb]);
  }
  const mk = (arr, m) => { const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3)); geo.computeVertexNormals(); const me = new THREE.Mesh(geo, m); me.castShadow = me.receiveShadow = true; return me; };
  g.add(mk(slopes, tileMat));
  if (ends.length) g.add(mk(ends, gableMat));
  // fascia board along the eaves
  const fascia = mat("#f4f1ea");
  g.add(box(W, 0.12, 0.05, fascia, (X0 + X1) / 2, y - 0.12, Z0)); g.add(box(W, 0.12, 0.05, fascia, (X0 + X1) / 2, y - 0.12, Z1));
  g.add(box(0.05, 0.12, D, fascia, X0, y - 0.12, (Z0 + Z1) / 2)); g.add(box(0.05, 0.12, D, fascia, X1, y - 0.12, (Z0 + Z1) / 2));
  return g;
}

/* ---------- the view ---------- */
export function create3D(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);
  renderer.domElement.className = "three-canvas";

  const scene = new THREE.Scene();
  const sky = document.createElement("canvas"); sky.width = 2; sky.height = 256;
  const sg = sky.getContext("2d"), grad = sg.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#5f9fe0"); grad.addColorStop(0.55, "#bcd8f2"); grad.addColorStop(1, "#f4f7fa");
  sg.fillStyle = grad; sg.fillRect(0, 0, 2, 256);
  scene.background = new THREE.CanvasTexture(sky); scene.background.colorSpace = THREE.SRGBColorSpace;

  const camera = new THREE.PerspectiveCamera(45, 1, 0.05, 500);
  const orbit = new OrbitControls(camera, renderer.domElement);
  orbit.enableDamping = true; orbit.dampingFactor = 0.08; orbit.maxPolarAngle = Math.PI * 0.49; orbit.minDistance = 1.5; orbit.maxDistance = 120;
  orbit.screenSpacePanning = false;

  scene.add(new THREE.HemisphereLight(0xffffff, 0xcfc8b8, 1.5));
  const sun = new THREE.DirectionalLight(0xfff4e2, 2.4);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: "#eef1ec", roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.012; ground.receiveShadow = true; scene.add(ground);
  let grid = null;

  const wallMat = mat("#f3f1ec", { roughness: 0.92 }), capMat = mat("#3b3e3c", { roughness: 0.9 });
  const glassMat = new THREE.MeshStandardMaterial({ color: "#bfe0ee", transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.1, depthWrite: false });
  const frameMat = mat("#ffffff", { roughness: 0.5 }), doorMat = mat("#c9a27a", { roughness: 0.6 });
  const slabMat = mat("#d9d6cf", { roughness: 0.95 }), parapetMat = mat("#ece8e0", { roughness: 0.9 });

  let world = new THREE.Group(); scene.add(world);
  let built = null, full = true, mode = "orbit", solid = [], center = new THREE.Vector3(), radius = 6, active = false, raf = 0, walkLevel = null, walkY = 0;
  const walk = { yaw: 0, pitch: 0, keys: new Set(), drag: null };

  function dispose(o) { o.traverse((c) => { if (c.geometry) c.geometry.dispose(); }); }

  /** One level (a floor or the rooftop) at height y0 (metres). */
  function buildLevel(plan, y0, kind, H) {
    const fm = floorMats(), lv = new THREE.Group(); lv.position.y = y0; world.add(lv);
    const roof = kind === "rooftop";
    for (const r of plan.rooms) {
      const pts = signedArea(r.points) < 0 ? [...r.points].reverse() : r.points;
      const shape = new THREE.Shape(pts.map((p) => new THREE.Vector2(p.x * M, -p.y * M)));
      const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), fm[r.floor] || (roof ? fm.deck : fm.wood));
      mesh.rotation.x = -Math.PI / 2; mesh.position.y = 0.004; mesh.receiveShadow = true; lv.add(mesh);
      if (y0 > 0.01) { // concrete slab under an upper level
        const slab = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.2, bevelEnabled: false }), slabMat);
        slab.rotation.x = -Math.PI / 2; slab.position.y = -0.2; slab.castShadow = slab.receiveShadow = true; lv.add(slab);
      }
    }
    const wallH = roof ? RAIL_H * M : H;
    const pieces = roof ? wallPieces({ ...plan, openings: [] }) : wallPieces(plan);
    for (const p of pieces) {
      const y1 = p.y1 === 1 ? wallH : Math.min(p.y1, wallH), yb = p.y0;
      if (y1 <= yb + 0.001) continue;
      const len = p.e - p.s, mid = (p.s + p.e) / 2;
      const m = roof ? parapetMat : wallMat;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, y1 - yb, roof ? T * 0.8 : T), [m, m, capMat, m, m, m]);
      mesh.position.set(p.x0 + p.ux * mid, yb + (y1 - yb) / 2, p.z0 + p.uz * mid);
      mesh.rotation.y = -Math.atan2(p.uz, p.ux); mesh.castShadow = mesh.receiveShadow = true; lv.add(mesh);
      if (yb === 0 && walkLevel === plan) solid.push({ ax: p.x0 + p.ux * p.s, az: p.z0 + p.uz * p.s, bx: p.x0 + p.ux * p.e, bz: p.z0 + p.uz * p.e });
    }
    if (!roof) for (const o of plan.openings) {
      const g = new THREE.Group(), w = o.w * M;
      g.position.set(o.x * M, 0, o.y * M); g.rotation.y = -(o.rot * Math.PI) / 180;
      if (o.type === "door") {
        if (H > DOOR_H - 0.01) { g.add(box(0.05, DOOR_H, T + 0.02, frameMat, -w / 2 + 0.025)); g.add(box(0.05, DOOR_H, T + 0.02, frameMat, w / 2 - 0.025)); }
        g.add(box(0.04, Math.min(DOOR_H, H) - 0.01, w - 0.06, doorMat, -w / 2 + 0.05, 0, -w / 2 + 0.03));
        g.add(box(0.03, 0.03, 0.12, mat(TONES.metal, { metalness: 0.8, roughness: 0.3 }), -w / 2 + 0.09, 1.0, -w + 0.12));
      } else if (H > SILL) {
        const top = Math.min(HEAD, H);
        g.add(box(w, 0.04, T + 0.06, frameMat, 0, SILL - 0.02));
        if (top > SILL + 0.05) {
          const pane = box(w - 0.06, top - SILL - 0.04, 0.02, glassMat, 0, SILL + 0.02); pane.castShadow = false; g.add(pane);
          for (const s of [-1, 1]) g.add(box(0.04, top - SILL, T, frameMat, s * (w / 2 - 0.02), SILL));
          if (top >= HEAD) g.add(box(w, 0.04, T, frameMat, 0, HEAD - 0.04));
          g.add(box(0.03, top - SILL - 0.04, 0.03, frameMat, 0, SILL + 0.02));
        }
      }
      lv.add(g);
    }
    for (const f of plan.furniture) {
      const def = itemDef(f); if (!def) continue;
      const rich = detailedModel(def, f), g = rich || furnitureModel(def);
      // things "under the house" sit just below the room floors, so floors cover them
      const under = isUnder(f, def), y = under ? -Math.max(def.h * M, 0.01) - 0.001 : rich ? 0 : (def.z || 0) * M;
      g.position.set(f.x * M, y, f.y * M); g.rotation.y = -((f.rot || 0) * Math.PI) / 180;
      lv.add(g);
    }
  }

  /** Levels to draw for a scene: { levels, view: "all" | index, roof, showRoof, lot }. */
  function drawn(spec) {
    const all = spec.levels.map((l, i) => ({ ...l, y: i * LEVEL_H * M }));
    const list = spec.view === "all" ? all : [{ ...all[spec.view] || all[0], y: 0 }];
    return list.filter((l) => l && !isEmptyPlan(l.plan));
  }

  function build(spec) {
    scene.remove(world); dispose(world); world = new THREE.Group(); scene.add(world);
    const list = drawn(spec), fullH = WALL_HEIGHT * M;
    solid = []; walkLevel = list[0]?.plan || null; walkY = list[0]?.y || 0;
    list.forEach((l, i) => buildLevel(l.plan, l.y, l.kind, i === list.length - 1 && !full ? CUT_H : fullH));
    // automatic roof over the highest enclosed floor (not over a rooftop terrace)
    const top = list[list.length - 1];
    if (spec.view === "all" && top && top.kind !== "rooftop" && spec.roof && spec.roof !== "none" && spec.showRoof && full) {
      const b = planBounds({ walls: top.plan.walls, openings: [], furniture: [] });
      if (b) world.add(roofMesh(spec.roof, { x0: b.minX * M, x1: b.maxX * M, z0: b.minY * M, z1: b.maxY * M }, top.y + fullH));
    }
    // the land (Tanah Lot Banglo)
    if (spec.lot) {
      const L = spec.lot, lawn = new THREE.Mesh(new THREE.PlaneGeometry(L.w * M, L.h * M), mat("#cfe3c4", { roughness: 1 }));
      lawn.rotation.x = -Math.PI / 2; lawn.position.set((L.x + L.w / 2) * M, -0.006, (L.y + L.h / 2) * M); lawn.receiveShadow = true; world.add(lawn);
      const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(L.w * M, 0.001, L.h * M)), new THREE.LineBasicMaterial({ color: "#3f8f5a" }));
      edge.position.set((L.x + L.w / 2) * M, 0, (L.y + L.h / 2) * M); world.add(edge);
    }
    // grid + lights sized to everything drawn
    const b = levelsBounds(list) || (spec.lot ? { minX: spec.lot.x, minY: spec.lot.y, maxX: spec.lot.x + spec.lot.w, maxY: spec.lot.y + spec.lot.h } : null);
    if (b) {
      const tall = list.length ? list[list.length - 1].y + fullH : fullH;
      center.set(((b.minX + b.maxX) / 2) * M, Math.min(tall / 2, 3), ((b.minY + b.maxY) / 2) * M);
      radius = Math.max((b.maxX - b.minX) * M, (b.maxY - b.minY) * M, tall * 1.2, 3) / 2;
    }
    if (grid) { scene.remove(grid); grid.geometry.dispose(); }
    const size = Math.ceil(radius * 2 + 20);
    grid = new THREE.GridHelper(size, size, 0xd9ded8, 0xe3e7e1); grid.position.set(Math.round(center.x), -0.008, Math.round(center.z)); scene.add(grid);
    sun.position.set(center.x - radius * 1.2, radius * 2.4 + 8, center.z + radius * 1.6); sun.target.position.set(center.x, 0, center.z);
    const sc = sun.shadow.camera, ext = radius + 4; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 0.5; sc.far = radius * 6 + 40; sc.updateProjectionMatrix();
  }

  function fit() {
    if (mode === "walk") return startWalk();
    camera.fov = 45; camera.updateProjectionMatrix();
    const dist = radius * 2.7 + 3;
    camera.position.set(center.x + dist * 0.45, center.y + dist * 0.75, center.z + dist * 0.75);
    orbit.target.copy(center); orbit.update();
  }

  function startWalk() {
    const plan = walkLevel; let spot = center.clone();
    const room = plan && [...plan.rooms].sort((a, b) => Math.abs(signedArea(b.points)) - Math.abs(signedArea(a.points)))[0];
    if (room) { const p = interiorPoint(room.points); spot = new THREE.Vector3(p.x * M, 0, p.y * M); }
    camera.fov = 70; camera.updateProjectionMatrix();
    camera.position.set(spot.x, walkY + EYE, spot.z); walk.yaw = Math.PI; walk.pitch = -0.05; applyLook();
  }
  function applyLook() { camera.rotation.set(walk.pitch, walk.yaw, 0, "YXZ"); }
  function blocked(x, z) {
    const r = 0.22;
    for (const s of solid) {
      const dx = s.bx - s.ax, dz = s.bz - s.az, l2 = dx * dx + dz * dz || 1;
      const t = Math.max(0, Math.min(1, ((x - s.ax) * dx + (z - s.az) * dz) / l2));
      if (Math.hypot(x - (s.ax + t * dx), z - (s.az + t * dz)) < r + T / 2) return true;
    }
    return false;
  }

  const el = renderer.domElement;
  el.addEventListener("pointerdown", (e) => { if (mode === "walk") { el.setPointerCapture(e.pointerId); walk.drag = { x: e.clientX, y: e.clientY, yaw: walk.yaw, pitch: walk.pitch }; } });
  el.addEventListener("pointermove", (e) => {
    if (mode !== "walk" || !walk.drag) return;
    walk.yaw = walk.drag.yaw + (e.clientX - walk.drag.x) * 0.005;
    walk.pitch = Math.max(-1.2, Math.min(1.2, walk.drag.pitch + (e.clientY - walk.drag.y) * 0.004));
    applyLook();
  });
  el.addEventListener("pointerup", () => (walk.drag = null));
  addEventListener("keydown", (e) => { if (active && mode === "walk" && !e.target.closest?.("input,textarea")) { walk.keys.add(e.key.toLowerCase()); if (e.key.startsWith("Arrow")) e.preventDefault(); } });
  addEventListener("keyup", (e) => walk.keys.delete(e.key.toLowerCase()));

  let last = 0;
  function loop(t) {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
    if (mode === "walk") {
      const K = walk.keys, f = (K.has("w") || K.has("arrowup") ? 1 : 0) - (K.has("s") || K.has("arrowdown") ? 1 : 0);
      const sd = (K.has("d") ? 1 : 0) - (K.has("a") ? 1 : 0), turn = (K.has("arrowleft") ? 1 : 0) - (K.has("arrowright") ? 1 : 0);
      if (turn) { walk.yaw += turn * dt * 1.8; applyLook(); }
      if (f || sd || walk.stick) {
        const sp = 2.2 * dt, fx = -Math.sin(walk.yaw), fz = -Math.cos(walk.yaw);
        const mf = f + (walk.stick?.f || 0), ms = sd + (walk.stick?.s || 0);
        const nx = camera.position.x + (fx * mf - fz * ms) * sp, nz = camera.position.z + (fz * mf + fx * ms) * sp;
        if (!blocked(nx, camera.position.z)) camera.position.x = nx;
        if (!blocked(camera.position.x, nz)) camera.position.z = nz;
      }
    } else orbit.update();
    renderer.render(scene, camera);
  }
  function resize() {
    const w = host.clientWidth || 800, h = host.clientHeight || 600;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(host);

  return {
    /** Show a scene ({ levels, view, roof, showRoof, lot }); rebuilds only when it changed. Returns false when there is nothing to show. */
    show(spec) {
      if (!drawn(spec).length) { this.hide(); return false; }
      const first = !built, shape = drawn(spec).map((l) => l.plan.walls), same = built && built._shape && shape.length === built._shape.length && shape.every((w, i) => w === built._shape[i]);
      if (spec !== built || full !== this._full) { build(spec); this._full = full; }
      spec._shape = shape;
      if (first || !same || spec.view !== built?.view) { built = spec; fit(); }
      built = spec;
      resize();
      if (!active) { active = true; last = performance.now(); raf = requestAnimationFrame(loop); }
      return true;
    },
    /** A picture of the whole house from outside (for the designer). */
    exterior(spec, w = 1200, h = 800) {
      if (!drawn(spec).length) return "";
      const keepFull = full; full = true;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
      build(spec);
      const keepMode = mode; mode = "orbit";
      camera.fov = 40; camera.updateProjectionMatrix();
      const dist = radius * 2.6 + 4;
      camera.position.set(center.x + dist * 0.62, center.y + dist * 0.55, center.z + dist * 0.72); camera.lookAt(center);
      renderer.render(scene, camera);
      const url = renderer.domElement.toDataURL("image/jpeg", 0.8);
      full = keepFull; mode = keepMode;
      if (built) { build(built); this._full = full; fit(); } 
      resize();
      return url;
    },
    hide() { active = false; cancelAnimationFrame(raf); walk.keys.clear(); },
    setFull(v) { full = v; if (built) { build(built); this._full = full; } },
    get full() { return full; },
    setMode(m) { mode = m; orbit.enabled = m === "orbit"; el.style.cursor = m === "walk" ? "grab" : ""; fit(); },
    get mode() { return mode; },
    fit,
    setStick(v) { walk.stick = v; },
    snapshot() { renderer.render(scene, camera); return renderer.domElement.toDataURL("image/png"); },
  };
}

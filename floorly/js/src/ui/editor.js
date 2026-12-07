// Floorly editor: plain-JS controller. State lives in one object (S); every render
// function rebuilds its part of the page from S, and clicks are handled by delegation.
import { buildRoom, defaultBrief, freeSpot, MAX_SIDE, MIN_SIDE } from "../lib/describe.js";
import { FURNITURE_BY_KIND, itemDef } from "../lib/furniture.js";
import { ROOM_TABS, addMyItem, removeMyItem } from "../lib/catalog.js";
import {
  GRID, ROOM_NAMES, WALL_THICKNESS, addRects, clonePlan, emptyPlan, isEmptyPlan, migratePlan, moveVertex, planBounds, removeRoom,
  samePt, snap, snapOpening, snapPoint, straighten, totalArea, uid, withWalls,
} from "../lib/planner.js";
import { TEMPLATES } from "../lib/templates.js";
import { icon } from "./icons.js";
import { create3D } from "./three3d.js";
import { describePanel, explorePanel, propertiesPanel, templateList } from "./panels.js";
import { FORMS, createPanel, furniturePanel, outdoorPanel, searchGrid, searchPanel, setGlyph, structurePanel, viewGrid } from "./furnish.js";
import { canGoUnder, furnitureGlyph, isStretchy, isUnder } from "./glyph.js";
setGlyph((def) => furnitureGlyph(def, false));
import { renderWorld } from "./plan2d.js";
import { svgToImage } from "../lib/export.js";
import {
  FT, LOT_PRESETS, MAX_FLOORS, ROOF_STYLES, SQFT_PER_M2, anyContent, boxInLot, floorCount, fmtNum, hasStairs, itemBox,
  levelFromBelow, lotName, lotRect, lotSize, lotSqft, newLevel, planExtent, renameLevels, stairsSpot, translatePlan,
} from "../lib/levels.js";

const $ = (s) => document.querySelector(s);
const KEY = "floorly:project:v2";
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

const S = {
  hist: { past: [], present: emptyPlan(), future: [] },
  name: "My first project", panel: "structure", nav: [], fTab: "rooms", fq: "", gq: "", wide: false, placing: null, ghost: null, bg: null,
  draft: { label: "My item", w: 80, d: 60, h: 75, shape: "table", tone: "wood" }, mode: "2d", tool: "select", sel: null,
  chain: [], hover: null, view: { x: -300, y: -200, s: 0.6 }, size: { w: 800, h: 600 },
  drag: null, snapshot: null, angle: 35, full: false, tplQ: "", tplCat: "All", brief: defaultBrief("living"),
  // Levels (Floor 1, Floor 2 …), the bungalow lot and the roof
  levels: [newLevel("floor", "Floor 1")], li: 0, hists: {}, lot: null, lotDecided: false, freeDesign: false,
  roof: "hip", showRoof: true, view3d: "all", confirmDel: null,
};
const plan = () => S.hist.present;
const svg = $("#plan");

/* ---------- toast ---------- */
function toast(title, description, warn) {
  const el = document.createElement("div");
  el.className = "toast" + (warn ? " warn" : "");
  el.innerHTML = `<b>${title}</b>${description ? `<span>${description}</span>` : ""}`;
  $("#toasts").appendChild(el);
  setTimeout(() => el.remove(), 4200);
}

/* ---------- bungalow lot (Tanah Lot Banglo) ---------- */
const lotBox = () => (S.lot ? lotRect(S.lot) : null);
let warnedAt = 0;
function warnLot() {
  if (Date.now() - warnedAt < 2500) return;
  warnedAt = Date.now();
  toast("Stay inside your lot", `Your land is ${lotSize(S.lot)}. Choose a bigger lot to build further out.`, true);
}
/** Keep a point inside the lot. */
function inLot(q) {
  const L = lotBox(); if (!L) return q;
  const x = clamp(q.x, L.x, L.x + L.w), y = clamp(q.y, L.y, L.y + L.h);
  if (x !== q.x || y !== q.y) warnLot();
  return x === q.x && y === q.y ? q : { ...q, x, y, onWall: false };
}
/** Keep a furniture item (centre x, y) inside the lot. */
function itemInLot(g, def) {
  const L = lotBox(); if (!L || !def) return g;
  const b = itemBox({ ...g }, def), hw = (b.maxX - b.minX) / 2, hd = (b.maxY - b.minY) / 2;
  const x = clamp(g.x, L.x + Math.min(hw, L.w / 2), L.x + L.w - Math.min(hw, L.w / 2)), y = clamp(g.y, L.y + Math.min(hd, L.h / 2), L.y + L.h - Math.min(hd, L.h / 2));
  if (x !== g.x || y !== g.y) warnLot();
  return { ...g, x, y };
}
const fitsLot = (p) => !S.lot || boxInLot(planExtent(p, itemDef), lotBox());
/** A free w × h spot inside the lot that doesn't overlap the rooms already there. */
function lotSpot(p, w, h) {
  const L = lotBox(); if (!L) return freeSpot(p);
  const rects = p.rooms.map((r) => { const xs = r.points.map((q) => q.x), ys = r.points.map((q) => q.y); return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) }; });
  const m = 60;
  for (let y = L.y + m; y + h <= L.y + L.h - m + 0.1; y += 50)
    for (let x = L.x + m; x + w <= L.x + L.w - m + 0.1; x += 50)
      if (!rects.some((r) => x < r.x1 + 20 && x + w > r.x0 - 20 && y < r.y1 + 20 && y + h > r.y0 - 20)) return { x: snap(x), y: snap(y) };
  return null;
}

/* ---------- history ---------- */
const trim = (a) => a.slice(-80);
/** Copy the plan being edited back into its level. */
function syncLevel() { const l = S.levels[S.li]; if (l && l.plan !== plan()) S.levels = S.levels.map((x, i) => (i === S.li ? { ...x, plan: plan() } : x)); }
function save() {
  syncLevel();
  try {
    localStorage.setItem(KEY, JSON.stringify({
      version: 3, name: S.name, plan: S.levels[0].plan, levels: S.levels, li: S.li,
      lot: S.lot, lotDecided: S.lotDecided, freeDesign: S.freeDesign, roof: S.roof, updatedAt: Date.now(),
    }));
  } catch { /* storage full */ }
}
function changed() { save(); renderAll(); }
function commit(next) {
  if (S.lot && !fitsLot(next) && fitsLot(plan())) { warnLot(); return renderAll(); } // never let a change leave the lot
  S.hist = { past: [...trim(S.hist.past), plan()], present: next, future: [] }; changed();
}
function begin() { S.snapshot = plan(); }
function update(next) { S.hist.present = next; renderMain(); renderStatus(); }
function end() {
  const snapPlan = S.snapshot; S.snapshot = null;
  if (snapPlan && snapPlan !== plan()) S.hist = { past: [...trim(S.hist.past), snapPlan], present: plan(), future: [] };
  changed();
}
function undo() { const h = S.hist, prev = h.past[h.past.length - 1]; if (prev) S.hist = { past: h.past.slice(0, -1), present: prev, future: [h.present, ...h.future] }; S.sel = null; changed(); }
function redo() { const h = S.hist, next = h.future[0]; if (next) S.hist = { past: [...h.past, h.present], present: next, future: h.future.slice(1) }; S.sel = null; changed(); }

/* ---------- selection ---------- */
function selection() {
  const p = plan(), id = S.sel;
  let item;
  if ((item = p.rooms.find((r) => r.id === id))) return { kind: "room", item };
  if ((item = p.walls.find((w) => w.id === id))) return { kind: "wall", item };
  if ((item = p.openings.find((o) => o.id === id))) return { kind: "opening", item };
  if ((item = p.furniture.find((f) => f.id === id))) return { kind: "furniture", item };
  return null;
}
function select(id) { S.sel = id; renderProps(); renderMain(); renderPanel(); }
function deleteSelected() {
  if (!S.sel) return;
  const p = plan(), id = S.sel;
  if (p.rooms.some((r) => r.id === id)) commit(removeRoom(p, id));
  else if (p.walls.some((w) => w.id === id)) commit(withWalls(p, p.walls.filter((w) => w.id !== id)));
  else commit({ ...p, openings: p.openings.filter((o) => o.id !== id), furniture: p.furniture.filter((f) => f.id !== id) });
  S.sel = null; renderAll();
}
const patchList = (key, id, patch) => commit({ ...plan(), [key]: plan()[key].map((x) => (x.id === id ? { ...x, ...patch } : x)) });
function duplicate() {
  const s = selection(), p = plan();
  if (s?.kind === "furniture") { const c = { ...s.item, id: uid("item"), x: s.item.x + 30, y: s.item.y + 30 }; commit({ ...p, furniture: [...p.furniture, c] }); S.sel = c.id; }
  else if (s?.kind === "opening") { const c = { ...s.item, id: uid(s.item.type), x: s.item.x + s.item.w + 30 }; commit({ ...p, openings: [...p.openings, c] }); S.sel = c.id; }
  renderAll();
}

/** Layer order: later in the list is drawn in front. */
function moveLayer(step) {
  const s = selection(); if (s?.kind !== "furniture") return;
  const p = plan(), list = [...p.furniture], i = list.findIndex((f) => f.id === s.item.id);
  const j = step === Infinity ? list.length - 1 : step === -Infinity ? 0 : clamp(i + step, 0, list.length - 1);
  if (i === j) return toast(step > 0 ? "Already at the front" : "Already at the back");
  const [it] = list.splice(i, 1); list.splice(j, 0, it);
  commit({ ...p, furniture: list }); renderAll();
}
function toggleUnder() {
  const s = selection(); if (s?.kind !== "furniture") return;
  const def = itemDef(s.item); if (!canGoUnder(def)) return;
  const under = !isUnder(s.item, def);
  patchList("furniture", s.item.id, { layer: under ? "under" : "over" });
  toast(under ? "Under the house" : "On top of the house", under ? "Rooms and walls now sit on top of it." : "It now covers anything below it.");
}
function nudge(dx, dy) {
  const s = selection();
  if (s?.kind === "furniture") {
    const def = itemDef(s.item), g = itemInLot({ x: s.item.x + dx, y: s.item.y + dy, rot: s.item.rot }, def);
    return patchList("furniture", s.item.id, { x: g.x, y: g.y });
  }
  // nothing to move: pan the view instead
  S.view = { ...S.view, x: S.view.x + dx * 4 / Math.max(S.view.s, 0.2), y: S.view.y + dy * 4 / Math.max(S.view.s, 0.2) }; renderMain();
}
const SHORTCUTS = [
  ["General", [["T", "Switch 2D / 3D"], ["1 – 4", "Go to Floor 1 – 4"], ["Ctrl + Z", "Undo"], ["Ctrl + Y", "Redo"], ["Esc", "Cancel / unselect"], ["?", "Show this list"]]],
  ["View (2D)", [["Arrow keys", "Move around the plan"], ["+  /  −", "Zoom in / out"], ["0", "Fit the plan to the screen"]]],
  ["Tools", [["V", "Select"], ["W", "Draw walls"], ["D", "Add a door"], ["N", "Add a window"]]],
  ["Selected item", [["Arrow keys", "Nudge 5 cm (Shift = 50 cm)"], ["R", "Rotate 90°"], ["Ctrl + D", "Duplicate"], ["Delete", "Delete"], ["]  /  [", "Bring forward / Send backward"], ["Shift + ]  /  [", "Bring to front / Send to back"], ["U", "Put under / on top of the house"]]],
];
function showShortcuts() {
  let m = $("#keysModal");
  if (!m) {
    m = document.createElement("div"); m.id = "keysModal"; m.className = "keys-modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); m.setAttribute("aria-label", "Keyboard shortcuts");
    m.innerHTML = `<div class="keys-card"><div class="keys-head"><h2>Keyboard shortcuts</h2><button class="icon-btn small" data-keys-close aria-label="Close">${icon("x", 16)}</button></div><div class="keys-grid">${SHORTCUTS.map(([g, rows]) => `<section><h3>${g}</h3>${rows.map(([k, d]) => `<div class="keys-row"><span>${k.split("  /  ").map((x) => `<kbd>${x}</kbd>`).join(" / ")}</span><small>${d}</small></div>`).join("")}</section>`).join("")}</div></div>`;
    m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-keys-close]")) m.hidden = true; });
    document.body.appendChild(m);
  }
  m.hidden = false; m.querySelector("[data-keys-close]").focus();
}

/* ---------- tools & actions ---------- */
function setTool(t) { S.placing = null; S.tool = t; S.chain = []; S.hover = null; renderPanel(); renderMain(); }
const narrow = () => innerWidth < 640;
function chooseTool(t) { S.placing = null; S.ghost = null; S.tool = t; S.mode = "2d"; S.chain = []; S.hover = null; if (t !== "select") { S.sel = null; if (narrow()) S.panel = null; } renderAll(); }
function pickTemplate(t) {
  let next = clonePlan(t.plan);
  if (S.lot) {
    const b = planExtent(next, itemDef), L = lotBox();
    if (b.maxX - b.minX > L.w || b.maxY - b.minY > L.h) return toast(`${t.name} is bigger than your lot`, `It needs about ${fmtNum((b.maxX - b.minX) / FT)}' × ${fmtNum((b.maxY - b.minY) / FT)}'. Choose a bigger lot or draw your own plan.`, true);
    next = translatePlan(next, snap(L.x + (L.w - (b.maxX - b.minX)) / 2 - b.minX), snap(L.y + (L.h - (b.maxY - b.minY)) / 2 - b.minY));
  }
  commit(next); S.sel = null; S.tool = "select"; fit();
  toast(`${t.name} loaded`, "Press Ctrl+Z to go back to your previous plan.");
}
function addShape(sh) {
  const p = plan(), sw = Math.max(...sh.rooms.map((r) => r.dx + r.w)), shh = Math.max(...sh.rooms.map((r) => r.dy + r.h));
  const spot = S.lot ? lotSpot(p, sw, shh) : freeSpot(p);
  if (!spot) return toast("No space left in your lot", "Make room first, or choose a bigger lot.", true);
  const { x: ox, y: oy } = spot;
  const used = new Set(p.rooms.map((r) => r.name)), names = ROOM_NAMES.filter((n) => !used.has(n));
  const next = addRects(p, sh.rooms.map((r, i) => ({ name: names[i] ?? `Room ${p.rooms.length + i + 1}`, x: ox + r.dx, y: oy + r.dy, w: r.w, h: r.h, floor: "wood" })));
  commit(next);
  S.sel = next.rooms.find((r) => !p.rooms.some((o) => o.id === r.id))?.id ?? null;
  S.tool = "select"; S.mode = "2d"; fit(); renderAll();
}
function addRoomType(type) {
  const b = defaultBrief(type), p = plan(), spot = S.lot ? lotSpot(p, b.width, b.length) : freeSpot(p);
  if (!spot) return toast("No space left in your lot", "Make room first, or choose a bigger lot.", true);
  const { x, y } = spot;
  const next = addRects(p, [{ name: b.name, x, y, w: b.width, h: b.length, floor: b.floor }]);
  commit(next); S.sel = next.rooms.find((r) => !p.rooms.some((o) => o.id === r.id))?.id ?? null;
  S.tool = "select"; S.mode = "2d"; fit(); renderAll();
}
function newProject() {
  if (!anyContent(S.levels) && isEmptyPlan(plan())) return;
  S.levels = [newLevel("floor", "Floor 1")]; S.li = 0; S.hists = {}; S.view3d = "all";
  S.hist = { past: [], present: emptyPlan(), future: [] };
  S.sel = null; S.name = "Untitled project"; $("#projectName").value = S.name; save(); renderAll();
  toast("Started a new plan", S.lot ? `Still on your ${lotSize(S.lot)} lot.` : "Free design: no lot size selected.");
}
function describeRoom() {
  const b = S.brief, res = buildRoom(plan(), b, S.lot ? (w, h) => lotSpot(plan(), w, h) : null);
  if (!res) return toast("No space left in your lot", "Make the room smaller, or choose a bigger lot.", true);
  commit(res.plan); S.sel = null; S.tool = "select"; S.mode = "2d"; fit(); renderAll();
  if (res.skipped.length) toast(`${b.name || "Room"} added`, `Didn't fit: ${res.skipped.join(", ")}. Try a bigger room.`, true);
  else toast(`${b.name || "Room"} added with its furniture`);
}

/* ---------- placing furniture ---------- */
const WALLISH = new Set(["sofa", "bed", "shelf", "counter", "stove", "toilet", "sink", "bath", "cabinet", "appliance", "screen", "mirror"]);
/** If an item is near a straight wall, return the spot flush against it, with its back to the wall. */
function snapToWall(x, y, def, reach) {
  if (!WALLISH.has(def.shape)) return null;
  const T = WALL_THICKNESS / 2, half = def.d / 2;
  let best = null;
  for (const w of plan().walls) {
    const horiz = Math.abs(w.y1 - w.y2) < 0.5, vert = Math.abs(w.x1 - w.x2) < 0.5;
    if (!horiz && !vert) continue;
    let c;
    if (horiz) {
      if (x < Math.min(w.x1, w.x2) - 10 || x > Math.max(w.x1, w.x2) + 10) continue;
      const dy = y - w.y1;
      c = { x: snap(x, 5), y: w.y1 + (dy >= 0 ? 1 : -1) * (T + half), rot: dy >= 0 ? 0 : 180, gap: Math.abs(Math.abs(dy) - T - half) };
    } else {
      if (y < Math.min(w.y1, w.y2) - 10 || y > Math.max(w.y1, w.y2) + 10) continue;
      const dx = x - w.x1;
      c = { x: w.x1 + (dx >= 0 ? 1 : -1) * (T + half), y: snap(y, 5), rot: dx >= 0 ? 270 : 90, gap: Math.abs(Math.abs(dx) - T - half) };
    }
    if (c.gap <= reach && (!best || c.gap < best.gap)) best = c;
  }
  return best && { x: best.x, y: best.y, rot: best.rot };
}
const placeAt = (p, def, alt) => itemInLot((!alt && snapToWall(p.x, p.y, def, 28)) || { x: snap(p.x, 5), y: snap(p.y, 5), rot: 0 }, def);
function startPlacing(kind) {
  S.placing = kind; S.ghost = null; S.tool = "select"; S.mode = "2d"; S.sel = null; S.chain = []; if (narrow()) S.panel = null;
  renderAll();
}

/* ---------- 2D view: pan / zoom / pointer ---------- */
function toWorld(e) { const r = svg.getBoundingClientRect(); return { x: (e.clientX - r.left) / S.view.s + S.view.x, y: (e.clientY - r.top) / S.view.s + S.view.y }; }
function fit() {
  // Centre the plan in the part of the screen the side panel doesn't cover.
  const pn = $("#panel"), sr = svg.getBoundingClientRect();
  const L = !pn.hidden && S.mode === "2d" ? Math.max(0, pn.getBoundingClientRect().right - sr.left) : 0;
  const W = (svg.clientWidth || 800) - L, H = svg.clientHeight || 600, lb = lotBox(), pb = planBounds(plan());
  const b = lb ? { minX: Math.min(lb.x, pb ? pb.minX : lb.x), minY: Math.min(lb.y, pb ? pb.minY : lb.y), maxX: Math.max(lb.x + lb.w, pb ? pb.maxX : 0), maxY: Math.max(lb.y + lb.h, pb ? pb.maxY : 0) } : pb;
  if (!b) S.view = { x: -W / 2 / 0.6 + 300 - L / 0.6, y: -H / 2 / 0.6 + 250, s: 0.6 };
  else {
    const bw = b.maxX - b.minX + 300, bh = b.maxY - b.minY + 300, s = clamp(Math.min(W / bw, H / bh), 0.15, 2.5);
    S.view = { s, x: b.minX - (W / s - (b.maxX - b.minX)) / 2 - L / s, y: b.minY - (H / s - (b.maxY - b.minY)) / 2 };
  }
  renderMain();
}
function zoomAt(f, cx = S.size.w / 2, cy = S.size.h / 2) {
  const v = S.view, s = clamp(v.s * f, 0.12, 4), wx = cx / v.s + v.x, wy = cy / v.s + v.y;
  S.view = { s, x: wx - cx / s, y: wy - cy / s }; renderMain();
}
const px = (n) => n / S.view.s;
function penTarget(p, free) { return inLot(penTarget0(p, free)); }
function penTarget0(p, free) {
  const first = S.chain[0];
  if (first && S.chain.length > 1 && Math.hypot(p.x - first.x, p.y - first.y) <= px(14)) return { ...first, onWall: true };
  const hit = snapPoint(p, plan().walls, px(12));
  if (hit.onWall) return hit;
  const last = S.chain[S.chain.length - 1];
  if (last && !free) return { ...straighten(last, p), onWall: false };
  return hit;
}
function startPan(e) { S.drag = { mode: "pan", sx: e.clientX, sy: e.clientY, vx: S.view.x, vy: S.view.y }; svg.classList.add("panning"); }

svg.addEventListener("pointerdown", (e) => {
  svg.setPointerCapture(e.pointerId);
  if (e.button === 1) return startPan(e);
  if (e.button !== 0) return;
  const p = toWorld(e), cur = plan(), t = e.target.closest("[data-k]");
  if (S.placing) {
    const g = placeAt(p, itemDef({ kind: S.placing }), e.altKey), f = { id: uid("item"), kind: S.placing, ...g };
    commit({ ...cur, furniture: [...cur.furniture, f] });
    S.sel = f.id; if (!e.shiftKey) { S.placing = null; S.ghost = null; }
    return renderAll();
  }
  if (t && S.tool === "select") {
    const k = t.dataset.k, id = t.dataset.id;
    if (k === "room") { select(id); return startPan(e); }
    begin();
    if (k === "item") { const f = cur.furniture.find((x) => x.id === id); S.drag = { mode: "item", id, dx: p.x - f.x, dy: p.y - f.y }; select(id); }
    else if (k === "wall") {
      const w = cur.walls.find((x) => x.id === id);
      S.drag = { mode: "wall", a: { x: w.x1, y: w.y1 }, b: { x: w.x2, y: w.y2 }, wx: p.x, wy: p.y, base: cur, horizontal: Math.abs(w.y1 - w.y2) < 0.5, vertical: Math.abs(w.x1 - w.x2) < 0.5 };
      select(id);
    } else if (k === "opening") { S.drag = { mode: "opening", id }; select(id); }
    else if (k === "vertex") S.drag = { mode: "vertex", from: { x: +t.dataset.x, y: +t.dataset.y }, base: cur };
    else if (k === "grip") { const f = cur.furniture.find((x) => x.id === id); if (f) S.drag = { mode: "grip", id, side: t.dataset.side, f, def: itemDef(f) }; }
    return;
  }
  if (S.tool === "select") { select(null); return startPan(e); }
  if (S.tool === "wall") {
    const q = penTarget(p, e.shiftKey), last = S.chain[S.chain.length - 1];
    if (!last) { S.chain = [{ x: q.x, y: q.y }]; return renderMain(); }
    if (samePt(q, last)) { S.chain = []; return renderMain(); } // clicking the last point again finishes the outline
    const wall = { id: uid("wall"), x1: last.x, y1: last.y, x2: q.x, y2: q.y };
    S.chain = q.onWall ? [] : [...S.chain, { x: q.x, y: q.y }]; // landing on a wall or corner closes the outline
    commit(withWalls(cur, [...cur.walls, wall]));
    return;
  }
  if (S.tool === "door" || S.tool === "window") {
    const sn = snapOpening(cur.walls, p.x, p.y, px(30) + 20);
    if (!sn) return;
    const o = { id: uid(S.tool), type: S.tool, ...sn, w: S.openW?.[S.tool] ?? (S.tool === "door" ? 90 : 140) };
    commit({ ...cur, openings: [...cur.openings, o] });
    S.sel = o.id; S.tool = "select"; renderAll();
  }
});

svg.addEventListener("pointermove", (e) => {
  const d = S.drag, p = toWorld(e);
  if (!d) {
    if (S.placing) { S.ghost = placeAt(p, itemDef({ kind: S.placing }), e.altKey); renderMain(); }
    else if (S.tool === "wall") { S.hover = penTarget(p, e.shiftKey); renderMain(); }
    return;
  }
  if (d.mode === "pan") { S.view = { ...S.view, x: d.vx - (e.clientX - d.sx) / S.view.s, y: d.vy - (e.clientY - d.sy) / S.view.s }; return renderMain(); }
  const cur = plan();
  if (d.mode === "vertex") update(withWalls(d.base, moveVertex(d.base.walls, d.from, inLot({ x: snap(p.x), y: snap(p.y) }))));
  else if (d.mode === "wall") {
    let dx = d.vertical || !d.horizontal ? snap(p.x - d.wx) : 0, dy = d.horizontal || !d.vertical ? snap(p.y - d.wy) : 0;
    const L = lotBox();
    if (L) {
      const cdx = clamp(dx, L.x - Math.min(d.a.x, d.b.x), L.x + L.w - Math.max(d.a.x, d.b.x)), cdy = clamp(dy, L.y - Math.min(d.a.y, d.b.y), L.y + L.h - Math.max(d.a.y, d.b.y));
      if (cdx !== dx || cdy !== dy) warnLot();
      dx = cdx; dy = cdy;
    }
    update(withWalls(d.base, moveVertex(moveVertex(d.base.walls, d.a, { x: d.a.x + dx, y: d.a.y + dy }), d.b, { x: d.b.x + dx, y: d.b.y + dy })));
  } else if (d.mode === "opening") {
    const sn = snapOpening(cur.walls, p.x, p.y, 80);
    if (sn) update({ ...cur, openings: cur.openings.map((o) => (o.id === d.id ? { ...o, ...sn } : o)) });
  } else if (d.mode === "grip") {
    // stretch from one side; the opposite side stays where it is
    const f = d.f, def = d.def, a = ((f.rot || 0) * Math.PI) / 180, c = Math.cos(a), sn = Math.sin(a);
    const dx = p.x - f.x, dy = p.y - f.y, lx = dx * c + dy * sn, ly = -dx * sn + dy * c;
    const along = d.side === "e" || d.side === "w", sign = d.side === "e" || d.side === "s" ? 1 : -1;
    const old = along ? def.w : def.d, reach = (along ? lx : ly) * sign + old / 2;
    const size = clamp(snap(reach, 5), along ? 20 : 10, 3000), shift = ((size - old) / 2) * sign;
    const nx = f.x + (along ? shift * c : -shift * sn), ny = f.y + (along ? shift * sn : shift * c);
    const next = { ...f, x: nx, y: ny, [along ? "w" : "d"]: size };
    const L = lotBox();
    if (L && !boxInLot(itemBox(next, itemDef(next)), L)) { warnLot(); return; }
    update({ ...cur, furniture: cur.furniture.map((x) => (x.id === d.id ? next : x)) });
  } else if (d.mode === "item") {
    const x = snap(p.x - d.dx, 5), y = snap(p.y - d.dy, 5);
    const it = cur.furniture.find((f) => f.id === d.id), g = itemInLot({ rot: it?.rot || 0, ...((!e.altKey && it && snapToWall(x, y, itemDef(it), 18)) || { x, y }) }, it && itemDef(it));
    update({ ...cur, furniture: cur.furniture.map((f) => (f.id === d.id ? { ...f, ...g } : f)) });
  }
});
function pointerUp() { const d = S.drag; S.drag = null; svg.classList.remove("panning"); if (d && d.mode !== "pan") end(); }
svg.addEventListener("pointerup", pointerUp);
svg.addEventListener("pointercancel", pointerUp);
svg.addEventListener("contextmenu", (e) => { if (S.tool === "wall") { e.preventDefault(); S.chain = []; renderMain(); } });
svg.addEventListener("pointerleave", () => { if (S.hover || S.ghost) { S.hover = null; S.ghost = null; renderMain(); } });
svg.addEventListener("wheel", (e) => { e.preventDefault(); const r = svg.getBoundingClientRect(); zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
new ResizeObserver(() => { S.size = { w: svg.clientWidth, h: svg.clientHeight }; renderMain(); }).observe(svg);

/* ---------- 3D view (Three.js) ---------- */
const iso = $("#view3d");
let three = null;
const get3D = () => (three ||= create3D($("#threeHost")));
const COARSE = matchMedia("(pointer:coarse)").matches;
function setCam(m) {
  if (m === "walk" && !get3D().full) { three.setFull(true); renderMain(); }
  get3D().setMode(m);
  document.querySelectorAll("[data-cam]").forEach((b) => b.classList.toggle("on", b.dataset.cam === m));
  $("#threeHint").textContent = m === "walk" ? (COARSE ? "Drag to look around · use the stick to walk" : "W A S D or arrow keys to walk · drag to look around") : COARSE ? "Drag to rotate · pinch to zoom" : "Drag to rotate · Right-drag to move · Scroll to zoom";
  $("#stick").hidden = !(m === "walk" && COARSE);
}
(() => {
  const st = $("#stick"), knob = st.querySelector("span"); let on = null;
  st.addEventListener("pointerdown", (e) => { st.setPointerCapture(e.pointerId); on = st.getBoundingClientRect(); move(e); });
  const move = (e) => {
    if (!on) return;
    const r = on.width / 2, dx = clamp(e.clientX - on.left - r, -r, r), dy = clamp(e.clientY - on.top - r, -r, r);
    knob.style.transform = `translate(${dx}px, ${dy}px)`; get3D().setStick({ f: -dy / r, s: dx / r });
  };
  st.addEventListener("pointermove", move);
  const stop = () => { on = null; knob.style.transform = ""; three?.setStick(null); };
  st.addEventListener("pointerup", stop); st.addEventListener("pointercancel", stop);
})();

/* ---------- renderers ---------- */
// Pencil cursor while drawing walls (tip at the bottom-left), like Planner 5D.
const PEN = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28"><path d="M3 25l2-7L19 4a2.8 2.8 0 0 1 4 0l1 1a2.8 2.8 0 0 1 0 4L10 23z" fill="#fff" stroke="#1d2420" stroke-width="2" stroke-linejoin="round"/><path d="M16 7l5 5" stroke="#1d2420" stroke-width="2"/><path d="M3 25l2-7 5 5z" fill="#1d2420"/></svg>')}") 2 26, crosshair`;
function renderHeader() {
  $("#undo").disabled = !S.hist.past.length; $("#redo").disabled = !S.hist.future.length;
  document.querySelectorAll("[data-mode]").forEach((b) => { const on = b.dataset.mode === S.mode; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
}
// Simple left rail, like Planner 5D: Build, Furnish, Outdoor, Templates.
const TB = [["structure", "home", "Build"], ["furniture", "sofa", "Furnish"], ["outdoor", "tree", "Outdoor"], ["templates", "template", "Templates"]];
function buildToolbar() {
  $("#toolbar").innerHTML = TB.map((t) => `<button data-p="${t[0]}" title="${t[2]}" aria-label="${t[2]}">${icon(t[1], 22)}<span>${t[2]}</span></button>`).join("");
  $("#toolbar").onclick = (e) => { const b = e.target.closest("[data-p]"); if (b) openPanel(b.dataset.p); };
}
function openPanel(name) {
  const panel = name === "mine" ? "furniture" : name; S.panelBefore3d = undefined;
  if (S.panel === panel && !S.nav.length && (name !== "mine" || S.fTab === "mine")) S.panel = null;
  else { S.panel = panel; S.nav = []; S.fq = ""; S.gq = ""; if (name === "mine") S.fTab = "mine"; else if (name === "furniture" && S.fTab === "mine") S.fTab = "rooms"; }
  renderRail(); renderPanel();
}
function renderRail() {
  const cur = S.panel === "furniture" && S.fTab === "mine" ? "mine" : S.panel;
  document.querySelectorAll("#toolbar [data-p]").forEach((b) => b.classList.toggle("on", b.dataset.p === cur));
}
function renderPanel() {
  const el = $("#panel");
  el.hidden = !S.panel; el.classList.toggle("wide", S.wide);
  if (!S.panel) return;
  const views = { templates: () => explorePanel(S), structure: () => structurePanel(S, plan()), furniture: () => furniturePanel(S), outdoor: () => outdoorPanel(S), search: () => searchPanel(S), describe: () => describePanel(S.brief), create: () => createPanel(S) };
  el.innerHTML = (views[S.panel] || views.structure)();
  if (S.panel === "search") $("#gsearch")?.focus();
}
function renderProps() { $("#props").innerHTML = S.mode === "2d" ? propertiesPanel(selection()) : ""; renderKeys(); }
/** Shortcut card on the screen: shows the keys that work right now (changes when something is selected). */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
let keysHidden = (() => { try { return localStorage.getItem("floorly:keysHidden") === "1"; } catch { return false; } })();
function renderKeys() {
  const bar = $("#keyBar"); if (!bar) return;
  if (keysHidden) { bar.innerHTML = '<button class="kb-show" data-kb="show" title="Show keyboard shortcuts">⌨ Shortcuts</button>'; bar.classList.add("min"); return; }
  bar.classList.remove("min");
  const s = selection();
  // with something selected, its panel shows the keys instead (so nothing overlaps)
  bar.hidden = !!s && S.mode === "2d"; if (bar.hidden) return;
  const K = (k) => k.split(" ").map((x) => `<kbd>${x}</kbd>`).join("");
  let rows;
  if (s?.kind === "furniture") {
    const def = itemDef(s.item);
    rows = [["← ↑ → ↓", "Nudge (Shift = more)"], ["R", "Rotate"], ["]", "Bring forward"], ["[", "Send backward"]];
    if (canGoUnder(def)) rows.push(["U", isUnder(s.item, def) ? "Put on top of house" : "Put under house"]);
    rows.push(["Ctrl+D", "Duplicate"], ["Del", "Delete"], ["Esc", "Unselect"]);
  } else if (s) rows = [["Del", "Delete"], ["Esc", "Unselect"], ["Ctrl+Z", "Undo"]];
  else if (S.tool === "wall") rows = [["Click", "Add a corner"], ["Shift", "Free angle"], ["Esc", "Stop drawing"], ["V", "Select tool"]];
  else rows = [["← ↑ → ↓", "Move around"], ["+ −", "Zoom"], ["0", "Fit to screen"], ["W", "Draw walls"], ["T", "3D view"], ["1–4", "Change floor"], ["Ctrl+Z", "Undo"]];
  bar.innerHTML = `<div class="kb-head"><b>${s?.kind === "furniture" ? esc(itemDef(s.item)?.label || "Item") : s ? "Selected" : S.tool === "wall" ? "Drawing walls" : "Shortcuts"}</b><button data-kb="hide" aria-label="Hide shortcuts" title="Hide">×</button></div>` +
    rows.map(([k, d]) => `<div class="kb-row"><span>${K(k)}</span><small>${d}</small></div>`).join("") +
    '<button class="kb-all" data-kb="all">All shortcuts <kbd>?</kbd></button>';
}
document.addEventListener("click", (e) => {
  const b = e.target.closest?.("[data-kb]"); if (!b) return;
  const a = b.dataset.kb;
  if (a === "all") return showShortcuts();
  keysHidden = a === "hide"; try { localStorage.setItem("floorly:keysHidden", keysHidden ? "1" : "0"); } catch {}
  renderKeys();
});
function renderStatus() { $("#status").textContent = `${S.levels[S.li]?.name || "Floor 1"} · ${plan().rooms.length} rooms · ${totalArea(plan())} m²`; }
function renderMain() {
  const is2d = S.mode === "2d", p = plan();
  $("#view2d").hidden = !is2d; iso.hidden = is2d;
  const hint = S.placing ? `Click the plan to place ${FURNITURE_BY_KIND[S.placing]?.label ?? "item"} · Shift keeps placing · Esc cancels` : S.tool === "wall" ? (COARSE ? "Tap to place corners · tap the last one again to finish" : "Click to place wall corners · Press Esc to finish draw") : S.tool === "door" ? "Click on a wall to place a door" : S.tool === "window" ? "Click on a wall to place a window" : "";
  $("#hint").hidden = !(is2d && hint); $("#hint").textContent = hint;
  $("#empty").hidden = !(is2d && isEmptyPlan(p) && !hint);
  if (is2d) {
    svg.style.cursor = S.drag?.mode === "pan" ? "grabbing" : S.tool === "wall" ? PEN : S.placing ? "crosshair" : S.tool === "door" || S.tool === "window" ? "copy" : "default";
    S.lotBox = lotLabels(); S.below = S.li > 0 ? S.levels[S.li - 1].plan : null;
    $("#world").innerHTML = renderWorld(S, p);
    $("#zoomPct").textContent = Math.round(S.view.s * 100) + "%";
    three?.hide();
  } else {
    const ok = get3D().show(sceneSpec());
    $("#isoEmpty").hidden = ok; $("#threeCtl").hidden = !ok; $("#camSeg").hidden = !ok; $("#threeHint").hidden = !ok;
    $("#fullToggle").textContent = three.full ? "Cut walls" : "Full walls";
  }
}
function renderAll() { renderHeader(); renderRail(); renderPanel(); renderProps(); renderMain(); renderStatus(); renderLevels(); renderLot(); }

/* ---------- levels: Floor 1, Floor 2 … ---------- */
function lotLabels() {
  const L = lotBox(); if (!L) return null;
  return { ...L, wLabel: `${fmtNum(S.lot.wFt)} ft`, hLabel: `${fmtNum(S.lot.lFt)} ft`, title: `${lotName(S.lot)} · ${lotSize(S.lot)}` };
}
let specCache = null;
/** What the 3D view shows: all levels stacked, or one level. */
function sceneSpec() {
  syncLevel();
  const k = [S.levels, S.view3d, S.roof, S.showRoof, S.lot];
  if (specCache && specCache._k.every((v, i) => v === k[i])) return specCache;
  const view = S.view3d === "all" ? "all" : Math.min(S.view3d, S.levels.length - 1);
  specCache = { levels: S.levels, view, roof: S.roof, showRoof: S.showRoof, lot: lotBox(), _k: k };
  return specCache;
}
function switchLevel(i) {
  if (i === S.li || !S.levels[i]) return;
  syncLevel(); if (S.levels[S.li]) S.hists[S.levels[S.li].id] = S.hist;
  S.li = i; const l = S.levels[i];
  S.hist = S.hists[l.id] || { past: [], present: l.plan, future: [] };
  S.sel = null; S.chain = []; S.placing = null; S.confirmDel = null;
  if (S.mode === "3d" && S.view3d !== "all") S.view3d = i;
  save(); renderAll(); if (S.mode === "2d") fit();
}
function addLevel() {
  syncLevel();
  const kind = "floor";
  if (floorCount(S.levels) >= MAX_FLOORS) return toast(`Up to ${MAX_FLOORS} floors`, `A bungalow in Floorly can have up to ${MAX_FLOORS} floors.`, true);
  const at = S.levels.length, belowIdx = at - 1, below = S.levels[belowIdx].plan;
  if (isEmptyPlan(below)) return toast(`Draw ${S.levels[belowIdx].name} first`, "The new level starts from the outline of the level below it.", true);
  // stairs on the level below, so the new level can be reached
  let stairsAdded = false;
  if (!hasStairs(below)) {
    const spot = stairsSpot(below);
    if (spot) {
      const nb = { ...below, furniture: [...below.furniture, { id: uid("item"), kind: "stairsStraight", ...spot }] };
      S.levels = S.levels.map((l, i) => (i === belowIdx ? { ...l, plan: nb } : l));
      if (belowIdx === S.li) S.hist = { ...S.hist, present: nb };
      else delete S.hists[S.levels[belowIdx].id];
      stairsAdded = true;
    }
  }
  const lvl = newLevel(kind, "", levelFromBelow(S.levels[belowIdx].plan, kind));
  S.hists[S.levels[S.li].id] = S.hist;
  S.levels = renameLevels([...S.levels.slice(0, at), lvl, ...S.levels.slice(at)]);
  S.li = -1; switchLevel(at);
  const name = S.levels[at].name;
  toast(`${name} added`, "It starts with the outline of the floor below. The roof moves to the top floor. " + (stairsAdded ? `Stairs were added on ${S.levels[belowIdx].name}.` : ""));
}
function deleteLevel(i) {
  if (i === 0 || !S.levels[i]) return;
  syncLevel();
  const gone = S.levels[i].name;
  delete S.hists[S.levels[i].id];
  S.levels = renameLevels(S.levels.filter((_, k) => k !== i));
  const to = Math.min(i - 1, S.levels.length - 1);
  S.li = -1; S.confirmDel = null; S.view3d = "all"; switchLevel(to);
  toast(`${gone} deleted`);
}
function renderLevels() {
  const bar = $("#levelBar"); if (!bar) return;
  const is3d = S.mode === "3d";
  const tab = (l, i) => {
    const on = is3d ? S.view3d === i : S.li === i;
    const del = !is3d && i > 0 && S.li === i ? (S.confirmDel === l.id ? `<button class="lv-del sure" data-lv="del" data-i="${i}" title="Delete ${l.name}">Delete?</button>` : `<button class="lv-del" data-lv="ask" data-i="${i}" aria-label="Delete ${l.name}">×</button>`) : "";
    return `<span class="lv-tab${on ? " on" : ""}"><button data-lv="go" data-i="${i}">${l.name}</button>${del}</span>`;
  };
  let h = '<div class="lv-tabs" role="tablist" aria-label="Levels">';
  if (is3d) h += `<span class="lv-tab${S.view3d === "all" ? " on" : ""}"><button data-lv="all">Whole house</button></span>`;
  h += S.levels.map(tab).join("") + "</div>";
  if (!is3d) h += `<button class="lv-add" data-lv="add-floor" ${floorCount(S.levels) >= MAX_FLOORS ? "disabled" : ""}>+ Floor</button>`;
  {
    h += `<label class="lv-roof">Roof <select id="roofSel" aria-label="Roof style">${ROOF_STYLES.map((r) => `<option value="${r.key}"${S.roof === r.key ? " selected" : ""}>${r.label}${r.key === "hip" || r.key === "gable" ? " ★" : ""}</option>`).join("")}</select></label>`;
    if (is3d && S.roof !== "none" && S.view3d === "all") h += `<button class="lv-add" data-lv="roof-toggle" aria-pressed="${!S.showRoof}">${S.showRoof ? "Hide roof" : "Show roof"}</button>`;
  }
  bar.innerHTML = h;
}
function renderLot() {
  const el = $("#lotBadge"); if (!el) return;
  if (!S.lot) { el.className = "lot-badge free"; el.innerHTML = `<span><b>No Lot Size Selected</b> — Free Design Mode</span><button data-lot="open">Choose lot size</button>`; return; }
  syncLevel();
  const built = Math.round(totalArea(S.levels[0].plan) * SQFT_PER_M2), left = Math.max(0, lotSqft(S.lot) - built);
  el.className = "lot-badge";
  el.innerHTML = `<span><b>${lotName(S.lot)}</b> · ${lotSize(S.lot)}<small>Floor 1 built-up ${fmtNum(built)} sq ft · Land left ${fmtNum(left)} sq ft</small></span><button data-lot="open">Change</button>`;
}

/* ---------- lot picker ---------- */
let lotResolve = null;
function openLotPicker(required) {
  return new Promise((resolve) => {
    lotResolve = resolve;
    let m = $("#lotModal");
    if (!m) { m = document.createElement("div"); m.id = "lotModal"; m.className = "lot-modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); m.setAttribute("aria-labelledby", "lotTitle"); document.body.appendChild(m); m.addEventListener("click", lotClick); m.addEventListener("input", lotInput); }
    const cur = S.lot, sel = cur ? cur.key : (required ? "medium" : "");
    const card = (p) => `<button class="lot-card${sel === p.key ? " on" : ""}" data-lot-pick="${p.key}"><b>${fmtNum(p.wFt * p.lFt)} sq ft</b><span>${p.wFt}' × ${p.lFt}'</span><small>${p.label}</small></button>`;
    const c = cur && cur.key === "custom" ? cur : { wFt: "", lFt: "" };
    m.dataset.required = required ? "1" : "";
    m.innerHTML = `<div class="lot-box">
      <div class="lot-head"><div><h2 id="lotTitle">${required ? "Confirm your lot size" : "Your bungalow land (Tanah Lot Banglo)"}</h2>
        <p>${required ? "Designers need your land size to check the plan. Your design must fit inside it." : "Optional. Pick your lot so your Rumah Banglo stays inside your land. You can change it any time."}</p></div>
        <button class="lot-x" data-lot="close" aria-label="Close">×</button></div>
      <h3>Malaysian banglo lots</h3><div class="lot-grid">${LOT_PRESETS.map(card).join("")}</div>
      <h3>Custom owner lot <span>(from your geran tanah)</span></h3>
      <div class="lot-custom${sel === "custom" ? " on" : ""}">
        <label>Width (ft)<input id="lotW" type="number" min="20" max="400" step="1" inputmode="numeric" value="${c.wFt}" placeholder="e.g. 65"></label>
        <span class="lot-x2">×</span>
        <label>Length (ft)<input id="lotL" type="number" min="20" max="600" step="1" inputmode="numeric" value="${c.lFt}" placeholder="e.g. 110"></label>
        <label>or total area (sq ft)<input id="lotA" type="number" min="1000" max="200000" step="10" inputmode="numeric" placeholder="e.g. 7,150"></label>
      </div>
      <p class="lot-help">Only know the total area? Enter the width and the total area, and Floorly works out the length.</p>
      <p class="lot-err" id="lotErr" role="alert" hidden></p>
      <div class="lot-foot">${required ? '<button class="btn-pill" data-lot="close">Cancel</button>' : '<button class="btn-pill" data-lot="skip">Skip — design freely</button>'}<button class="btn-primary lot-use" data-lot="use">Use this lot</button></div>
    </div>`;
    m.dataset.sel = sel;
    m.hidden = false;
    (m.querySelector(".lot-card.on") || m.querySelector(".lot-card")).focus();
  });
}
function closeLot(result) { const m = $("#lotModal"); if (m) m.hidden = true; const r = lotResolve; lotResolve = null; if (r) r(result); }
function lotInput(e) {
  const m = $("#lotModal");
  if (["lotW", "lotL", "lotA"].includes(e.target.id)) {
    m.dataset.sel = "custom"; m.querySelectorAll(".lot-card").forEach((c) => c.classList.remove("on")); m.querySelector(".lot-custom").classList.add("on");
    const w = +$("#lotW").value, a = +$("#lotA").value;
    if (e.target.id === "lotA" && w > 0 && a > 0) $("#lotL").value = Math.round(a / w);
  }
}
function lotError(msg) { const el = $("#lotErr"); el.textContent = msg; el.hidden = !msg; }
function lotClick(e) {
  const m = $("#lotModal");
  if (e.target === m) return closeLot(null);
  const pick = e.target.closest("[data-lot-pick]");
  if (pick) { m.dataset.sel = pick.dataset.lotPick; m.querySelectorAll(".lot-card").forEach((c) => c.classList.toggle("on", c === pick)); m.querySelector(".lot-custom").classList.remove("on"); lotError(""); return; }
  const a = e.target.closest("[data-lot]")?.dataset.lot; if (!a) return;
  if (a === "close") return closeLot(null);
  if (a === "skip") { S.lot = null; S.lotDecided = true; S.freeDesign = true; save(); renderAll(); toast("Free Design Mode", "No lot boundary. You can choose your lot size any time."); return closeLot(null); }
  if (a === "use") {
    let lot;
    if (m.dataset.sel === "custom") {
      const w = Math.round(+$("#lotW").value), l = Math.round(+$("#lotL").value);
      if (!(w >= 20 && w <= 400) || !(l >= 20 && l <= 600)) return lotError("Enter a width of 20–400 ft and a length of 20–600 ft (or the width and total area).");
      lot = { key: "custom", label: "Custom owner lot", wFt: w, lFt: l };
    } else {
      const pr = LOT_PRESETS.find((p) => p.key === m.dataset.sel);
      if (!pr) return lotError("Choose one of the lot sizes, or enter your own.");
      lot = { key: pr.key, label: pr.label, wFt: pr.wFt, lFt: pr.lFt };
    }
    const r = applyLot(lot);
    if (r !== true) return lotError(r);
    return closeLot(lot);
  }
}
/** Use a lot. Moves the design inside it when it fits; returns true or a message. */
function applyLot(lot) {
  syncLevel();
  const L = lotRect(lot);
  let b = null;
  for (const l of S.levels) { const e = planExtent(l.plan, itemDef); if (e) b = b ? { minX: Math.min(b.minX, e.minX), minY: Math.min(b.minY, e.minY), maxX: Math.max(b.maxX, e.maxX), maxY: Math.max(b.maxY, e.maxY) } : e; }
  if (b) {
    const w = b.maxX - b.minX, h = b.maxY - b.minY;
    if (w > L.w || h > L.h) return `Your design is about ${fmtNum(w / FT)}' × ${fmtNum(h / FT)}', bigger than this ${lot.wFt}' × ${lot.lFt}' lot. Pick a bigger lot or make the design smaller.`;
    if (!boxInLot(b, L)) {
      const dx = snap(L.x + (L.w - w) / 2 - b.minX), dy = snap(L.y + (L.h - h) / 2 - b.minY);
      S.levels = S.levels.map((l) => ({ ...l, plan: translatePlan(l.plan, dx, dy) }));
      S.hists = {}; S.hist = { past: [], present: S.levels[S.li].plan, future: [] };
      toast("Design moved onto your lot", "Everything was moved together so it sits inside the boundary.");
    }
  }
  if (!S.lot && anyContent(S.levels)) S.freeDesign = true;
  S.lot = lot; S.lotDecided = true;
  save(); renderAll(); fit();
  return true;
}

/* ---------- pictures for the designer (used by the UrHome bridge) ---------- */
let shotSvg = null;
async function levelPicture(i, box) {
  if (!shotSvg) {
    shotSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    shotSvg.setAttribute("aria-hidden", "true");
    shotSvg.style.cssText = "position:fixed;left:-6000px;top:0;width:1000px;height:800px;pointer-events:none";
    shotSvg.innerHTML = svg.querySelector("defs").outerHTML + '<g class="shot"></g>';
    document.body.appendChild(shotSvg);
  }
  syncLevel();
  const W = 1000, sc = W / box.w;
  const fake = { ...S, view: { x: box.x, y: box.y, s: sc }, size: { w: W, h: box.h * sc }, tool: "select", sel: null, chain: [], hover: null, placing: null, ghost: null, bg: null, noGrid: true, flatFloors: true, noHandles: true, lotBox: lotLabels(), below: i > 0 ? S.levels[i - 1].plan : null };
  shotSvg.querySelector(".shot").innerHTML = renderWorld(fake, S.levels[i].plan);
  return svgToImage(shotSvg, { viewBox: { x: 0, y: 0, w: W, h: box.h * sc }, width: W, background: "#ffffff", type: "image/jpeg" });
}
window.FloorlyAPI = {
  /** Summary of the project for the UrHome "Send to designer" window. */
  info() {
    syncLevel();
    const floors = S.levels;
    const fits = !S.lot || S.levels.every((l) => boxInLot(planExtent(l.plan, itemDef), lotBox()));
    return {
      name: S.name, levels: S.levels.map((l) => ({ name: l.name, kind: l.kind, rooms: l.plan.rooms.length, m2: totalArea(l.plan), walls: l.plan.walls.length })),
      floors: floors.length, roof: S.roof,
      m2: Math.round(floors.reduce((s, l) => s + totalArea(l.plan), 0) * 10) / 10,
      lot: S.lot ? { ...S.lot, sqft: lotSqft(S.lot), size: lotSize(S.lot), name: lotName(S.lot) } : null,
      freeDesign: !!S.freeDesign, fits, empty: !anyContent(S.levels), id: KEY,
    };
  },
  /** Ask for (or confirm) the lot size. Resolves with the lot, or null when cancelled. */
  requireLot() { return openLotPicker(true); },
  /** JPEG pictures of every level plus the 3D outside view. */
  async pictures() {
    syncLevel();
    const L = lotBox();
    let b = null;
    for (const l of S.levels) { const e = planExtent(l.plan, itemDef); if (e) b = b ? { minX: Math.min(b.minX, e.minX), minY: Math.min(b.minY, e.minY), maxX: Math.max(b.maxX, e.maxX), maxY: Math.max(b.maxY, e.maxY) } : e; }
    if (L) b = b ? { minX: Math.min(b.minX, L.x), minY: Math.min(b.minY, L.y), maxX: Math.max(b.maxX, L.x + L.w), maxY: Math.max(b.maxY, L.y + L.h) } : { minX: L.x, minY: L.y, maxX: L.x + L.w, maxY: L.y + L.h };
    if (!b) return [];
    const pad = Math.max(b.maxX - b.minX, b.maxY - b.minY) * 0.08 + 80;
    const box = { x: b.minX - pad, y: b.minY - pad, w: b.maxX - b.minX + pad * 2, h: b.maxY - b.minY + pad * 2 };
    const out = [];
    for (let i = 0; i < S.levels.length; i++) {
      if (isEmptyPlan(S.levels[i].plan)) continue;
      try { out.push({ label: S.levels[i].name, image: await levelPicture(i, box) }); } catch (e) { console.warn("picture failed", e); }
    }
    try {
      const ext = get3D().exterior({ levels: S.levels, view: "all", roof: S.roof, showRoof: true, lot: L }, 1000, 680);
      if (ext) out.push({ label: "3D exterior", image: ext });
    } catch (e) { console.warn("3D picture failed", e); }
    if (S.mode === "3d") renderMain();
    return out;
  },
};

/* ---------- panel + properties events (delegation) ---------- */
$("#panel").addEventListener("click", (e) => {
  const b = e.target.closest("[data-action]"); if (!b) return;
  const a = b.dataset.action, d = b.dataset;
  if (a === "template") pickTemplate(TEMPLATES.find((t) => t.id === d.id));
  else if (a === "cat") { S.tplCat = d.cat; renderPanel(); }
  else if (a === "tool") chooseTool(d.tool);
  else if (a === "tool-wall") chooseTool("wall");
  else if (a === "shape") addShape(FORMS[+d.i]);
  else if (a === "room-type") addRoomType(d.type);
  else if (a === "open-describe") { S.panel = "describe"; renderRail(); renderPanel(); }
  else if (a === "close-describe") { S.panel = "structure"; renderRail(); renderPanel(); }
  else if (a === "close-panel") { S.panel = null; S.nav = []; renderRail(); renderPanel(); }
  else if (a === "expand") { S.wide = !S.wide; renderPanel(); }
  else if (a === "ftab") { S.fTab = d.tab; renderPanel(); }
  else if (a === "nav-back") { S.nav.pop(); S.fq = ""; renderPanel(); }
  else if (a === "nav-top") { S.nav = []; S.fq = ""; renderPanel(); }
  else if (a === "nav-rooms" || a === "nav-forms" || a === "nav-doors" || a === "nav-windows") { S.nav.push({ t: a.slice(4) }); S.fq = ""; renderPanel(); }
  else if (a === "open-cat") { S.nav.push({ t: "cat", key: d.key }); S.fq = ""; renderPanel(); }
  else if (a === "open-room") { const r = ROOM_TABS.find((x) => x.key === d.key); S.nav.push(r.cat ? { t: "cat", key: r.cat } : { t: "room", key: d.key }); S.fq = ""; renderPanel(); }
  else if (a === "place") startPlacing(d.kind);
  else if (a === "opening") { S.openW = { ...S.openW, [d.type]: +d.w }; chooseTool(d.type); }
  else if (a === "create-item") { S.panel = "create"; syncDraft(); renderPanel(); }
  else if (a === "create-back") { S.panel = "furniture"; S.fTab = "mine"; S.nav = []; renderPanel(); renderRail(); }
  else if (a === "draft-tone") { S.draft.tone = d.tone; syncDraft(); renderPanel(); }
  else if (a === "save-item") { const c = S.draft; addMyItem({ label: c.label.trim() || "My item", w: c.w, d: c.d, h: c.h, shape: c.shape, tone: c.tone }); S.panel = "furniture"; S.fTab = "mine"; S.nav = []; renderPanel(); renderRail(); toast("Saved to My Items"); }
  else if (a === "del-mine") { removeMyItem(d.kind); renderPanel(); }
  else if (a === "bg-remove") { S.bg = null; renderPanel(); renderMain(); }
  else if (a === "pick-room") { S.sel = d.id; S.tool = "select"; S.mode = "2d"; renderAll(); }
  else if (a === "type") { S.brief = defaultBrief(d.type); renderPanel(); }
  else if (a === "count") { const n = (S.brief.items[d.kind] ?? 0) + +d.d; S.brief = { ...S.brief, items: { ...S.brief.items, [d.kind]: Math.max(0, n) } }; renderPanel(); }
  else if (a === "brief-floor") { S.brief = { ...S.brief, floor: d.floor }; renderPanel(); }
  else if (a === "build") describeRoom();
});
$("#panel").addEventListener("input", (e) => {
  const t = e.target;
  if (t.id === "tplSearch") { S.tplQ = t.value; $("#tplList").innerHTML = templateList(S.tplQ, S.tplCat); }
  else if (t.dataset.field === "name") S.brief = { ...S.brief, name: t.value };
  else if (t.id === "fsearch") { S.fq = t.value; $("#fgrid").innerHTML = viewGrid(S); }
  else if (t.id === "gsearch") { S.gq = t.value; $("#sgrid").innerHTML = searchGrid(S.gq); }
  else if (t.dataset.draft) { const k = t.dataset.draft; S.draft[k] = ["w", "d", "h"].includes(k) ? clamp(+t.value || 5, 5, 1000) : t.value; syncDraft(); if (k !== "label") $("#draftPv").innerHTML = `<span class="gpic">${previewDraft()}</span>`; }
  else if (t.dataset.bg && S.bg) { S.bg[t.dataset.bg] = +t.value; if (t.dataset.bg === "w") S.bg.h = S.bg.w * S.bg.ratio; renderMain(); }
});
$("#panel").addEventListener("change", (e) => {
  const t = e.target, f = t.dataset.field;
  if (f === "width" || f === "length") {
    const v = parseFloat(t.value);
    if (!Number.isNaN(v)) S.brief = { ...S.brief, [f]: clamp(Math.round(v * 10) * 10, MIN_SIDE, MAX_SIDE) };
    renderPanel();
  } else if (f === "door" || f === "window") S.brief = { ...S.brief, [f]: t.checked };
  else if (t.dataset.draft === "shape") { S.draft.shape = t.value; syncDraft(); $("#draftPv").innerHTML = `<span class="gpic">${previewDraft()}</span>`; }
  else if (t.id === "bgFile" && t.files[0]) {
    const rd = new FileReader();
    rd.onload = () => { const img = new Image(); img.onload = () => { S.bg = { src: rd.result, w: 1000, h: (1000 * img.height) / img.width, ratio: img.height / img.width, opacity: 0.5 }; renderPanel(); renderMain(); toast("Image added", "Use it to trace your plan, then remove it."); }; img.src = rd.result; };
    rd.readAsDataURL(t.files[0]);
  }
});
$("#props").addEventListener("click", (e) => {
  const b = e.target.closest("[data-action]"); if (!b) return;
  const s = selection(); if (!s) return;
  const a = b.dataset.action;
  if (a === "deselect") select(null);
  else if (a === "delete") deleteSelected();
  else if (a === "duplicate") duplicate();
  else if (a === "rotate") patchList("furniture", s.item.id, { rot: (s.item.rot + 90) % 360 });
  else if (a === "layer-up") moveLayer(1);
  else if (a === "layer-down") moveLayer(-1);
  else if (a === "layer-under") toggleUnder();
  else if (a === "flip") patchList("openings", s.item.id, { rot: (s.item.rot + 180) % 360 });
  else if (a === "room-floor") patchList("rooms", s.item.id, { floor: b.dataset.floor });
  else if (a === "tone") patchList("furniture", s.item.id, { tone: b.dataset.tone });
});
$("#props").addEventListener("focusin", (e) => { if (e.target.dataset.prop === "name") begin(); });
$("#props").addEventListener("input", (e) => {
  const s = selection();
  if (s?.kind === "room" && e.target.dataset.prop === "name") update({ ...plan(), rooms: plan().rooms.map((r) => (r.id === s.item.id ? { ...r, name: e.target.value } : r)) });
});
$("#props").addEventListener("focusout", (e) => { if (e.target.dataset.prop === "name") end(); });
$("#props").addEventListener("change", (e) => {
  const s = selection();
  const pr = e.target.dataset.prop;
  if (s?.kind === "furniture" && (pr === "fw" || pr === "fd")) { const v = parseFloat(e.target.value); if (!Number.isNaN(v)) patchList("furniture", s.item.id, { [pr === "fw" ? "w" : "d"]: clamp(Math.round(v), 5, 3000) }); }
  if (s?.kind === "opening" && e.target.dataset.prop === "width") { const v = parseFloat(e.target.value); if (!Number.isNaN(v)) patchList("openings", s.item.id, { w: clamp(Math.round(v * 10) * 10, 40, 400) }); }
});

function syncDraft() { const c = S.draft; FURNITURE_BY_KIND._draft = { kind: "_draft", label: c.label, w: c.w, d: c.d, h: c.h, shape: c.shape, tone: c.tone, place: "free" }; }
const previewDraft = () => { const c = S.draft, vw = Math.max(c.w + 40, (c.d + 40) * 1.33), vh = vw * 0.75; return `<svg viewBox="${-vw / 2} ${-vh / 2} ${vw} ${vh}" class="pv">${furnitureGlyph(FURNITURE_BY_KIND._draft, false)}</svg>`; };

/* ---------- level bar + lot badge ---------- */
$("#levelBar").addEventListener("click", (e) => {
  const b = e.target.closest("[data-lv]"); if (!b) return;
  const a = b.dataset.lv, i = +b.dataset.i;
  if (a === "go") { if (S.mode === "3d") { S.view3d = i; renderAll(); } else switchLevel(i); }
  else if (a === "all") { S.view3d = "all"; renderAll(); }
  else if (a === "add-floor") addLevel("floor");
  else if (a === "ask") { S.confirmDel = S.levels[i].id; renderLevels(); setTimeout(() => { if (S.confirmDel) { S.confirmDel = null; renderLevels(); } }, 4000); }
  else if (a === "del") deleteLevel(i);
  else if (a === "roof-toggle") { S.showRoof = !S.showRoof; renderAll(); }
});
$("#levelBar").addEventListener("change", (e) => { if (e.target.id === "roofSel") { S.roof = e.target.value; S.showRoof = true; save(); renderAll(); } });
$("#lotBadge").addEventListener("click", (e) => { if (e.target.closest("[data-lot=open]")) openLotPicker(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && lotResolve && !$("#lotModal").hidden) closeLot(null); });

/* ---------- header + misc buttons ---------- */
$("#undo").onclick = undo; $("#redo").onclick = redo; $("#newBtn").onclick = newProject;
// The 3D view gets the whole screen: the side panel tucks away and comes back in 2D.
function setMode(m) {
  if (m === S.mode) return;
  if (m === "3d") { S.panelBefore3d = S.panel; S.panel = null; S.tool = "select"; S.chain = []; S.placing = null; S.view3d = "all"; }
  else if (S.panelBefore3d !== undefined) { S.panel = S.panelBefore3d; S.panelBefore3d = undefined; }
  S.mode = m; renderAll();
}
document.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => setMode(b.dataset.mode)));
$("#keysBtn").onclick = showShortcuts;
$("#zoomIn").onclick = () => zoomAt(1.25); $("#zoomOut").onclick = () => zoomAt(1 / 1.25); $("#zoomFit").onclick = fit;
$("#fullToggle").onclick = () => { get3D().setFull(!three.full); renderMain(); };
$("#threeFit").onclick = () => get3D().fit();
$("#threeShot").onclick = () => { const a = document.createElement("a"); a.href = get3D().snapshot(); a.download = (S.name || "floor-plan") + ".png"; a.click(); };
document.querySelectorAll("[data-cam]").forEach((b) => (b.onclick = () => setCam(b.dataset.cam)));
$("#projectName").addEventListener("input", (e) => { S.name = e.target.value; save(); });

addEventListener("keydown", (e) => {
  if (e.target.closest?.("input, textarea, [contenteditable=true]")) return;
  const mod = e.metaKey || e.ctrlKey, k = e.key.toLowerCase();
  if (mod && k === "z") { e.preventDefault(); return e.shiftKey ? redo() : undo(); }
  if (mod && k === "y") { e.preventDefault(); return redo(); }
  if (mod && k === "d") { e.preventDefault(); return duplicate(); }
  if (mod) return;
  const km = $("#keysModal");
  if (km && !km.hidden) { if (e.key === "Escape" || e.key === "?") km.hidden = true; return; }
  if (e.key === "?") return showShortcuts();
  if (/^[1-4]$/.test(e.key) && S.levels[+e.key - 1]) {
    if (S.mode === "3d") { S.view3d = +e.key - 1; renderAll(); } else switchLevel(+e.key - 1);
    return;
  }
  if (e.key === "Delete" || e.key === "Backspace") return deleteSelected();
  if (e.key === "Escape" && S.tool === "wall" && S.chain.length) { S.chain = []; return renderMain(); }
  if (e.key === "Escape") { S.placing = null; S.ghost = null; S.tool = "select"; S.sel = null; S.chain = []; S.hover = null; return renderAll(); }
  if (k === "t") return setMode(S.mode === "2d" ? "3d" : "2d");
  if (S.mode === "3d") return; // W A S D walk the 3D view
  const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  if (arrows[e.key]) { e.preventDefault(); const st = e.shiftKey ? 50 : 5, [ax, ay] = arrows[e.key]; return nudge(ax * st, ay * st); }
  if (e.key === "+" || e.key === "=") return zoomAt(1.25);
  if (e.key === "-" || e.key === "_") return zoomAt(1 / 1.25);
  if (e.key === "0") return fit();
  const sel = selection();
  if (sel?.kind === "furniture") {
    if (k === "r") return patchList("furniture", sel.item.id, { rot: (sel.item.rot + 90) % 360 });
    if (e.key === "]" || e.key === "}") return moveLayer(e.shiftKey || e.key === "}" ? Infinity : 1);
    if (e.key === "[" || e.key === "{") return moveLayer(e.shiftKey || e.key === "{" ? -Infinity : -1);
    if (k === "u") return toggleUnder();
  }
  const map = { v: "select", w: "wall", d: "door", n: "window" };
  if (map[k]) chooseTool(map[k]);
});

/* ---------- start ---------- */
/** The old drag-and-drop roof pieces are replaced by the automatic roof. */
function dropOldRoofs(p) { return p.furniture.some((f) => f.kind === "roofGable" || f.kind === "roofFlat") ? { ...p, furniture: p.furniture.filter((f) => f.kind !== "roofGable" && f.kind !== "roofFlat") } : p; }
function load() {
  const tpl = TEMPLATES.find((t) => t.id === new URLSearchParams(location.search).get("t"));
  if (tpl) { S.hist.present = clonePlan(tpl.plan); S.levels = [newLevel("floor", "Floor 1", S.hist.present)]; S.name = tpl.name; S.panel = "structure"; return; }
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || "null");
    if (data && Array.isArray(data.levels) && data.levels.length) {
      // (older saves could have a Rooftop level: that feature was removed, so it is dropped here)
      S.levels = renameLevels(data.levels.filter((l) => l.kind !== "rooftop").map((l) => ({ id: l.id || uid("lvl"), kind: "floor", name: l.name, plan: dropOldRoofs(migratePlan(l.plan) || emptyPlan()) })));
      S.li = clamp(data.li | 0, 0, S.levels.length - 1);
      S.hist.present = S.levels[S.li].plan;
      if (data.name) S.name = data.name;
      S.lot = data.lot && data.lot.wFt > 0 && data.lot.lFt > 0 ? data.lot : null;
      S.lotDecided = !!data.lotDecided; S.freeDesign = !!data.freeDesign;
      if (ROOF_STYLES.some((r) => r.key === data.roof)) S.roof = data.roof;
      if (anyContent(S.levels)) S.panel = "structure";
    } else {
      const saved = migratePlan(data?.plan);
      if (saved) { S.hist.present = dropOldRoofs(saved); S.levels = [newLevel("floor", "Floor 1", S.hist.present)]; if (data.name) S.name = data.name; if (!isEmptyPlan(saved)) S.panel = "structure"; }
    }
  } catch { /* ignore broken saves */ }
}
load();
// Coming from "Get Started": go straight to building. An empty plan starts with the wall pen ready.
{
  const start = new URLSearchParams(location.search).get("start");
  if (start === "templates") S.panel = "templates";
  else if (start === "furnish") S.panel = "furniture";
  else if (start === "build") { S.panel = "structure"; if (isEmptyPlan(plan())) { S.tool = "wall"; if (narrow()) S.panel = null; } }
  if (start) history.replaceState(null, "", location.pathname);
}
$("#projectName").value = S.name;
S.size = { w: svg.clientWidth || 800, h: svg.clientHeight || 600 };
buildToolbar(); renderAll(); fit();
// First visit: ask (optionally) for the bungalow lot size.
if (!S.lotDecided) setTimeout(() => openLotPicker(false), 300);

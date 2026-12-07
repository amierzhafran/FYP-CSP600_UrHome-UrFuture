import { FURNITURE_BY_KIND, itemDef } from "../lib/furniture.js";
import { TONES } from "../lib/catalog.js";
import { MAX_SIDE, MIN_SIDE, ROOM_TYPES } from "../lib/describe.js";
import { FLOORS, floorColor, fmtM, roomArea, totalArea, wallLength } from "../lib/planner.js";
import { TEMPLATES, TEMPLATE_CATEGORIES } from "../lib/templates.js";
import { icon } from "./icons.js";
import { canGoUnder, isUnder } from "./glyph.js";
import { templateThumb } from "./thumb.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const metres = (cm) => Math.round(cm) / 100;

export const SHAPES = [
  { label: "Square", hint: "4 × 4 m", rooms: [{ dx: 0, dy: 0, w: 400, h: 400 }] },
  { label: "Rectangle", hint: "5 × 3.5 m", rooms: [{ dx: 0, dy: 0, w: 500, h: 350 }] },
  { label: "Corridor", hint: "1.2 × 5 m", rooms: [{ dx: 0, dy: 0, w: 120, h: 500 }] },
  { label: "L-shape", hint: "Two joined rooms", rooms: [{ dx: 0, dy: 0, w: 300, h: 500 }, { dx: 300, dy: 250, w: 300, h: 250 }] },
];

const TOOLS = [
  { id: "select", label: "Select", key: "V" },
  { id: "wall", label: "Draw walls", key: "W", icon: "assets/icon-draw-walls.png" },
  { id: "door", label: "Door", key: "D", icon: "assets/icon-door.png" },
  { id: "window", label: "Window", key: "N", icon: "assets/icon-window.png" },
];

const Section = (title, body) => `<section><h3 class="eyebrow">${title}</h3>${body}</section>`;

/* ---------- Explore (templates) ---------- */
export function templateList(q, cat) {
  const list = TEMPLATES.filter((t) => (cat === "All" || t.category === cat) && (t.name + t.description).toLowerCase().includes(q.trim().toLowerCase()));
  if (!list.length) return '<p class="empty-note">No templates match.</p>';
  return `<div class="tpl-grid">${list.map((t) => `
    <button class="tpl-card" data-action="template" data-id="${t.id}">
      <div class="tpl-thumb">${templateThumb(t.plan)}</div>
      <p class="tpl-name">${t.name}</p>
      <p class="tpl-meta">${totalArea(t.plan)} m² · ${t.plan.rooms.length} rooms</p>
    </button>`).join("")}</div>`;
}

export function explorePanel(S) {
  return `<div class="panel-col">
    <div class="panel-head">
      <h2>Templates</h2><p>Start from a ready-made floor plan.</p>
      <label class="search">${icon("search", 16)}<input id="tplSearch" value="${esc(S.tplQ)}" placeholder="Search templates"></label>
      <div class="chips" id="tplChips">${TEMPLATE_CATEGORIES.map((c) => `<button class="chip ${S.tplCat === c ? "on" : ""}" data-action="cat" data-cat="${c}">${c}</button>`).join("")}</div>
    </div>
    <div class="panel-body" id="tplList">${templateList(S.tplQ, S.tplCat)}</div>
  </div>`;
}

/* ---------- Spaces (tools, shapes, rooms list) ---------- */
export function spacesPanel(S, plan) {
  const tools = TOOLS.map((t) => `
    <button class="tool ${S.tool === t.id ? "on" : ""}" data-action="tool" data-tool="${t.id}" aria-pressed="${S.tool === t.id}">
      <span class="tool-ic">${t.icon ? `<img src="${t.icon}" alt="" width="28" height="28">` : icon("pointer", 16)}</span>
      <span class="tool-label">${t.label}<kbd>${t.key}</kbd></span>
    </button>`).join("");
  const shapes = SHAPES.map((s, i) => {
    const maxX = Math.max(...s.rooms.map((r) => r.dx + r.w)), maxY = Math.max(...s.rooms.map((r) => r.dy + r.h));
    const svg = `<svg viewBox="-20 -20 ${maxX + 40} ${maxY + 40}" class="shape-ic" aria-hidden="true">${s.rooms.map((r) => `<rect x="${r.dx}" y="${r.dy}" width="${r.w}" height="${r.h}" stroke-width="22" style="fill:var(--floor-wood);stroke:var(--wall)"/>`).join("")}</svg>`;
    return `<button class="shape" data-action="shape" data-i="${i}">${svg}<p class="shape-name">${s.label}</p><p class="shape-hint">${s.hint}</p></button>`;
  }).join("");
  const rooms = plan.rooms.length
    ? `<ul class="rooms">${plan.rooms.map((r) => `<li><button class="room-row ${S.sel === r.id ? "on" : ""}" data-action="pick-room" data-id="${r.id}"><span class="room-name"><span class="swatch" style="background:var(--floor-${r.floor})"></span>${esc(r.name)}</span><span class="room-area">${roomArea(r)} m²</span></button></li>`).join("")}</ul>`
    : `<div class="dashed">${icon("squareDashed", 16)} No rooms yet</div>`;
  return `<div class="panel-col">
    <div class="panel-head"><h2>Floor plan</h2><p>Draw walls — closed outlines become rooms.</p></div>
    <div class="panel-body stack">
      <button class="describe-cta" data-action="open-describe"><img src="assets/icon-describe.png" alt="" width="44" height="44"><span><b>Describe a room</b><small>Pick the room and furniture you want — we lay it out.</small></span>${icon("chevronRight", 16)}</button>
      ${Section("Tools", `<div class="grid2">${tools}</div>`)}
      ${Section(`<img src="assets/icon-rooms.png" alt="" width="20" height="20"> Room shapes`, `<div class="grid2">${shapes}</div>`)}
      <section><div class="row-between"><h3 class="eyebrow">Rooms</h3><span class="total">${totalArea(plan)} m² total</span></div>${rooms}</section>
    </div></div>`;
}

/* ---------- Describe a room ---------- */
export function describePanel(brief) {
  const def = ROOM_TYPES.find((t) => t.type === brief.type);
  const items = def.items.map((it) => {
    const n = brief.items[it.kind] ?? 0;
    return `<li class="item-row"><span>${FURNITURE_BY_KIND[it.kind]?.label ?? it.kind}</span><span class="stepper">
      <button class="step" aria-label="Fewer" data-action="count" data-kind="${it.kind}" data-d="-1" ${n <= 0 ? "disabled" : ""}>${icon("minus", 14)}</button>
      <span class="count">${n}</span>
      <button class="step" aria-label="More" data-action="count" data-kind="${it.kind}" data-d="1" ${n >= it.max ? "disabled" : ""}>${icon("plus", 14)}</button></span></li>`;
  }).join("");
  const num = (k, label) => `<label><span class="lbl">${label}</span><input type="number" class="inp" data-field="${k}" step="0.1" min="${MIN_SIDE / 100}" max="${MAX_SIDE / 100}" value="${metres(brief[k])}"></label>`;
  return `<div class="panel-col">
    <div class="panel-head"><button class="back" data-action="close-describe">${icon("arrowLeft", 14)} Floor plan</button><h2>Describe a room</h2><p>Choose the room and furniture you want. We'll draw it and arrange everything.</p></div>
    <div class="panel-body stack">
      ${Section("Room type", `<div class="grid2 tight">${ROOM_TYPES.map((t) => `<button class="type ${brief.type === t.type ? "on" : ""}" data-action="type" data-type="${t.type}">${t.label}</button>`).join("")}</div>`)}
      ${Section("Name", `<input class="inp" data-field="name" value="${esc(brief.name)}">`)}
      ${Section("Size (m)", `<div class="grid2">${num("width", "Width")}${num("length", "Length")}</div>`)}
      ${Section("Floor", `<div class="floors">${FLOORS.map((f) => `<button class="floor ${brief.floor === f.key ? "on" : ""}" title="${f.label}" aria-label="${f.label}" data-action="brief-floor" data-floor="${f.key}" style="background:${floorColor(f.key)}"></button>`).join("")}</div>`)}
      ${Section("Furniture", `<ul class="items">${items}</ul>`)}
      ${Section("Openings", `<div class="checks"><label><input type="checkbox" data-field="door" ${brief.door ? "checked" : ""}> Door</label><label><input type="checkbox" data-field="window" ${brief.window ? "checked" : ""}> Window</label></div>`)}
    </div>
    <div class="panel-foot"><button class="btn-primary wide" data-action="build">Add room to plan</button></div>
  </div>`;
}

/* ---------- Properties (floating card for the selection) ---------- */
export function propertiesPanel(sel) {
  if (!sel) return "";
  const { kind, item } = sel;
  const title = kind === "room" ? "Room" : kind === "wall" ? "Wall" : kind === "furniture" ? itemDef(item)?.label ?? "Furniture" : item.type === "door" ? "Door" : "Window";
  let body = "";
  if (kind === "room")
    body = `<div class="stack-s"><label><span class="lbl">Name</span><input class="inp" data-prop="name" value="${esc(item.name)}"></label>
      <div class="stat"><span>Area</span><b>${roomArea(item)} m²</b></div>
      <div><span class="lbl">Floor</span><div class="floors">${FLOORS.map((f) => `<button class="floor ${item.floor === f.key ? "on" : ""}" title="${f.label}" aria-label="${f.label}" data-action="room-floor" data-floor="${f.key}" style="background:${floorColor(f.key)}"></button>`).join("")}</div></div>
      <p class="note">Drag the corner dots to reshape the room.</p></div>`;
  if (kind === "wall") body = `<div class="stat"><span>Length</span><b>${fmtM(wallLength(item))}</b></div><p class="note">Drag the wall to move it, or its ends to stretch it.</p>`;
  if (kind === "opening")
    body = `<div class="stack-s"><label><span class="lbl">Width (m)</span><input type="number" class="inp" data-prop="width" step="0.1" min="0.4" value="${metres(item.w)}"></label><button class="btn-line wide" data-action="flip">${icon("flip", 16)} Flip side</button></div>`;
  if (kind === "furniture") {
    const def = itemDef(item);
    body = `<div class="stack-s"><div class="grid2"><label><span class="lbl">Width (cm)</span><input type="number" class="inp" data-prop="fw" min="5" max="3000" value="${Math.round(def.w)}"></label><label><span class="lbl">Depth (cm)</span><input type="number" class="inp" data-prop="fd" min="5" max="3000" value="${Math.round(def.d)}"></label></div>
      <div><span class="lbl">Colour</span><div class="floors tones">${TONES.map((t) => `<button class="floor ${def.tone === t ? "on" : ""}" style="background:var(--furn-${t})" data-action="tone" data-tone="${t}" aria-label="${t}"></button>`).join("")}</div></div>
      <button class="btn-line wide" data-action="rotate">${icon("rotateCw", 16)} Rotate <kbd>R</kbd></button>
      <div><span class="lbl">Layer</span><div class="grid2">
        <button class="btn-line" data-action="layer-up" title="Bring forward ( ] )">▲ Forward</button>
        <button class="btn-line" data-action="layer-down" title="Send backward ( [ )">▼ Backward</button></div>
        ${canGoUnder(def) ? `<button class="btn-line wide layer-under${isUnder(item, def) ? " on" : ""}" data-action="layer-under" aria-pressed="${isUnder(item, def)}">${isUnder(item, def) ? "✓ Under the house" : "Put under the house"}</button>` : ""}
      </div>
      <div class="props-keys"><span><kbd>←↑→↓</kbd> nudge</span><span><kbd>]</kbd><kbd>[</kbd> layer</span>${canGoUnder(def) ? "<span><kbd>U</kbd> under house</span>" : ""}<span><kbd>Ctrl+D</kbd> copy</span><span><kbd>Del</kbd> delete</span></div></div>`;
  }
  const dup = kind === "opening" || kind === "furniture" ? `<button class="btn-line grow" data-action="duplicate">${icon("copy", 16)} Duplicate</button>` : "";
  return `<div class="props"><div class="props-head"><h3>${title}</h3><button class="icon-btn small" data-action="deselect" aria-label="Close">${icon("x", 16)}</button></div>${body}<div class="props-actions">${dup}<button class="btn-danger grow" data-action="delete">${icon("trash", 16)} Delete</button></div></div>`;
}

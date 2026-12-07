// Catalog panels: Structure, Furniture (Rooms / Categories / My Items), Outdoor, Search, Create item.
import { defaultBrief, ROOM_TYPES } from "../lib/describe.js";
import { CATEGORY_GROUPS, CATS, CONSTRUCTION, DOOR_STYLES, OUTDOOR_CATS, ROOM_TABS, TONES, WINDOW_STYLES, myItems, searchItems } from "../lib/catalog.js";
import { FURNITURE_BY_KIND, itemDef } from "../lib/furniture.js";
import { roomArea, totalArea } from "../lib/planner.js";
import { icon } from "./icons.js";
import { thumb3d } from "./thumb3d.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const SEARCH = `<span class="search-ic">${icon("search", 16)}</span>`;

/** Picture of an item for the tiles: a rendered 3D view, with the top-down drawing shown until it is ready. */
export function preview(kind) {
  const def = itemDef({ kind }) || FURNITURE_BY_KIND[kind];
  if (!def) return "";
  const pic = thumb3d(kind);
  if (pic) return pic;
  const vw = Math.max(def.w + 40, (def.d + 40) * 1.33), vh = vw * 0.75;
  return `<svg viewBox="${-vw / 2} ${-vh / 2} ${vw} ${vh}" class="pv${kind === "_draft" ? "" : " pv-wait"}" ${kind === "_draft" ? "" : `data-t3="${esc(kind)}"`} aria-hidden="true">${glyphMarkup(def)}</svg>`;
}
let glyphMarkup = () => "";
export const setGlyph = (fn) => (glyphMarkup = fn);

const tile = (kind) => `<button class="gtile" data-action="place" data-kind="${kind}" title="${esc(FURNITURE_BY_KIND[kind].label)}"><span class="gpic">${preview(kind)}</span><span class="glabel">${esc(FURNITURE_BY_KIND[kind].label)}</span></button>`;
const catTile = (key, action = "open-cat") => `<button class="gtile" data-action="${action}" data-key="${key}"><span class="gpic">${preview(CATS[key].items[0])}</span><span class="glabel">${CATS[key].label}</span></button>`;
const head = (title, S) => `<div class="nav-head"><button class="icon-btn small" data-action="nav-back" aria-label="Back">${icon("arrowLeft", 16)}</button><h2>${esc(title)}</h2><span class="sp"></span><button class="icon-btn small" data-action="expand" aria-label="Wider panel">${icon("maximize", 14)}</button><button class="icon-btn small" data-action="close-panel" aria-label="Close">${icon("x", 16)}</button></div>`;
const searchBox = (S, id = "fsearch") => `<label class="search pill-s">${SEARCH}<input id="${id}" value="${esc(S.fq)}" placeholder="Search" autocomplete="off"></label>`;
const backAll = `<button class="back-all" data-action="nav-top">${icon("grid", 14)} Back to all categories</button>`;

/** The grid under the search box for the current view (re-rendered while typing). */
export function viewGrid(S) {
  const cur = S.nav[S.nav.length - 1], q = S.fq.trim().toLowerCase(), has = (t) => !q || t.toLowerCase().includes(q);
  if (!cur) return "";
  if (cur.t === "room") return `<div class="gl">${ROOM_TABS.find((r) => r.key === cur.key).cats.filter((c) => has(CATS[c].label)).map((c) => catTile(c)).join("")}</div>`;
  if (cur.t === "cat") {
    const create = cur.key === "decor" && !q ? `<button class="gtile create" data-action="create-item"><span class="gpic">${icon("plus", 26)}</span><span class="glabel">Create items</span></button>` : "";
    const list = CATS[cur.key].items.filter((k) => has(FURNITURE_BY_KIND[k].label));
    return `<div class="gl">${create}${list.map(tile).join("")}</div>${!list.length && !create ? '<p class="empty-note">Nothing found.</p>' : ""}`;
  }
  if (cur.t === "doors" || cur.t === "windows") {
    const list = cur.t === "doors" ? DOOR_STYLES : WINDOW_STYLES;
    return `<div class="gl">${list.map(([n, w]) => `<button class="gtile" data-action="opening" data-type="${cur.t === "doors" ? "door" : "window"}" data-w="${w}"><span class="gpic">${openingPic(cur.t === "doors", w)}</span><span class="glabel">${n}<small>${w / 100} m</small></span></button>`).join("")}</div>`;
  }
  return "";
}
const openingPic = (door, w) => {
  const vw = 360, k = (vw - 60) / 320, ww = Math.min(w, 320) * k;
  return door
    ? `<svg viewBox="0 0 ${vw} 150" class="pv"><rect x="${(vw - ww) / 2}" y="62" width="${ww}" height="26" style="fill:var(--canvas)"/><line x1="${(vw - ww) / 2}" y1="75" x2="${(vw - ww) / 2}" y2="${75 - ww * 0.8}" stroke="var(--wall)" stroke-width="5"/><path d="M${(vw - ww) / 2} ${75 - ww * 0.8} A${ww * 0.8} ${ww * 0.8} 0 0 1 ${(vw + ww) / 2} 75" fill="none" stroke="var(--wall-edge)" stroke-dasharray="6 5"/></svg>`
    : `<svg viewBox="0 0 ${vw} 150" class="pv"><rect x="${(vw - ww) / 2}" y="62" width="${ww}" height="26" stroke-width="4" style="fill:var(--window-glass);stroke:var(--wall)"/><line x1="${(vw - ww) / 2}" y1="75" x2="${(vw + ww) / 2}" y2="75" stroke="var(--wall)" stroke-width="2"/></svg>`;
};

function itemsView(S, title) {
  const cur = S.nav[S.nav.length - 1];
  return `<div class="panel-col">${head(title, S)}<div class="panel-pad">${S.nav.length > 1 || cur.t === "cat" ? backAll : ""}${searchBox(S)}</div><div class="panel-body" id="fgrid">${viewGrid(S)}</div></div>`;
}
const navTitle = (cur) => (cur.t === "room" ? ROOM_TABS.find((r) => r.key === cur.key).label : cur.t === "cat" ? CATS[cur.key].label : cur.t === "doors" ? "Doors" : cur.t === "windows" ? "Windows" : cur.t === "rooms" ? "Rooms" : "Forms");

/* ---------- Furniture ---------- */
export function furniturePanel(S) {
  const cur = S.nav[S.nav.length - 1];
  if (cur) return itemsView(S, navTitle(cur));
  const tabs = [["rooms", "Rooms"], ["categories", "Categories"], ["mine", "My Items"]].map(([k, l]) => `<button class="tab ${S.fTab === k ? "on" : ""}" data-action="ftab" data-tab="${k}">${l}</button>`).join("");
  let body;
  if (S.fTab === "rooms") body = `<div class="gl">${ROOM_TABS.map((r) => `<button class="gtile" data-action="open-room" data-key="${r.key}"><span class="gpic">${preview(r.pic)}</span><span class="glabel">${r.label}</span></button>`).join("")}</div>`;
  else if (S.fTab === "categories")
    body = CATEGORY_GROUPS.map((g) => `<details open class="cgroup"><summary>${g.label}</summary>${g.cats.map((c) => `<button class="crow" data-action="open-cat" data-key="${c}"><span class="cpic">${preview(CATS[c].items[0])}</span>${CATS[c].label}</button>`).join("")}</details>`).join("");
  else {
    const mine = myItems();
    body = `<div class="gl"><button class="gtile create" data-action="create-item"><span class="gpic">${icon("plus", 26)}</span><span class="glabel">Create items</span></button>${mine.map((m) => `<div class="mine">${tile(m.kind)}<button class="x-del" data-action="del-mine" data-kind="${m.kind}" aria-label="Delete ${esc(m.label)}">${icon("x", 12)}</button></div>`).join("")}</div>`;
  }
  return `<div class="panel-col"><div class="tabs">${tabs}</div><div class="panel-body">${body}</div></div>`;
}

/* ---------- Outdoor ---------- */
export function outdoorPanel(S) {
  const cur = S.nav[S.nav.length - 1];
  if (cur) return itemsView(S, navTitle(cur));
  return `<div class="panel-col"><div class="panel-head"><h2>Outdoor</h2><p>Plants, garden furniture, pools and more.</p></div><div class="panel-body"><div class="gl">${OUTDOOR_CATS.map((c) => catTile(c)).join("")}</div></div></div>`;
}

/* ---------- Search ---------- */
export function searchPanel(S) {
  return `<div class="panel-col"><div class="panel-head"><h2>Search</h2>${searchBox(S, "gsearch")}</div><div class="panel-body" id="sgrid">${searchGrid(S.gq)}</div></div>`;
}
export const searchGrid = (q) => (q.trim() ? (searchItems(q).length ? `<div class="gl">${searchItems(q).map(tile).join("")}</div>` : '<p class="empty-note">Nothing found.</p>') : '<p class="empty-note">Type a name, e.g. “sofa”, “lamp” or “bed”.</p>');

/* ---------- Create your own item ---------- */
export function createPanel(S) {
  const c = S.draft;
  const num = (k, l) => `<label><span class="lbl">${l}</span><input class="inp" type="number" min="5" max="1000" data-draft="${k}" value="${c[k]}"></label>`;
  return `<div class="panel-col"><div class="nav-head"><button class="icon-btn small" data-action="create-back" aria-label="Back">${icon("arrowLeft", 16)}</button><h2>Create item</h2></div><div class="panel-body stack">
    <div class="create-pv" id="draftPv">${draftPreview(c)}</div>
    <label><span class="lbl">Name</span><input class="inp" data-draft="label" value="${esc(c.label)}"></label>
    <div class="grid3">${num("w", "Width cm")}${num("d", "Depth cm")}${num("h", "Height cm")}</div>
    <label><span class="lbl">Shape</span><select class="inp" data-draft="shape">${[["box", "Box"], ["round", "Round"], ["table", "Table"], ["sofa", "Sofa"], ["shelf", "Shelf"], ["cabinet", "Cabinet"], ["bed", "Bed"], ["rug", "Rug"]].map(([k, l]) => `<option value="${k}" ${c.shape === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
    <div><span class="lbl">Colour</span><div class="floors tones">${TONES.map((t) => `<button class="floor ${c.tone === t ? "on" : ""}" style="background:var(--furn-${t})" data-action="draft-tone" data-tone="${t}" aria-label="${t}"></button>`).join("")}</div></div>
  </div><div class="panel-foot"><button class="btn-primary wide" data-action="save-item">Save to My Items</button></div></div>`;
}
export const draftPreview = (c) => `<span class="gpic">${preview("_draft")}</span>`;

/* ---------- Structure ---------- */
export const FORMS = [
  { label: "Square", hint: "4 × 4 m", rooms: [{ dx: 0, dy: 0, w: 400, h: 400 }] },
  { label: "Rectangle", hint: "5 × 3.5 m", rooms: [{ dx: 0, dy: 0, w: 500, h: 350 }] },
  { label: "Corridor", hint: "1.2 × 5 m", rooms: [{ dx: 0, dy: 0, w: 120, h: 500 }] },
  { label: "L-shape", hint: "Two joined rooms", rooms: [{ dx: 0, dy: 0, w: 300, h: 500 }, { dx: 300, dy: 250, w: 300, h: 250 }] },
  { label: "U-shape", hint: "Three joined rooms", rooms: [{ dx: 0, dy: 0, w: 200, h: 500 }, { dx: 200, dy: 300, w: 200, h: 200 }, { dx: 400, dy: 0, w: 200, h: 500 }] },
  { label: "T-shape", hint: "Two joined rooms", rooms: [{ dx: 0, dy: 0, w: 600, h: 200 }, { dx: 200, dy: 200, w: 200, h: 300 }] },
];
const formSvg = (f) => { const mx = Math.max(...f.rooms.map((r) => r.dx + r.w)), my = Math.max(...f.rooms.map((r) => r.dy + r.h)); return `<svg viewBox="-30 -30 ${mx + 60} ${my + 60}" class="pv" aria-hidden="true">${f.rooms.map((r) => `<rect x="${r.dx}" y="${r.dy}" width="${r.w}" height="${r.h}" stroke-width="22" style="fill:var(--floor-wood);stroke:var(--wall)"/>`).join("")}</svg>`; };

export function structurePanel(S, plan) {
  const cur = S.nav[S.nav.length - 1];
  if (cur && cur.t === "rooms") return `<div class="panel-col">${head("Rooms", S)}<div class="panel-body"><div class="gl">${ROOM_TYPES.map((t) => { const b = defaultBrief(t.type); return `<button class="gtile" data-action="room-type" data-type="${t.type}"><span class="gpic">${formSvg({ rooms: [{ dx: 0, dy: 0, w: b.width, h: b.length }] })}</span><span class="glabel">${t.label}<small>${b.width / 100} × ${b.length / 100} m</small></span></button>`; }).join("")}</div></div></div>`;
  if (cur && cur.t === "forms") return `<div class="panel-col">${head("Forms", S)}<div class="panel-body"><div class="gl">${FORMS.map((f, i) => `<button class="gtile" data-action="shape" data-i="${i}"><span class="gpic">${formSvg(f)}</span><span class="glabel">${f.label}<small>${f.hint}</small></span></button>`).join("")}</div></div></div>`;
  if (cur) return itemsView(S, navTitle(cur));
  const bg = S.bg
    ? `<div class="bg-ctl"><label><span class="lbl">Width: ${(S.bg.w / 100).toFixed(1)} m</span><input type="range" min="200" max="4000" step="50" value="${S.bg.w}" data-bg="w"></label><label><span class="lbl">Opacity</span><input type="range" min="0.1" max="1" step="0.05" value="${S.bg.opacity}" data-bg="opacity"></label><button class="btn-line wide" data-action="bg-remove">${icon("trash", 14)} Remove image</button></div>`
    : "";
  const big = (key, label, pic) => `<button class="gtile big" data-action="${key}"><span class="gpic">${pic}</span><span class="glabel">${label}</span></button>`;
  const img = (src) => `<img src="${src}" alt="" width="64" height="64">`;
  const rooms = plan.rooms.length
    ? `<ul class="rooms">${plan.rooms.map((r) => `<li><button class="room-row ${S.sel === r.id ? "on" : ""}" data-action="pick-room" data-id="${r.id}"><span class="room-name"><span class="swatch" style="background:var(--floor-${r.floor})"></span>${esc(r.name)}</span><span class="room-area">${roomArea(r)} m²</span></button></li>`).join("")}</ul>`
    : `<div class="dashed">${icon("squareDashed", 16)} No rooms yet</div>`;
  const drawing = S.tool === "wall";
  return `<div class="panel-col"><div class="panel-head"><h2>Build</h2></div><div class="panel-body stack">
    <section><h3 class="eyebrow">Create Rooms</h3>
      <div class="gl">${big("tool-wall", drawing ? "Drawing walls…" : "Draw Walls", img("assets/icon-draw-walls.png")).replace('class="gtile big"', `class="gtile big${drawing ? " on" : ""}"`)}${big("nav-rooms", "Rooms", img("assets/icon-rooms.png"))}${big("open-describe", "Smart Wizard", img("assets/icon-describe.png"))}${big("nav-forms", "Forms", formSvg(FORMS[3]))}</div>
      <p class="tip">${drawing ? "Click on the grid to place each corner. Close the shape to make a room. Press <b>Esc</b> to finish." : "Tip: choose <b>Draw Walls</b>, then click corner by corner. Closed shapes become rooms."}</p></section>
    <section><h3 class="eyebrow">Construction</h3><div class="gl">${CONSTRUCTION.map((c) => `<button class="gtile" data-action="${c.cat ? "open-cat" : "nav-" + c.key}" data-key="${c.cat || ""}"><span class="gpic">${c.pic.startsWith("assets") ? `<img src="${c.pic}" alt="" width="56" height="56">` : preview(c.pic)}</span><span class="glabel">${c.label}</span></button>`).join("")}</div></section>
    <section><h3 class="eyebrow">Trace a plan</h3><div class="drop"><div class="drop-ic">${icon("filePlus", 24)}</div><b>Import a floor plan</b><small>Upload a picture of a plan to trace over it.</small><label class="btn-line pill-s">Upload<input type="file" id="bgFile" accept="image/*" hidden></label></div>${bg}</section>
    <section><div class="row-between"><h3 class="eyebrow">Rooms in plan</h3><span class="total">${totalArea(plan)} m² total</span></div>${rooms}</section>
  </div></div>`;
}

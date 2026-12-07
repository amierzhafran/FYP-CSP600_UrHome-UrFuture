import { FURNITURE_BY_KIND, itemDef } from "../lib/furniture.js";
import { WALL_THICKNESS, floorColor, fmtM, interiorPoint, roomArea, samePt, vertices, wallLength } from "../lib/planner.js";
import { furnitureGlyph, isStretchy, isUnder, stretchSides } from "./glyph.js";

const floorFill = (f) => (f === "wood" ? "url(#tex-wood)" : f === "tile" ? "url(#tex-tile)" : floorColor(f));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const pts = (arr) => arr.map((q) => `${q.x},${q.y}`).join(" ");

function dimLabel(x, y, text, s) {
  const w = (text.length * 7 + 14) / s, h = 20 / s;
  return `<g pointer-events="none"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" style="fill:var(--foreground)"/><text x="${x}" y="${y + 4 / s}" text-anchor="middle" font-size="${11.5 / s}" font-weight="600" style="fill:var(--background)">${text}</text></g>`;
}

function pillLabel(x, y, text, s, size) {
  const w = (text.length * size * 0.56 + 16) / s, h = (size + 10) / s;
  return `<g pointer-events="none"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" style="fill:var(--foreground)" opacity=".62"/><text x="${x}" y="${y + size / 3 / s}" text-anchor="middle" font-size="${size / s}" font-weight="500" style="fill:var(--background)">${text}</text></g>`;
}

/** Measuring line with end arrows and the length written in a gap in the middle. */
function dimLine(x1, y1, x2, y2, text, s) {
  const horiz = y1 === y2, a = 7 / s, len = horiz ? x2 - x1 : y2 - y1, gap = (text.length * 7 + 18) / s / 2, mid = (horiz ? x1 + x2 : y1 + y2) / 2;
  const at = (t) => (horiz ? [t, y1] : [x1, t]);
  const seg = (u, v) => `<line x1="${at(u)[0]}" y1="${at(u)[1]}" x2="${at(v)[0]}" y2="${at(v)[1]}"/>`;
  const start = horiz ? x1 : y1, end = start + len;
  const arrow = (t, dir) => { const [px_, py_] = at(t), [qx, qy] = horiz ? [t + dir * a * 1.6, a * 0.55] : [a * 0.55, t + dir * a * 1.6]; return horiz ? `<path d="M${qx} ${py_ - qy}L${px_} ${py_}L${qx} ${py_ + qy}"/>` : `<path d="M${px_ - qx} ${qy}L${px_} ${py_}L${px_ + qx} ${qy}"/>`; };
  const lab = at(mid);
  return `<g pointer-events="none" fill="none" stroke="#1c2227" stroke-width="${1.2 / s}">${seg(start, mid - gap)}${seg(mid + gap, end)}${arrow(start, 1)}${arrow(end, -1)}<text x="${lab[0]}" y="${lab[1] + 4 / s}" text-anchor="middle" font-size="${12 / s}" font-weight="500" stroke="none" style="fill:var(--foreground)">${text}</text></g>`;
}

/** Everything drawn inside the 2D view (SVG markup), in plan coordinates (cm). */
export function renderWorld(S, plan) {
  const { view, tool, sel, chain, hover, size } = S;
  const s = view.s, px = (n) => n / s, edit = tool === "select";
  const last = chain[chain.length - 1];
  const vertexHandle = (v) =>
    `<circle data-k="vertex" data-x="${v.x}" data-y="${v.y}" cx="${v.x}" cy="${v.y}" r="${px(7)}" stroke-width="${px(2.5)}" style="fill:var(--background);stroke:var(--primary-strong);cursor:move"/>`;

  let o = `<g transform="scale(${s}) translate(${-view.x} ${-view.y})">`;
  if (!S.noGrid) o += `<rect x="${view.x}" y="${view.y}" width="${size.w / s}" height="${size.h / s}" fill="url(#grid)"/>`;

  // Bungalow lot (Tanah Lot Banglo): shade outside the land, outline it and write its size.
  if (S.lotBox) {
    const L = S.lotBox, vx = view.x, vy = view.y, vw = size.w / s, vh = size.h / s;
    if (!S.noGrid) o += `<path pointer-events="none" fill-rule="evenodd" d="M${vx} ${vy}h${vw}v${vh}h${-vw}Z M${L.x} ${L.y}v${L.h}h${L.w}v${-L.h}Z" style="fill:var(--foreground)" opacity=".06"/>`;
    o += `<rect pointer-events="none" x="${L.x}" y="${L.y}" width="${L.w}" height="${L.h}" fill="none" stroke-width="${px(2.5)}" stroke-dasharray="${px(10)} ${px(6)}" style="stroke:var(--primary-strong)"/>`;
    const off = px(30);
    o += dimLine(L.x, L.y - off, L.x + L.w, L.y - off, L.wLabel, s) + dimLine(L.x - off, L.y, L.x - off, L.y + L.h, L.hLabel, s);
    o += pillLabel(L.x + L.w / 2, L.y + L.h + px(26), esc(L.title), s, 12);
  }

  if (S.bg) o += `<image href="${S.bg.src}" x="0" y="0" width="${S.bg.w}" height="${S.bg.h}" opacity="${S.bg.opacity}" preserveAspectRatio="none" pointer-events="none"/>`;

  // Grass, paving and other things put "under the house" are drawn first, so the rooms sit on top of them.
  const itemG = (f, def) => `<g data-k="item" data-id="${f.id}" transform="translate(${f.x} ${f.y}) rotate(${f.rot})" ${edit ? 'style="cursor:move"' : ""}>${furnitureGlyph(def, f.id === sel)}</g>`;
  for (const f of plan.furniture) { const def = itemDef(f); if (def && isUnder(f, def)) o += itemG(f, def); }

  for (const r of plan.rooms) o += `<polygon data-k="room" data-id="${r.id}" points="${pts(r.points)}" style="fill:${S.flatFloors ? floorColor(r.floor) : floorFill(r.floor)}"/>`;

  // The level below, faint, so walls line up (and where the stairs come up).
  if (S.below) {
    o += '<g pointer-events="none" opacity=".32">';
    for (const w of S.below.walls) o += `<line x1="${w.x1}" y1="${w.y1}" x2="${w.x2}" y2="${w.y2}" stroke-width="${WALL_THICKNESS}" stroke-linecap="square" style="stroke:var(--wall)"/>`;
    o += "</g>";
    for (const f of S.below.furniture) {
      if (!/^stairs/.test(f.kind)) continue;
      const def = itemDef(f);
      if (def) o += `<g pointer-events="none" opacity=".45" transform="translate(${f.x} ${f.y}) rotate(${f.rot})">${furnitureGlyph(def, false)}</g>` + pillLabel(f.x, f.y, "Stairs from below", s, 11);
    }
  }


  // Everything else in list order: later in the list = in front (Bring forward / Send backward).
  for (const f of plan.furniture) {
    const def = itemDef(f);
    if (!def || isUnder(f, def)) continue;
    o += itemG(f, def);
  }

  for (const w of plan.walls)
    o += `<line data-k="wall" data-id="${w.id}" x1="${w.x1}" y1="${w.y1}" x2="${w.x2}" y2="${w.y2}" stroke-width="${WALL_THICKNESS}" stroke-linecap="square" style="stroke:${w.id === sel ? "var(--primary-strong)" : "var(--wall)"};${edit ? "cursor:move" : ""}"/>`;

  for (const p of plan.openings) {
    const on = p.id === sel, w = p.w;
    o += `<g data-k="opening" data-id="${p.id}" transform="translate(${p.x} ${p.y}) rotate(${p.rot})" ${edit ? 'style="cursor:move"' : ""}><rect x="${-w / 2}" y="${-w}" width="${w}" height="${w + 20}" fill="transparent"/>`;
    if (p.type === "door") {
      o += `<rect x="${-w / 2}" y="${-WALL_THICKNESS / 2 - 1}" width="${w}" height="${WALL_THICKNESS + 2}" style="fill:var(--canvas)"/>`;
      o += `<line x1="${-w / 2}" y1="0" x2="${-w / 2}" y2="${-w}" stroke-width="4" style="stroke:${on ? "var(--primary-strong)" : "var(--wall)"}"/>`;
      o += `<path d="M ${-w / 2} ${-w} A ${w} ${w} 0 0 1 ${w / 2} 0" fill="none" stroke-width="${px(1.2)}" stroke-dasharray="${px(4)} ${px(3)}" style="stroke:${on ? "var(--primary-strong)" : "var(--wall-edge)"}"/>`;
    } else {
      o += `<rect x="${-w / 2}" y="${-WALL_THICKNESS / 2}" width="${w}" height="${WALL_THICKNESS}" stroke-width="${on ? 4 : 2}" style="fill:var(--window-glass);stroke:${on ? "var(--primary-strong)" : "var(--wall)"}"/>`;
      o += `<line x1="${-w / 2}" y1="0" x2="${w / 2}" y2="0" stroke-width="1.5" style="stroke:var(--wall)"/>`;
    }
    o += "</g>";
  }

  for (const r of plan.rooms) {
    const xs = r.points.map((q) => q.x), ys = r.points.map((q) => q.y);
    const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
    if (w * s < 60 || h * s < 36) continue;
    const c = interiorPoint(r.points), text = esc(`${r.name} (${roomArea(r)} m²)`);
    o += pillLabel(c.x, c.y, text, s, 12);
    // Dimension lines around plain rectangular rooms (all four sides for a lone or selected room).
    if (r.points.length === 4 && w * s > 90 && h * s > 90 && (plan.rooms.length <= 2 || r.id === sel) && !xs.concat(ys).some(Number.isNaN)) {
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), off = px(44), all = plan.rooms.length === 1 || r.id === sel;
      o += dimLine(x0, y0 - off, x1, y0 - off, fmtM(w), s) + dimLine(x0 - off, y0, x0 - off, y1, fmtM(h), s);
      if (all) o += dimLine(x0, y1 + off, x1, y1 + off, fmtM(w), s) + dimLine(x1 + off, y0, x1 + off, y1, fmtM(h), s);
    }
  }

  // Green corner dots on every wall end. In select mode they can be dragged to reshape the plan.
  if (!S.noHandles && plan.walls.length < 400 && s > 0.08)
    for (const v of vertices(plan.walls))
      o += `<circle ${edit ? `data-k="vertex" data-x="${v.x}" data-y="${v.y}"` : 'pointer-events="none"'} cx="${v.x}" cy="${v.y}" r="${px(5.5)}" stroke-width="${px(2)}" style="fill:var(--primary-strong);stroke:var(--background);${edit ? "cursor:move" : ""}"/>`;

  const room = plan.rooms.find((r) => r.id === sel);
  const wall = plan.walls.find((w) => w.id === sel);
  if (room) {
    o += `<g><polygon points="${pts(room.points)}" fill="none" stroke-width="${px(2)}" stroke-dasharray="${px(6)} ${px(4)}" pointer-events="none" style="stroke:var(--primary-strong)"/>${room.points.map(vertexHandle).join("")}</g>`;
  }
  // Stretch handles on a selected pool / path / lawn / deck / fence: drag a side to make it longer or wider.
  const item = plan.furniture.find((f) => f.id === sel), idef = item && itemDef(item);
  if (edit && isStretchy(idef)) {
    const a = ((item.rot || 0) * Math.PI) / 180, c = Math.cos(a), sn = Math.sin(a);
    const at = (lx, ly) => ({ x: item.x + lx * c - ly * sn, y: item.y + lx * sn + ly * c });
    const spots = { e: [idef.w / 2, 0], w: [-idef.w / 2, 0], s: [0, idef.d / 2], n: [0, -idef.d / 2] };
    const hs = px(9);
    for (const side of stretchSides(idef)) {
      const q = at(...spots[side]), horiz = side === "e" || side === "w";
      const cur = (Math.round((item.rot || 0) / 90) % 2 === 0) === horiz ? "ew-resize" : "ns-resize";
      o += `<rect data-k="grip" data-id="${item.id}" data-side="${side}" x="${q.x - hs}" y="${q.y - hs}" width="${hs * 2}" height="${hs * 2}" rx="${px(3)}" transform="rotate(${item.rot || 0} ${q.x} ${q.y})" stroke-width="${px(2.5)}" style="fill:var(--background);stroke:var(--primary-strong);cursor:${cur}"/>`;
    }
    const lab = at(0, -idef.d / 2 - px(30));
    o += dimLabel(lab.x, lab.y, `${fmtM(idef.w)} × ${fmtM(idef.d)}`, s);
  }
  if (wall) {
    o += `<g>${dimLabel((wall.x1 + wall.x2) / 2, (wall.y1 + wall.y2) / 2 - px(24), fmtM(wallLength(wall)), s)}${vertexHandle({ x: wall.x1, y: wall.y1 })}${vertexHandle({ x: wall.x2, y: wall.y2 })}</g>`;
  }

  if (tool === "wall") {
    o += '<g pointer-events="none">';
    for (const v of chain) o += `<circle cx="${v.x}" cy="${v.y}" r="${px(6)}" stroke-width="${px(2)}" style="fill:var(--primary-strong);stroke:var(--background)"/>`;
    if (last && hover && !samePt(last, hover)) {
      o += `<line x1="${last.x}" y1="${last.y}" x2="${hover.x}" y2="${hover.y}" stroke-opacity=".8" stroke-width="${WALL_THICKNESS}" stroke-linecap="round" style="stroke:var(--primary)"/>`;
      o += dimLabel((last.x + hover.x) / 2, (last.y + hover.y) / 2 - px(24), fmtM(Math.hypot(hover.x - last.x, hover.y - last.y)), s);
    }
    if (hover) o += `<circle cx="${hover.x}" cy="${hover.y}" r="${px(hover.onWall ? 9 : 6)}" stroke-width="${px(2.5)}" style="fill:${hover.onWall ? "color-mix(in oklab,var(--primary) 35%,transparent)" : "var(--background)"};stroke:var(--primary-strong)"/>`;
    o += "</g>";
  }
  if (S.placing && S.ghost) {
    const def = itemDef({ kind: S.placing });
    if (def) o += `<g pointer-events="none" opacity=".6" transform="translate(${S.ghost.x} ${S.ghost.y}) rotate(${S.ghost.rot})">${furnitureGlyph(def, true)}</g>`;
  }
  return o + "</g>";
}

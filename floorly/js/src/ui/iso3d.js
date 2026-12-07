import { footprint, itemDef } from "../lib/furniture.js";
import { WALL_HEIGHT, WALL_THICKNESS, floorColor, isEmptyPlan, planBounds } from "../lib/planner.js";

/** Lightweight 3D (dimetric) preview as SVG markup: floors, extruded walls and furniture blocks. */
export function renderIso(plan, angle, fullHeight) {
  if (isEmptyPlan(plan)) return null;
  const b = planBounds(plan);
  const cx = (b.minX + b.maxX) / 2, cy = (b.minY + b.maxY) / 2;
  const rad = (angle * Math.PI) / 180, cos = Math.cos(rad), sin = Math.sin(rad);
  const H = fullHeight ? WALL_HEIGHT : 110;
  const proj = (x, y, z) => {
    const dx = x - cx, dy = y - cy;
    const rx = dx * cos - dy * sin, ry = dx * sin + dy * cos;
    return { sx: rx, sy: ry * 0.55 - z * 0.85, depth: ry };
  };
  const str = (arr) => arr.map((p) => `${p.sx.toFixed(1)},${p.sy.toFixed(1)}`).join(" ");
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const track = (p) => { minX = Math.min(minX, p.sx); maxX = Math.max(maxX, p.sx); minY = Math.min(minY, p.sy); maxY = Math.max(maxY, p.sy); };

  const floors = plan.rooms.map((r) => {
    const c = r.points.map((q) => proj(q.x, q.y, 0));
    c.forEach(track);
    const xs = r.points.map((q) => q.x), ys = r.points.map((q) => q.y);
    const mid = proj((Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, 0);
    return { pts: str(c), depth: mid.depth, fill: floorColor(r.floor), label: r.name, mid, w: Math.max(...xs) - Math.min(...xs) };
  }).sort((a, b) => a.depth - b.depth);

  // Extrude a flat outline into a block; only faces turned to the viewer are kept.
  const prism = (base, h, side, top, z0 = 0) => {
    const c = { x: base.reduce((s, p) => s + p.x, 0) / base.length, y: base.reduce((s, p) => s + p.y, 0) / base.length };
    const faces = [];
    for (let i = 0; i < base.length; i++) {
      const p = base[i], q = base[(i + 1) % base.length];
      const len = Math.hypot(q.x - p.x, q.y - p.y) || 1;
      let nx = (q.y - p.y) / len, ny = -(q.x - p.x) / len;
      if (nx * ((p.x + q.x) / 2 - c.x) + ny * ((p.y + q.y) / 2 - c.y) < 0) { nx = -nx; ny = -ny; }
      if (nx * sin + ny * cos <= 0) continue;
      const lit = nx * cos - ny * sin > 0;
      const quad = [proj(p.x, p.y, z0), proj(q.x, q.y, z0), proj(q.x, q.y, h), proj(p.x, p.y, h)];
      quad.forEach(track);
      faces.push({ pts: str(quad), fill: side, shade: lit ? 0 : 0.12 });
    }
    const t = base.map((p) => proj(p.x, p.y, h));
    t.forEach(track);
    faces.push({ pts: str(t), fill: top, shade: 0 });
    return { depth: proj(c.x, c.y, 0).depth, faces };
  };

  const t = WALL_THICKNESS / 2;
  const solids = [
    ...plan.walls.map((s) => {
      const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1) || 1;
      const ux = (s.x2 - s.x1) / len, uy = (s.y2 - s.y1) / len;
      const p1 = { x: s.x1 - ux * t, y: s.y1 - uy * t }, p2 = { x: s.x2 + ux * t, y: s.y2 + uy * t };
      const base = [
        { x: p1.x - uy * t, y: p1.y + ux * t }, { x: p2.x - uy * t, y: p2.y + ux * t },
        { x: p2.x + uy * t, y: p2.y - ux * t }, { x: p1.x + uy * t, y: p1.y - ux * t },
      ];
      return prism(base, H, "var(--wall-side-a)", "var(--wall-top)");
    }),
    ...plan.furniture.flatMap((f) => {
      const def = itemDef(f);
      if (!def) return [];
      const fp = footprint(def, f.rot);
      const base = [
        { x: f.x - fp.w / 2, y: f.y - fp.h / 2 }, { x: f.x + fp.w / 2, y: f.y - fp.h / 2 },
        { x: f.x + fp.w / 2, y: f.y + fp.h / 2 }, { x: f.x - fp.w / 2, y: f.y + fp.h / 2 },
      ];
      const tone = `var(--furn-${def.tone})`;
      const z = def.z || 0, block = prism(base, z + Math.min(def.h, Math.max(8, H - 5 - z)), tone, tone, z);
      return [["rug", "ground", "stones", "pool"].includes(def.shape) ? { ...block, depth: -Infinity } : block]; // flat things: paint first
    }),
  ].sort((a, b) => a.depth - b.depth);

  const pad = 80;
  const vb = `${minX - pad} ${minY - pad} ${maxX - minX + pad * 2} ${maxY - minY + pad * 2}`;
  let g = floors.map((f) => `<polygon points="${f.pts}" style="fill:${f.fill};stroke:var(--wall-edge)" stroke-width="1"/>`).join("");
  g += floors.filter((f) => f.w > 160).map((f) => `<text x="${f.mid.sx}" y="${f.mid.sy}" text-anchor="middle" font-size="22" font-weight="600" style="fill:var(--foreground)" opacity=".45">${f.label.replace(/[<&]/g, "")}</text>`).join("");
  g += solids.map((s) => s.faces.map((f) => `<polygon points="${f.pts}" style="fill:${f.fill};stroke:var(--wall-edge)" stroke-width=".8" stroke-linejoin="round"/>${f.shade > 0 ? `<polygon points="${f.pts}" style="fill:var(--foreground)" opacity="${f.shade}"/>` : ""}`).join("")).join("");
  return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-label="3D preview of the floor plan">${g}</svg>`;
}

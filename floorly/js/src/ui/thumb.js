import { floorColor, planBounds } from "../lib/planner.js";

/** Small static drawing of a floor plan (SVG markup), used for template cards. */
export function templateThumb(plan) {
  const b = planBounds(plan) ?? { minX: 0, minY: 0, maxX: 100, maxY: 100 };
  const pad = 40;
  const vb = `${b.minX - pad} ${b.minY - pad} ${b.maxX - b.minX + pad * 2} ${b.maxY - b.minY + pad * 2}`;
  const rooms = plan.rooms.map((r) => `<polygon points="${r.points.map((p) => `${p.x},${p.y}`).join(" ")}" style="fill:${floorColor(r.floor)}"/>`).join("");
  const walls = plan.walls.map((w) => `<line x1="${w.x1}" y1="${w.y1}" x2="${w.x2}" y2="${w.y2}" style="stroke:var(--wall)" stroke-width="14" stroke-linecap="square"/>`).join("");
  const open = plan.openings.map((o) => `<g transform="translate(${o.x} ${o.y}) rotate(${o.rot})"><rect x="${-o.w / 2}" y="-9" width="${o.w}" height="18" style="fill:${o.type === "window" ? "var(--window-glass)" : "var(--background)"}"/></g>`).join("");
  return `<svg viewBox="${vb}" class="thumb" aria-hidden="true">${rooms}${walls}${open}</svg>`;
}

// Levels (Floor 1, Floor 2 …, Rooftop), the bungalow lot (Tanah Lot Banglo) and the roof.
// Pure helpers only: the editor keeps the state.
import { WALL_THICKNESS, emptyPlan, isEmptyPlan, planBounds, pointInPolygon, uid, withWalls } from "./planner.js";

/* ---------- levels ---------- */
export const MAX_FLOORS = 4;
export const LEVEL_H = 280; // cm from one floor to the next (260 cm walls + 20 cm slab)
export const RAIL_H = 110;  // cm, rooftop railing / parapet
export const ROOF_STYLES = [
  { key: "hip", label: "Hip", note: "Common on Malaysian bungalows" },
  { key: "gable", label: "Gable", note: "Common on Malaysian bungalows" },
  { key: "flat", label: "Flat", note: "Modern bungalow" },
  { key: "none", label: "None", note: "No roof" },
];

export const newLevel = (kind, name, plan = emptyPlan()) => ({ id: uid("lvl"), kind, name, plan });

/** Floors are named Floor 1, Floor 2 …; the rooftop is always last. */
export function renameLevels(levels) {
  let n = 0;
  return levels.map((l) => (l.kind === "rooftop" ? { ...l, name: "Rooftop" } : { ...l, name: `Floor ${++n}` }));
}
export const floorCount = (levels) => levels.filter((l) => l.kind !== "rooftop").length;
export const hasRooftop = (levels) => levels.some((l) => l.kind === "rooftop");

/** Walls on the outside of the house (a room on one side only). */
export function outerWalls(plan) {
  const out = [];
  for (const w of plan.walls) {
    const L = Math.hypot(w.x2 - w.x1, w.y2 - w.y1) || 1;
    const nx = -(w.y2 - w.y1) / L, ny = (w.x2 - w.x1) / L, mx = (w.x1 + w.x2) / 2, my = (w.y1 + w.y2) / 2, d = WALL_THICKNESS;
    const a = plan.rooms.some((r) => pointInPolygon({ x: mx + nx * d, y: my + ny * d }, r.points));
    const b = plan.rooms.some((r) => pointInPolygon({ x: mx - nx * d, y: my - ny * d }, r.points));
    if (a !== b) out.push({ id: uid("wall"), x1: w.x1, y1: w.y1, x2: w.x2, y2: w.y2 });
  }
  return out;
}

/** A new level that starts with the outline of the level below (one open room / deck). */
export function levelFromBelow(below, kind) {
  const walls = below ? outerWalls(below) : [];
  if (!walls.length) return emptyPlan();
  const p = withWalls(emptyPlan(), walls);
  const rooftop = kind === "rooftop";
  return { ...p, rooms: p.rooms.map((r, i) => ({ ...r, name: rooftop ? (i ? `Terrace ${i + 1}` : "Rooftop Terrace") : (i ? `Room ${i + 1}` : "Living Area"), floor: rooftop ? "deck" : "wood" })) };
}

export const hasStairs = (plan) => plan.furniture.some((f) => /^stairs/.test(f.kind));

/** A spot for straight stairs (100 × 300 cm) inside the biggest room, away from walls. */
export function stairsSpot(plan) {
  const rooms = [...plan.rooms].sort((a, b) => area(b.points) - area(a.points));
  for (const r of rooms) {
    const xs = r.points.map((q) => q.x), ys = r.points.map((q) => q.y);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    if (x1 - x0 < 160 || y1 - y0 < 360) continue;
    const c = { x: x1 - 70, y: (y0 + y1) / 2 };
    if (pointInPolygon(c, r.points)) return { x: c.x, y: c.y, rot: 0 };
  }
  return null;
}
const area = (pts) => { let s = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a.x * b.y - b.x * a.y; } return Math.abs(s / 2); };

/** Move everything in a plan. */
export function translatePlan(p, dx, dy) {
  if (!dx && !dy) return p;
  return {
    ...p,
    walls: p.walls.map((w) => ({ ...w, x1: w.x1 + dx, y1: w.y1 + dy, x2: w.x2 + dx, y2: w.y2 + dy })),
    rooms: p.rooms.map((r) => ({ ...r, points: r.points.map((q) => ({ x: q.x + dx, y: q.y + dy })) })),
    openings: p.openings.map((o) => ({ ...o, x: o.x + dx, y: o.y + dy })),
    furniture: p.furniture.map((f) => ({ ...f, x: f.x + dx, y: f.y + dy })),
    measures: (p.measures ?? []).map((m) => ({ ...m, x1: m.x1 + dx, y1: m.y1 + dy, x2: m.x2 + dx, y2: m.y2 + dy })),
  };
}

/* ---------- the bungalow lot ---------- */
export const FT = 30.48; // cm per foot
export const SQFT_PER_M2 = 10.7639;
export const LOT_PRESETS = [
  { key: "compact", label: "Compact Banglo Lot", wFt: 50, lFt: 80 },
  { key: "standard", label: "Standard Banglo Lot", wFt: 50, lFt: 100 },
  { key: "medium", label: "Medium Banglo Lot", wFt: 60, lFt: 100 },
  { key: "spacious", label: "Spacious Banglo Lot", wFt: 75, lFt: 100 },
  { key: "large", label: "Large Banglo Lot", wFt: 100, lFt: 100 },
];
export const fmtNum = (n) => Math.round(n).toLocaleString("en-MY");
export const lotSqft = (lot) => lot.wFt * lot.lFt;
export const lotSize = (lot) => `${fmtNum(lot.wFt)}' × ${fmtNum(lot.lFt)}' (${fmtNum(lotSqft(lot))} sq ft)`;
export const lotName = (lot) => (lot.key === "custom" ? "Custom owner lot" : LOT_PRESETS.find((p) => p.key === lot.key)?.label || "Banglo lot");
/** Lot rectangle in plan units (cm), with its corner at 0,0. */
export const lotRect = (lot) => ({ x: 0, y: 0, w: Math.round(lot.wFt * FT), h: Math.round(lot.lFt * FT) });

/** Everything drawn on all levels, in cm. */
export function levelsBounds(levels) {
  let b = null;
  for (const l of levels) {
    const p = planBounds(l.plan);
    if (!p) continue;
    // furniture centres are in planBounds; widen a little for their footprint
    b = b ? { minX: Math.min(b.minX, p.minX), minY: Math.min(b.minY, p.minY), maxX: Math.max(b.maxX, p.maxX), maxY: Math.max(b.maxY, p.maxY) } : { ...p };
  }
  return b;
}

/** Does a box (cm) sit inside the lot? */
export const boxInLot = (b, r) => !b || (b.minX >= r.x - 0.5 && b.minY >= r.y - 0.5 && b.maxX <= r.x + r.w + 0.5 && b.maxY <= r.y + r.h + 0.5);

/** Footprint of one furniture item (cm), allowing for rotation. */
export function itemBox(f, def) {
  const turned = Math.round((f.rot || 0) / 90) % 2 !== 0, hw = (turned ? def.d : def.w) / 2, hd = (turned ? def.w : def.d) / 2;
  return { minX: f.x - hw, minY: f.y - hd, maxX: f.x + hw, maxY: f.y + hd };
}

/** Full extent of a plan including furniture footprints. */
export function planExtent(p, itemDef) {
  let b = planBounds(p);
  if (!b) return null;
  for (const f of p.furniture) {
    const def = itemDef(f);
    if (!def) continue;
    const ib = itemBox(f, def);
    b = { minX: Math.min(b.minX, ib.minX), minY: Math.min(b.minY, ib.minY), maxX: Math.max(b.maxX, ib.maxX), maxY: Math.max(b.maxY, ib.maxY) };
  }
  return b;
}

export const anyContent = (levels) => levels.some((l) => !isEmptyPlan(l.plan));

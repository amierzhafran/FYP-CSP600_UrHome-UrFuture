// Floor plan model and pure geometry helpers. All coordinates are in centimetres.
// Walls are the source of truth; rooms are detected from closed wall outlines.
export const WALL_THICKNESS = 15;
export const WALL_HEIGHT = 260;
export const GRID = 10;
export const MIN_ROOM = 50;
export const FLOORS = [
    { key: "wood", label: "Wood" },
    { key: "tile", label: "Tile" },
    { key: "stone", label: "Stone" },
    { key: "carpet", label: "Carpet" },
    { key: "deck", label: "Deck" },
    { key: "grass", label: "Grass" },
];
/** Names handed out, in order, to newly detected rooms. */
export const ROOM_NAMES = [
    "Living Room",
    "Bedroom",
    "Kitchen",
    "Bathroom",
    "Dining Room",
    "Office",
    "Hallway",
    "Guest Room",
    "Kids Room",
    "Laundry",
    "Closet",
    "Storage",
];
export const floorColor = (f) => `var(--floor-${f})`;
export const emptyPlan = () => ({ walls: [], rooms: [], openings: [], furniture: [] });
export const isEmptyPlan = (p) => p.walls.length === 0 && p.openings.length === 0 && p.furniture.length === 0;
let counter = 0;
export const uid = (prefix = "id") => `${prefix}_${Date.now().toString(36)}${(counter++).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export const snap = (v, step = GRID) => Math.round(v / step) * step;
const r1 = (v) => Math.round(v * 10) / 10;
const key = (p) => `${r1(p.x)},${r1(p.y)}`;
export const samePt = (a, b, eps = 0.5) => Math.abs(a.x - b.x) <= eps && Math.abs(a.y - b.y) <= eps;
/* ---------- measurements ---------- */
export function signedArea(pts) {
    let s = 0;
    for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        s += a.x * b.y - b.x * a.y;
    }
    return s / 2;
}
/** Area of a room in square metres, rounded to 0.1. */
export const roomArea = (r) => Math.round(Math.abs(signedArea(r.points)) / 1000) / 10;
export const totalArea = (p) => Math.round(p.rooms.reduce((sum, r) => sum + Math.abs(signedArea(r.points)) / 10000, 0) * 10) / 10;
export const wallLength = (w) => Math.hypot(w.x2 - w.x1, w.y2 - w.y1);
/** Format centimetres as metres, e.g. 450 -> "4.5 m". */
export const fmtM = (cm) => `${Math.round(cm / 10) / 10} m`;
/** Rectangle from two corner points, snapped to the grid. */
export function rectFromPoints(ax, ay, bx, by, step = GRID) {
    const x1 = snap(Math.min(ax, bx), step);
    const y1 = snap(Math.min(ay, by), step);
    const x2 = snap(Math.max(ax, bx), step);
    const y2 = snap(Math.max(ay, by), step);
    return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
}
export function rectWalls(x, y, w, h) {
    return [
        { id: uid("wall"), x1: x, y1: y, x2: x + w, y2: y },
        { id: uid("wall"), x1: x + w, y1: y, x2: x + w, y2: y + h },
        { id: uid("wall"), x1: x + w, y1: y + h, x2: x, y2: y + h },
        { id: uid("wall"), x1: x, y1: y + h, x2: x, y2: y },
    ];
}
/** Lock the next wall point to horizontal/vertical when it is close to an axis. */
export function straighten(from, to) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    if (Math.abs(dy) < Math.abs(dx) * 0.2)
        return { x: snap(to.x), y: from.y };
    if (Math.abs(dx) < Math.abs(dy) * 0.2)
        return { x: from.x, y: snap(to.y) };
    return { x: snap(to.x), y: snap(to.y) };
}
/* ---------- point / segment helpers ---------- */
export function closestOnSegment(p, a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len2 = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2));
    const q = { x: a.x + t * dx, y: a.y + t * dy };
    return { pt: q, t, dist: Math.hypot(p.x - q.x, p.y - q.y) };
}
export function pointInPolygon(p, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const a = poly[i];
        const b = poly[j];
        if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x)
            inside = !inside;
    }
    return inside;
}
/** A point guaranteed to be inside the polygon (centroid when possible). */
export function interiorPoint(poly) {
    const A = signedArea(poly);
    if (Math.abs(A) > 1e-6) {
        let cx = 0;
        let cy = 0;
        for (let i = 0; i < poly.length; i++) {
            const a = poly[i];
            const b = poly[(i + 1) % poly.length];
            const f = a.x * b.y - b.x * a.y;
            cx += (a.x + b.x) * f;
            cy += (a.y + b.y) * f;
        }
        const c = { x: cx / (6 * A), y: cy / (6 * A) };
        if (pointInPolygon(c, poly))
            return c;
    }
    // Scanline fallback for concave shapes (e.g. L-shaped rooms).
    const ys = poly.map((p) => p.y);
    const y = (Math.min(...ys) + Math.max(...ys)) / 2 + 0.37;
    const xs = [];
    for (let i = 0; i < poly.length; i++) {
        const a = poly[i];
        const b = poly[(i + 1) % poly.length];
        if (a.y > y !== b.y > y)
            xs.push(a.x + ((y - a.y) * (b.x - a.x)) / (b.y - a.y));
    }
    xs.sort((m, n) => m - n);
    return { x: ((xs[0] ?? 0) + (xs[1] ?? 0)) / 2, y };
}
function segIntersection(a, b, c, d) {
    const den = (b.x - a.x) * (d.y - c.y) - (b.y - a.y) * (d.x - c.x);
    if (Math.abs(den) < 1e-9)
        return null;
    const t = ((c.x - a.x) * (d.y - c.y) - (c.y - a.y) * (d.x - c.x)) / den;
    const u = ((c.x - a.x) * (b.y - a.y) - (c.y - a.y) * (b.x - a.x)) / den;
    if (t <= 1e-6 || t >= 1 - 1e-6 || u <= 1e-6 || u >= 1 - 1e-6)
        return null;
    return { x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) };
}
/**
 * Split walls wherever another wall ends on them or crosses them, and drop
 * duplicates. Unchanged walls keep their ids.
 */
export function normalizeWalls(walls) {
    const segs = walls.filter((w) => wallLength(w) > 0.5);
    const cuts = segs.map(() => []);
    for (let i = 0; i < segs.length; i++) {
        const a = { x: segs[i].x1, y: segs[i].y1 };
        const b = { x: segs[i].x2, y: segs[i].y2 };
        for (let j = 0; j < segs.length; j++) {
            if (i === j)
                continue;
            const s = segs[j];
            for (const p of [
                { x: s.x1, y: s.y1 },
                { x: s.x2, y: s.y2 },
            ]) {
                const c = closestOnSegment(p, a, b);
                if (c.dist < 0.5 && c.t > 1e-6 && c.t < 1 - 1e-6)
                    cuts[i].push({ x: r1(p.x), y: r1(p.y) });
            }
            const x = segIntersection(a, b, { x: s.x1, y: s.y1 }, { x: s.x2, y: s.y2 });
            if (x)
                cuts[i].push({ x: r1(x.x), y: r1(x.y) });
        }
    }
    const out = [];
    const seen = new Set();
    segs.forEach((w, i) => {
        const a = { x: w.x1, y: w.y1 };
        const b = { x: w.x2, y: w.y2 };
        const pts = [a, ...cuts[i], b]
            .map((p) => ({ p, t: closestOnSegment(p, a, b).t }))
            .sort((m, n) => m.t - n.t)
            .map((m) => m.p)
            .filter((p, k, arr) => k === 0 || !samePt(p, arr[k - 1]));
        for (let k = 0; k < pts.length - 1; k++) {
            const p = pts[k];
            const q = pts[k + 1];
            const ka = key(p);
            const kb = key(q);
            const id = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`;
            if (seen.has(id))
                continue;
            seen.add(id);
            out.push({ id: pts.length === 2 ? w.id : uid("wall"), x1: p.x, y1: p.y, x2: q.x, y2: q.y });
        }
    });
    return out;
}
/** Find the enclosed areas (faces) formed by a set of walls. */
export function detectFaces(walls) {
    const segs = normalizeWalls(walls);
    const pts = new Map();
    const adj = new Map();
    const link = (a, b) => {
        const ka = key(a);
        const kb = key(b);
        if (ka === kb)
            return;
        pts.set(ka, a);
        pts.set(kb, b);
        if (!adj.has(ka))
            adj.set(ka, new Set());
        if (!adj.has(kb))
            adj.set(kb, new Set());
        adj.get(ka).add(kb);
        adj.get(kb).add(ka);
    };
    for (const s of segs)
        link({ x: s.x1, y: s.y1 }, { x: s.x2, y: s.y2 });
    // Remove dangling wall stubs; they never enclose anything.
    let pruned = true;
    while (pruned) {
        pruned = false;
        for (const [k, set] of adj) {
            if (set.size <= 1) {
                for (const n of set)
                    adj.get(n)?.delete(k);
                adj.delete(k);
                pruned = true;
            }
        }
    }
    const sorted = new Map();
    for (const [k, set] of adj) {
        const p = pts.get(k);
        sorted.set(k, [...set].sort((m, n) => {
            const pm = pts.get(m);
            const pn = pts.get(n);
            return Math.atan2(pm.y - p.y, pm.x - p.x) - Math.atan2(pn.y - p.y, pn.x - p.x);
        }));
    }
    const used = new Set();
    const faces = [];
    for (const [u, ns] of sorted) {
        for (const v of ns) {
            if (used.has(`${u}>${v}`))
                continue;
            const face = [];
            let a = u;
            let b = v;
            let guard = 0;
            while (!used.has(`${a}>${b}`) && guard++ < 10000) {
                used.add(`${a}>${b}`);
                face.push(a);
                const around = sorted.get(b);
                const idx = around.indexOf(a);
                const next = around[(idx - 1 + around.length) % around.length];
                a = b;
                b = next;
            }
            const poly = face.map((k) => pts.get(k));
            if (poly.length >= 3)
                faces.push(poly);
        }
    }
    // With this turning rule, enclosed rooms come out with positive area and the
    // outer boundary of each wall group with negative area.
    return faces.filter((f) => signedArea(f) > 1);
}
/**
 * Re-detect rooms after the walls change, keeping names and floors of rooms
 * that still exist. When a room is split, the biggest part keeps its name.
 */
export function syncRooms(walls, prev) {
    const faces = detectFaces(walls)
        .map((points) => ({ points, area: Math.abs(signedArea(points)), ip: interiorPoint(points) }))
        .sort((a, b) => b.area - a.area);
    const claimed = new Set();
    const result = [];
    const pending = [];
    for (const f of faces) {
        const parent = prev
            .filter((r) => pointInPolygon(f.ip, r.points))
            .sort((a, b) => Math.abs(signedArea(a.points)) - Math.abs(signedArea(b.points)))[0];
        if (parent && !claimed.has(parent.id)) {
            claimed.add(parent.id);
            result.push({ ...parent, points: f.points });
        }
        else {
            pending.push({ points: f.points, floor: parent?.floor ?? "wood" });
        }
    }
    for (const p of pending) {
        const used = new Set(result.map((r) => r.name));
        const name = ROOM_NAMES.find((n) => !used.has(n)) ?? `Room ${result.length + 1}`;
        result.push({ id: uid("room"), points: p.points, name, floor: p.floor });
    }
    return result;
}
/** Apply new walls to a plan: normalise them and refresh the rooms. */
export function withWalls(plan, walls) {
    const norm = normalizeWalls(walls);
    return { ...plan, walls: norm, rooms: syncRooms(norm, plan.rooms) };
}
/* ---------- snapping ---------- */
export function vertices(walls) {
    const m = new Map();
    for (const w of walls) {
        m.set(key({ x: w.x1, y: w.y1 }), { x: w.x1, y: w.y1 });
        m.set(key({ x: w.x2, y: w.y2 }), { x: w.x2, y: w.y2 });
    }
    return [...m.values()];
}
/** Snap to a wall corner, then onto a wall, then to the grid. */
export function snapPoint(p, walls, threshold) {
    let best = null;
    let bd = threshold;
    for (const v of vertices(walls)) {
        const d = Math.hypot(v.x - p.x, v.y - p.y);
        if (d <= bd) {
            best = v;
            bd = d;
        }
    }
    if (best)
        return { ...best, onWall: true };
    for (const w of walls) {
        const c = closestOnSegment(p, { x: w.x1, y: w.y1 }, { x: w.x2, y: w.y2 });
        if (c.dist <= bd) {
            bd = c.dist;
            const horizontal = Math.abs(w.y1 - w.y2) < 0.5;
            const vertical = Math.abs(w.x1 - w.x2) < 0.5;
            best = horizontal ? { x: snap(c.pt.x), y: w.y1 } : vertical ? { x: w.x1, y: snap(c.pt.y) } : c.pt;
        }
    }
    if (best)
        return { ...best, onWall: true };
    return { x: snap(p.x), y: snap(p.y), onWall: false };
}
/** Snap a door/window onto the nearest wall and turn it to match. */
export function snapOpening(walls, x, y, maxDist = 40) {
    let best = null;
    for (const w of walls) {
        const c = closestOnSegment({ x, y }, { x: w.x1, y: w.y1 }, { x: w.x2, y: w.y2 });
        if (c.dist <= maxDist && (!best || c.dist < best.d)) {
            const horizontal = Math.abs(w.y1 - w.y2) < 0.5;
            const vertical = Math.abs(w.x1 - w.x2) < 0.5;
            const pt = horizontal ? { x: snap(c.pt.x), y: w.y1 } : vertical ? { x: w.x1, y: snap(c.pt.y) } : c.pt;
            const rot = Math.round((Math.atan2(w.y2 - w.y1, w.x2 - w.x1) * 180) / Math.PI);
            best = { ...pt, rot: ((rot % 180) + 180) % 180, d: c.dist };
        }
    }
    if (!best)
        return null;
    return { x: best.x, y: best.y, rot: best.rot };
}
/** Move every wall end that sits on `from` to `to` (drags a corner). */
export function moveVertex(walls, from, to) {
    return walls.map((w) => {
        let n = w;
        if (samePt({ x: w.x1, y: w.y1 }, from))
            n = { ...n, x1: to.x, y1: to.y };
        if (samePt({ x: w.x2, y: w.y2 }, from))
            n = { ...n, x2: to.x, y2: to.y };
        return n;
    });
}
/** Remove a room by deleting the walls that only it uses, plus its furniture. */
export function removeRoom(plan, roomId) {
    const room = plan.rooms.find((r) => r.id === roomId);
    if (!room)
        return plan;
    const others = plan.rooms.filter((r) => r.id !== roomId);
    const onBoundary = (p, poly) => poly.some((a, i) => closestOnSegment(p, a, poly[(i + 1) % poly.length]).dist < 0.5);
    const walls = plan.walls.filter((w) => {
        const mid = { x: (w.x1 + w.x2) / 2, y: (w.y1 + w.y2) / 2 };
        return !(onBoundary(mid, room.points) && !others.some((o) => onBoundary(mid, o.points)));
    });
    const furniture = plan.furniture.filter((f) => !pointInPolygon(f, room.points));
    return withWalls({ ...plan, rooms: others, furniture }, walls);
}
export function planBounds(p) {
    const xs = [];
    const ys = [];
    for (const w of p.walls)
        xs.push(w.x1, w.x2), ys.push(w.y1, w.y2);
    for (const o of p.openings)
        xs.push(o.x), ys.push(o.y);
    for (const f of p.furniture)
        xs.push(f.x), ys.push(f.y);
    if (!xs.length)
        return null;
    return { minX: Math.min(...xs), minY: Math.min(...ys), maxX: Math.max(...xs), maxY: Math.max(...ys) };
}
/** Deep copy with fresh ids, so a template can be loaded more than once. */
export function clonePlan(p) {
    return {
        walls: p.walls.map((w) => ({ ...w, id: uid("wall") })),
        rooms: p.rooms.map((r) => ({ ...r, points: r.points.map((q) => ({ ...q })), id: uid("room") })),
        openings: p.openings.map((o) => ({ ...o, id: uid(o.type) })),
        furniture: p.furniture.map((f) => ({ ...f, id: uid("item") })),
        measures: (p.measures ?? []).map((m) => ({ ...m, id: uid("ruler") })),
    };
}
/** Build a plan from named rectangles (used by templates and room shapes). */
export function planFromRects(rects, openings = [], extraWalls = []) {
    return addRects(emptyPlan(), rects, openings, extraWalls);
}
/** Add named rectangular rooms to an existing plan. */
export function addRects(plan, rects, openings = [], extraWalls = []) {
    const seeds = rects.map((r) => ({
        id: uid("room"),
        name: r.name,
        floor: r.floor,
        points: [
            { x: r.x, y: r.y },
            { x: r.x + r.w, y: r.y },
            { x: r.x + r.w, y: r.y + r.h },
            { x: r.x, y: r.y + r.h },
        ],
    }));
    const walls = normalizeWalls([...plan.walls, ...rects.flatMap((r) => rectWalls(r.x, r.y, r.w, r.h)), ...extraWalls]);
    // New seeds go first so a seed wins over an older room it sits inside.
    return {
        ...plan,
        walls,
        rooms: syncRooms(walls, [...seeds, ...plan.rooms]),
        openings: [...plan.openings, ...openings],
    };
}
/** Upgrade a project saved by an older version (rect rooms) to the wall model. */
export function migratePlan(raw) {
    if (!raw || typeof raw !== "object")
        return null;
    const p = raw;
    if (!Array.isArray(p.walls) || !Array.isArray(p.rooms))
        return null;
    const first = p.rooms[0];
    if (first && !("points" in first))
        return null;
    return {
        walls: p.walls,
        rooms: p.rooms,
        openings: Array.isArray(p.openings) ? p.openings : [],
        furniture: Array.isArray(p.furniture) ? p.furniture : [],
        measures: Array.isArray(p.measures) ? p.measures : [],
    };
}

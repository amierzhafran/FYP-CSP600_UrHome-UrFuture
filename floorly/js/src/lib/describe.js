// "Describe a room" builder: turns a picked room type, size and furniture list
// into walls, a door, a window and arranged furniture. No AI — plain rules.
import { FURNITURE_BY_KIND, footprint } from "./furniture.js";
import { WALL_THICKNESS, addRects, planBounds, snap, uid, } from "./planner.js";
export const ROOM_TYPES = [
    {
        type: "living",
        label: "Living Room",
        width: 500,
        length: 420,
        floor: "wood",
        items: [
            { kind: "sofa", count: 1, max: 2 },
            { kind: "tvStand", count: 1, max: 1 },
            { kind: "coffeeTable", count: 1, max: 1 },
            { kind: "rug", count: 1, max: 1 },
            { kind: "armchair", count: 1, max: 2 },
            { kind: "bookshelf", count: 0, max: 2 },
            { kind: "plant", count: 1, max: 4 },
        ],
    },
    {
        type: "bedroom",
        label: "Bedroom",
        width: 400,
        length: 400,
        floor: "carpet",
        items: [
            { kind: "doubleBed", count: 1, max: 1 },
            { kind: "singleBed", count: 0, max: 2 },
            { kind: "nightstand", count: 2, max: 2 },
            { kind: "wardrobe", count: 1, max: 2 },
            { kind: "desk", count: 0, max: 1 },
            { kind: "officeChair", count: 0, max: 1 },
            { kind: "rug", count: 0, max: 1 },
            { kind: "plant", count: 0, max: 3 },
        ],
    },
    {
        type: "kitchen",
        label: "Kitchen",
        width: 420,
        length: 360,
        floor: "tile",
        items: [
            { kind: "counter", count: 1, max: 2 },
            { kind: "stove", count: 1, max: 1 },
            { kind: "fridge", count: 1, max: 1 },
            { kind: "island", count: 0, max: 1 },
            { kind: "diningTable", count: 0, max: 1 },
            { kind: "diningChair", count: 0, max: 6 },
            { kind: "plant", count: 0, max: 2 },
        ],
    },
    {
        type: "bathroom",
        label: "Bathroom",
        width: 280,
        length: 250,
        floor: "tile",
        items: [
            { kind: "toilet", count: 1, max: 1 },
            { kind: "sink", count: 1, max: 2 },
            { kind: "bathtub", count: 1, max: 1 },
            { kind: "shower", count: 0, max: 1 },
            { kind: "plant", count: 0, max: 1 },
        ],
    },
    {
        type: "dining",
        label: "Dining Room",
        width: 420,
        length: 360,
        floor: "wood",
        items: [
            { kind: "diningTable", count: 1, max: 1 },
            { kind: "diningChair", count: 6, max: 8 },
            { kind: "rug", count: 0, max: 1 },
            { kind: "bookshelf", count: 0, max: 2 },
            { kind: "plant", count: 2, max: 4 },
        ],
    },
    {
        type: "office",
        label: "Office",
        width: 360,
        length: 320,
        floor: "wood",
        items: [
            { kind: "desk", count: 1, max: 2 },
            { kind: "officeChair", count: 1, max: 2 },
            { kind: "bookshelf", count: 1, max: 3 },
            { kind: "armchair", count: 0, max: 1 },
            { kind: "plant", count: 1, max: 3 },
        ],
    },
];
export const MIN_SIDE = 150;
export const MAX_SIDE = 1500;
export function defaultBrief(type) {
    const def = ROOM_TYPES.find((t) => t.type === type);
    return {
        type,
        name: def.label,
        width: def.width,
        length: def.length,
        floor: def.floor,
        items: Object.fromEntries(def.items.map((i) => [i.kind, i.count])),
        door: true,
        window: true,
    };
}
const overlaps = (a, b) => a.x - a.w / 2 < b.x + b.w / 2 && a.x + a.w / 2 > b.x - b.w / 2 && a.y - a.h / 2 < b.y + b.h / 2 && a.y + a.h / 2 > b.y - b.h / 2;
const SIDE_ROT = { top: 0, right: 90, bottom: 180, left: 270 };
/** Direction an item faces (its front) for a rotation. */
const front = (rot) => {
    const r = ((rot % 360) + 360) % 360;
    return r === 0 ? { x: 0, y: 1 } : r === 90 ? { x: -1, y: 0 } : r === 180 ? { x: 0, y: -1 } : { x: 1, y: 0 };
};
/**
 * Arrange furniture inside a rectangular room interior.
 * Returns placed items and the labels of items that did not fit.
 */
export function arrangeFurniture(room, items, blocked = []) {
    const inset = WALL_THICKNESS / 2 + 2;
    const ix0 = room.x + inset;
    const iy0 = room.y + inset;
    const ix1 = room.x + room.w - inset;
    const iy1 = room.y + room.h - inset;
    const placed = [];
    const skipped = [];
    const solids = () => [...blocked, ...placed.filter((p) => p.def.shape !== "rug").map((p) => p.box)];
    const fits = (b, def) => b.x - b.w / 2 >= ix0 - 0.01 &&
        b.x + b.w / 2 <= ix1 + 0.01 &&
        b.y - b.h / 2 >= iy0 - 0.01 &&
        b.y + b.h / 2 <= iy1 + 0.01 &&
        (def.shape === "rug" || !solids().some((s) => overlaps({ ...b, w: b.w - 0.5, h: b.h - 0.5 }, s)));
    const tryAt = (def, x, y, rot) => {
        const fp = footprint(def, rot);
        const box = { x, y, w: fp.w, h: fp.h };
        if (!fits(box, def))
            return false;
        placed.push({ id: uid("item"), kind: def.kind, x, y, rot, box, def });
        return true;
    };
    const along = (from, to, size, centered) => {
        const out = [];
        for (let c = from + size / 2; c <= to - size / 2 + 0.01; c += 10)
            out.push(c);
        if (centered) {
            const mid = (from + to) / 2;
            out.push(mid);
            out.sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid));
        }
        return out;
    };
    const onWall = (def, sides, centered) => {
        for (const side of sides) {
            const rot = SIDE_ROT[side];
            const fp = footprint(def, rot);
            if (side === "top" || side === "bottom") {
                const y = side === "top" ? iy0 + fp.h / 2 : iy1 - fp.h / 2;
                for (const x of along(ix0, ix1, fp.w, centered))
                    if (tryAt(def, x, y, rot))
                        return true;
            }
            else {
                const x = side === "left" ? ix0 + fp.w / 2 : ix1 - fp.w / 2;
                for (const y of along(iy0, iy1, fp.h, centered))
                    if (tryAt(def, x, y, rot))
                        return true;
            }
        }
        return false;
    };
    const free = (def, rot = 0) => {
        const cx = (ix0 + ix1) / 2;
        const cy = (iy0 + iy1) / 2;
        const spots = [];
        for (let y = iy0; y <= iy1; y += 10)
            for (let x = ix0; x <= ix1; x += 10)
                spots.push({ x, y });
        spots.sort((a, b) => Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy));
        if (tryAt(def, cx, cy, rot))
            return true;
        for (const s of spots)
            if (tryAt(def, s.x, s.y, rot))
                return true;
        return false;
    };
    const find = (kind) => placed.find((p) => p.kind === kind);
    const findAny = (...kinds) => placed.find((p) => kinds.includes(p.kind));
    // Big anchors first, then items that relate to them.
    const ORDER = [
        "doubleBed",
        "singleBed",
        "sofa",
        "counter",
        "stove",
        "fridge",
        "bathtub",
        "shower",
        "toilet",
        "sink",
        "wardrobe",
        "desk",
        "tvStand",
        "diningTable",
        "island",
        "coffeeTable",
        "rug",
        "nightstand",
        "officeChair",
        "diningChair",
        "armchair",
        "bookshelf",
        "plant",
    ];
    const queue = Object.entries(items)
        .filter(([k, n]) => n > 0 && FURNITURE_BY_KIND[k])
        .sort(([a], [b]) => ORDER.indexOf(a) - ORDER.indexOf(b))
        .flatMap(([k, n]) => Array.from({ length: n }, () => k));
    for (const kind of queue) {
        const def = FURNITURE_BY_KIND[kind];
        let ok = false;
        if (kind === "tvStand") {
            // Face the sofa from the opposite wall when there is one.
            const sofa = find("sofa");
            const opposite = { 0: "bottom", 90: "left", 180: "top", 270: "right" };
            ok = sofa ? onWall(def, [opposite[sofa.rot]], true) : false;
        }
        else if (kind === "coffeeTable") {
            const sofa = find("sofa");
            if (sofa) {
                const f = front(sofa.rot);
                const sd = sofa.def.d;
                const off = sd / 2 + 45 + def.d / 2;
                ok = tryAt(def, sofa.x + f.x * off, sofa.y + f.y * off, sofa.rot);
            }
        }
        else if (kind === "rug") {
            const anchor = findAny("coffeeTable", "diningTable", "doubleBed", "singleBed");
            if (anchor)
                ok = tryAt(def, anchor.x, anchor.y, anchor.def.shape === "bed" ? anchor.rot + 90 : anchor.rot);
        }
        else if (kind === "nightstand") {
            const bed = findAny("doubleBed", "singleBed");
            if (bed) {
                const side = { x: -front(bed.rot).y, y: front(bed.rot).x };
                const back = { x: -front(bed.rot).x, y: -front(bed.rot).y };
                const along = bed.def.w / 2 + def.w / 2 + 2;
                const toBack = bed.def.d / 2 - def.d / 2;
                for (const s of [1, -1]) {
                    if (tryAt(def, bed.x + side.x * along * s + back.x * toBack, bed.y + side.y * along * s + back.y * toBack, bed.rot)) {
                        ok = true;
                        break;
                    }
                }
            }
        }
        else if (kind === "officeChair") {
            const desk = find("desk");
            if (desk) {
                const f = front(desk.rot);
                const off = desk.def.d / 2 + def.d / 2 - 10;
                ok = tryAt(def, desk.x + f.x * off, desk.y + f.y * off, desk.rot + 180);
            }
        }
        else if (kind === "diningChair") {
            const table = findAny("diningTable", "island");
            if (table) {
                const tw = table.box.w;
                const th = table.box.h;
                const slots = [];
                const per = Math.max(1, Math.floor(tw / 60));
                for (let i = 0; i < per; i++) {
                    const x = table.x - tw / 2 + (tw / per) * (i + 0.5);
                    slots.push({ x, y: table.y - th / 2 - def.d / 2 + 8, rot: 0 });
                    slots.push({ x, y: table.y + th / 2 + def.d / 2 - 8, rot: 180 });
                }
                slots.push({ x: table.x - tw / 2 - def.d / 2 + 8, y: table.y, rot: 270 });
                slots.push({ x: table.x + tw / 2 + def.d / 2 - 8, y: table.y, rot: 90 });
                for (const s of slots)
                    if (tryAt(def, s.x, s.y, s.rot)) {
                        ok = true;
                        break;
                    }
            }
        }
        if (!ok)
            ok = def.place === "wall" ? onWall(def, def.walls ?? ["top"], !!def.centered) : free(def);
        if (!ok)
            skipped.push(def.label);
    }
    return {
        furniture: placed.map(({ id, kind, x, y, rot }) => ({ id, kind, x, y, rot: ((rot % 360) + 360) % 360 })),
        skipped,
    };
}
/** Where to put a new room: next to the existing plan, or at the origin. */
export function freeSpot(plan) {
    const b = planBounds(plan);
    return b ? { x: snap(b.maxX + 150), y: snap(b.minY) } : { x: 0, y: 0 };
}
/** Add the described room to the plan. */
export function buildRoom(plan, brief, spotFor) {
    const w = Math.max(MIN_SIDE, Math.min(MAX_SIDE, snap(brief.width)));
    const h = Math.max(MIN_SIDE, Math.min(MAX_SIDE, snap(brief.length)));
    // spotFor(w, h) lets the editor keep new rooms inside the bungalow lot; null means "no room left".
    const spot = spotFor ? spotFor(w, h) : freeSpot(plan);
    if (!spot) return null;
    const { x, y } = spot;
    const openings = [];
    const blocked = [];
    if (brief.door) {
        const dw = 90;
        const dx = x + Math.min(w / 2, 40 + dw / 2);
        openings.push({ id: uid("door"), type: "door", x: dx, y: y + h, w: dw, rot: 0 });
        // Keep the door swing clear.
        blocked.push({ x: dx, y: y + h - dw / 2, w: dw + 10, h: dw + 10 });
    }
    if (brief.window) {
        openings.push({ id: uid("window"), type: "window", x: x + w / 2, y, w: Math.min(160, w - 60), rot: 0 });
    }
    const name = brief.name.trim() || ROOM_TYPES.find((t) => t.type === brief.type).label;
    const withRoom = addRects(plan, [{ name, x, y, w, h, floor: brief.floor }], openings);
    const { furniture, skipped } = arrangeFurniture({ x, y, w, h }, brief.items, blocked);
    return {
        plan: { ...withRoom, furniture: [...withRoom.furniture, ...furniture] },
        skipped,
        bounds: { x, y, w, h },
    };
}

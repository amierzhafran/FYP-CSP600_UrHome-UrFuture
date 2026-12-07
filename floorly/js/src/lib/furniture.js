const ALL = ["top", "left", "right", "bottom"];
export const FURNITURE = [
    { kind: "sofa", label: "Sofa", w: 220, d: 90, h: 85, shape: "sofa", tone: "fabric", place: "wall", walls: ["bottom", "left", "right", "top"], centered: true },
    { kind: "armchair", label: "Armchair", w: 85, d: 85, h: 85, shape: "sofa", tone: "fabric", place: "wall", walls: ["left", "right", "top"] },
    { kind: "coffeeTable", label: "Coffee table", w: 110, d: 60, h: 45, shape: "table", tone: "wood", place: "free" },
    { kind: "tvStand", label: "TV stand", w: 160, d: 40, h: 55, shape: "box", tone: "dark", place: "wall", walls: ["top", "right", "left"], centered: true },
    { kind: "bookshelf", label: "Bookshelf", w: 100, d: 35, h: 190, shape: "shelf", tone: "wood", place: "wall", walls: ["left", "right", "top", "bottom"] },
    { kind: "rug", label: "Rug", w: 200, d: 140, h: 1, shape: "rug", tone: "rug", place: "free" },
    { kind: "plant", label: "Plant", w: 45, d: 45, h: 120, shape: "plant", tone: "plant", place: "wall", walls: ALL },
    { kind: "doubleBed", label: "Double bed", w: 160, d: 200, h: 55, shape: "bed", tone: "white", place: "wall", walls: ["top", "left", "right"], centered: true },
    { kind: "singleBed", label: "Single bed", w: 90, d: 200, h: 55, shape: "bed", tone: "white", place: "wall", walls: ["top", "left", "right"] },
    { kind: "nightstand", label: "Nightstand", w: 45, d: 40, h: 55, shape: "box", tone: "wood", place: "wall", walls: ALL },
    { kind: "wardrobe", label: "Wardrobe", w: 180, d: 60, h: 210, shape: "shelf", tone: "wood", place: "wall", walls: ["left", "right", "bottom", "top"] },
    { kind: "desk", label: "Desk", w: 140, d: 70, h: 75, shape: "table", tone: "wood", place: "wall", walls: ["right", "left", "top", "bottom"] },
    { kind: "officeChair", label: "Desk chair", w: 55, d: 55, h: 95, shape: "chair", tone: "dark", place: "free" },
    { kind: "diningTable", label: "Dining table", w: 180, d: 90, h: 75, shape: "table", tone: "wood", place: "free" },
    { kind: "diningChair", label: "Dining chair", w: 45, d: 45, h: 90, shape: "chair", tone: "wood", place: "free" },
    { kind: "counter", label: "Kitchen counter", w: 240, d: 60, h: 90, shape: "counter", tone: "white", place: "wall", walls: ["top", "left", "right"] },
    { kind: "fridge", label: "Fridge", w: 70, d: 70, h: 190, shape: "box", tone: "metal", place: "wall", walls: ["top", "left", "right"] },
    { kind: "stove", label: "Stove", w: 60, d: 60, h: 90, shape: "stove", tone: "metal", place: "wall", walls: ["top", "left", "right"] },
    { kind: "island", label: "Kitchen island", w: 180, d: 90, h: 90, shape: "counter", tone: "white", place: "free" },
    { kind: "toilet", label: "Toilet", w: 40, d: 70, h: 75, shape: "toilet", tone: "white", place: "wall", walls: ["left", "right", "top"] },
    { kind: "sink", label: "Sink", w: 60, d: 45, h: 85, shape: "sink", tone: "white", place: "wall", walls: ["top", "left", "right"] },
    { kind: "bathtub", label: "Bathtub", w: 170, d: 75, h: 55, shape: "bath", tone: "white", place: "wall", walls: ["top", "right", "left", "bottom"] },
    { kind: "shower", label: "Shower", w: 90, d: 90, h: 200, shape: "shower", tone: "metal", place: "wall", walls: ALL },
];
export const FURNITURE_BY_KIND = Object.fromEntries(FURNITURE.map((f) => [f.kind, f]));
/** Footprint of an item after rotation. */
export function footprint(def, rot) {
    const turned = Math.round(((rot % 360) + 360) % 360) % 180 === 90;
    return turned ? { w: def.d, h: def.w } : { w: def.w, h: def.d };
}
/** Catalog entry for a placed item, with its size/colour overrides applied. */
export function itemDef(f) {
    const def = FURNITURE_BY_KIND[f.kind];
    if (!def)
        return undefined;
    return { ...def, w: f.w ?? def.w, d: f.d ?? def.d, tone: f.tone ?? def.tone };
}

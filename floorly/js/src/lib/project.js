// Project model: a project has floors (levels), each with its own plan,
// plus editor settings, an optional background image and a snapshot gallery.
// Pure functions only; persistence lives in storage.ts.
import { clonePlan, emptyPlan, migratePlan, uid } from "./planner.js";
export const GRID_STEPS = [1, 2, 5, 10, 20, 50];
export const MAX_FLOORS = 6;
export const MAX_SNAPSHOTS = 12;
export const defaultSettings = () => ({
    showFurniture: true,
    lockWalls: false,
    grid: 10,
    unit: "m",
    wallDims: true,
    roomAreas: true,
    hideWalls3D: false,
    sun: true,
});
export function newProject(name = "My first project", plan = emptyPlan()) {
    const floor = { id: uid("floor"), name: "Floor 1", plan };
    return { id: uid("proj"), name, floors: [floor], activeFloor: floor.id, settings: defaultSettings(), gallery: [], updatedAt: Date.now() };
}
export const activeFloor = (p) => p.floors.find((f) => f.id === p.activeFloor) ?? p.floors[0];
export const setFloorPlan = (p, floorId, plan) => ({
    ...p,
    floors: p.floors.map((f) => (f.id === floorId ? { ...f, plan } : f)),
});
function nextFloorName(p) {
    const used = new Set(p.floors.map((f) => f.name));
    let n = p.floors.length + 1;
    while (used.has(`Floor ${n}`))
        n++;
    return `Floor ${n}`;
}
/** Add an empty floor above the others and switch to it. */
export function addFloor(p) {
    if (p.floors.length >= MAX_FLOORS)
        return p;
    const floor = { id: uid("floor"), name: nextFloorName(p), plan: emptyPlan() };
    return { ...p, floors: [...p.floors, floor], activeFloor: floor.id };
}
/** Copy a floor (walls, rooms, furniture) right after it and switch to the copy. */
export function duplicateFloor(p, floorId) {
    const src = p.floors.find((f) => f.id === floorId);
    if (!src || p.floors.length >= MAX_FLOORS)
        return p;
    const copy = { id: uid("floor"), name: `${src.name} copy`, plan: clonePlan(src.plan) };
    const i = p.floors.indexOf(src);
    return { ...p, floors: [...p.floors.slice(0, i + 1), copy, ...p.floors.slice(i + 1)], activeFloor: copy.id };
}
/** Delete a floor; the last remaining floor can't be deleted. */
export function removeFloor(p, floorId) {
    if (p.floors.length <= 1)
        return p;
    const i = p.floors.findIndex((f) => f.id === floorId);
    if (i < 0)
        return p;
    const floors = p.floors.filter((f) => f.id !== floorId);
    const active = p.activeFloor === floorId ? floors[Math.max(0, i - 1)].id : p.activeFloor;
    return { ...p, floors, activeFloor: active };
}
export function renameFloor(p, floorId, name) {
    return { ...p, floors: p.floors.map((f) => (f.id === floorId ? { ...f, name } : f)) };
}
/** Full copy of a project with fresh ids. */
export function duplicateProject(p) {
    const floors = p.floors.map((f) => ({ ...f, id: uid("floor"), plan: clonePlan(f.plan) }));
    const activeIdx = Math.max(0, p.floors.findIndex((f) => f.id === p.activeFloor));
    return { ...p, id: uid("proj"), name: `${p.name} (copy)`, floors, activeFloor: floors[activeIdx].id, gallery: [...p.gallery], updatedAt: Date.now() };
}
/** Add a snapshot to the front of the gallery, keeping at most MAX_SNAPSHOTS. */
export function addSnapshot(p, src, name) {
    const snap = { id: uid("shot"), name: name || `View ${p.gallery.length + 1}`, src, createdAt: Date.now() };
    return { ...p, gallery: [snap, ...p.gallery].slice(0, MAX_SNAPSHOTS) };
}
/** Read a saved project, also accepting the older single-plan format. */
export function migrateProject(raw) {
    if (!raw || typeof raw !== "object")
        return null;
    const r = raw;
    if (Array.isArray(r.floors)) {
        const floors = r.floors
            .map((f) => {
            const plan = migratePlan(f.plan);
            return plan ? { id: f.id || uid("floor"), name: f.name || "Floor", plan } : null;
        })
            .filter((f) => !!f);
        if (!floors.length)
            return null;
        return {
            id: r.id || uid("proj"),
            name: r.name || "Untitled project",
            floors,
            activeFloor: floors.some((f) => f.id === r.activeFloor) ? r.activeFloor : floors[0].id,
            settings: { ...defaultSettings(), ...(r.settings ?? {}) },
            background: r.background,
            gallery: Array.isArray(r.gallery) ? r.gallery : [],
            updatedAt: typeof r.updatedAt === "number" ? r.updatedAt : Date.now(),
        };
    }
    const plan = migratePlan(r.plan);
    return plan ? newProject(r.name || "My first project", plan) : null;
}

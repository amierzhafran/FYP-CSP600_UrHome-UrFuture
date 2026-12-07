// Browser persistence for projects (localStorage). Call only after hydration.
import { migrateProject } from "./project.js";
const INDEX_KEY = "floorly:projects";
const PROJECT_KEY = (id) => `floorly:project:${id}`;
const LAST_KEY = "floorly:last-project";
const LEGACY_KEY = "floorly:project:v2";
export function listProjects() {
    try {
        const raw = JSON.parse(localStorage.getItem(INDEX_KEY) || "[]");
        return Array.isArray(raw) ? raw.sort((a, b) => b.updatedAt - a.updatedAt) : [];
    }
    catch {
        return [];
    }
}
function writeIndex(list) {
    localStorage.setItem(INDEX_KEY, JSON.stringify(list));
}
export function loadProject(id) {
    try {
        return migrateProject(JSON.parse(localStorage.getItem(PROJECT_KEY(id)) || "null"));
    }
    catch {
        return null;
    }
}
/** Save a project. Returns false when the browser storage is full. */
export function saveProject(p) {
    try {
        localStorage.setItem(PROJECT_KEY(p.id), JSON.stringify(p));
        const list = listProjects().filter((m) => m.id !== p.id);
        writeIndex([{ id: p.id, name: p.name, updatedAt: p.updatedAt }, ...list]);
        localStorage.setItem(LAST_KEY, p.id);
        return true;
    }
    catch {
        return false;
    }
}
export function deleteProject(id) {
    localStorage.removeItem(PROJECT_KEY(id));
    writeIndex(listProjects().filter((m) => m.id !== id));
    if (localStorage.getItem(LAST_KEY) === id)
        localStorage.removeItem(LAST_KEY);
}
/** The project to open on start: the last one used, or the old single-project save. */
export function loadInitialProject() {
    const last = localStorage.getItem(LAST_KEY);
    const fromLast = last ? loadProject(last) : null;
    if (fromLast)
        return fromLast;
    const first = listProjects()[0];
    if (first)
        return loadProject(first.id);
    try {
        const legacy = migrateProject(JSON.parse(localStorage.getItem(LEGACY_KEY) || "null"));
        if (legacy) {
            saveProject(legacy);
            localStorage.removeItem(LEGACY_KEY);
        }
        return legacy;
    }
    catch {
        return null;
    }
}

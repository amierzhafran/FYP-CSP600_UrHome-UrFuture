// Exports: DXF (AutoCAD / ArchiCAD) from plan data, and PNG/JPEG images from an on-screen SVG.
import { itemDef, footprint } from "./furniture.js";
import { interiorPoint } from "./planner.js";
/** Minimal DXF (R12, units cm, y axis flipped so the drawing is not mirrored). */
export function planToDxf(plan) {
    const out = ["0", "SECTION", "2", "HEADER", "9", "$INSUNITS", "70", "5", "0", "ENDSEC", "0", "SECTION", "2", "ENTITIES"];
    const n = (v) => (Math.round(v * 100) / 100).toString();
    const line = (layer, x1, y1, x2, y2) => out.push("0", "LINE", "8", layer, "10", n(x1), "20", n(-y1), "30", "0", "11", n(x2), "21", n(-y2), "31", "0");
    const text = (layer, x, y, h, s) => out.push("0", "TEXT", "8", layer, "10", n(x), "20", n(-y), "30", "0", "40", n(h), "1", s.replace(/[\r\n]/g, " "));
    for (const w of plan.walls)
        line("WALLS", w.x1, w.y1, w.x2, w.y2);
    for (const o of plan.openings) {
        const a = (o.rot * Math.PI) / 180;
        const dx = (Math.cos(a) * o.w) / 2;
        const dy = (Math.sin(a) * o.w) / 2;
        line(o.type === "door" ? "DOORS" : "WINDOWS", o.x - dx, o.y - dy, o.x + dx, o.y + dy);
    }
    for (const f of plan.furniture) {
        const def = itemDef(f);
        if (!def)
            continue;
        const fp = footprint(def, f.rot);
        const x0 = f.x - fp.w / 2;
        const y0 = f.y - fp.h / 2;
        const x1 = f.x + fp.w / 2;
        const y1 = f.y + fp.h / 2;
        line("FURNITURE", x0, y0, x1, y0);
        line("FURNITURE", x1, y0, x1, y1);
        line("FURNITURE", x1, y1, x0, y1);
        line("FURNITURE", x0, y1, x0, y0);
    }
    for (const r of plan.rooms) {
        const c = interiorPoint(r.points);
        text("ROOMS", c.x, c.y, 20, r.name);
    }
    out.push("0", "ENDSEC", "0", "EOF");
    return out.join("\n");
}
export function downloadBlob(data, filename, type = "application/octet-stream") {
    const blob = typeof data === "string" ? new Blob([data], { type }) : data;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function downloadDataUrl(src, filename) {
    const a = document.createElement("a");
    a.href = src;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
}
export const safeFileName = (s) => s.trim().replace(/[^\w\- ]+/g, "").replace(/\s+/g, "-").toLowerCase() || "floor-plan";
const STYLE_PROPS = ["fill", "stroke", "stroke-width", "opacity", "fill-opacity", "stroke-opacity", "stroke-dasharray", "paint-order", "font-family", "font-size", "font-weight"];
async function toDataUrl(href) {
    try {
        const res = await fetch(href);
        const blob = await res.blob();
        return await new Promise((resolve) => {
            const fr = new FileReader();
            fr.onload = () => resolve(String(fr.result));
            fr.onerror = () => resolve(href);
            fr.readAsDataURL(blob);
        });
    }
    catch {
        return href;
    }
}
/**
 * Render an on-screen SVG to an image. CSS variables and textures are inlined so
 * the picture looks the same outside the page. Elements with data-export="skip"
 * are left out. `viewBox` overrides the area drawn (world units).
 */
export async function svgToImage(svg, opts) {
    const clone = svg.cloneNode(true);
    const src = [svg, ...svg.querySelectorAll("*")];
    const dst = [clone, ...clone.querySelectorAll("*")];
    src.forEach((el, i) => {
        const d = dst[i];
        const cs = getComputedStyle(el);
        for (const p of STYLE_PROPS) {
            const v = cs.getPropertyValue(p);
            if (v)
                d.style.setProperty(p, v);
        }
    });
    clone.querySelectorAll('[data-export="skip"]').forEach((el) => el.remove());
    if (opts.resetTransform)
        clone.querySelector("[data-world]")?.removeAttribute("transform");
    await Promise.all([...clone.querySelectorAll("image")].map(async (img) => {
        const href = img.getAttribute("href") || img.getAttribute("xlink:href");
        if (href && !href.startsWith("data:"))
            img.setAttribute("href", await toDataUrl(href));
    }));
    const box = svg.getBoundingClientRect();
    const vb = opts.viewBox ?? (svg.viewBox.baseVal && svg.viewBox.baseVal.width ? { x: svg.viewBox.baseVal.x, y: svg.viewBox.baseVal.y, w: svg.viewBox.baseVal.width, h: svg.viewBox.baseVal.height } : { x: 0, y: 0, w: box.width, h: box.height });
    const W = Math.round(opts.width);
    const H = Math.round(opts.height ?? (W * vb.h) / vb.w);
    clone.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
    clone.setAttribute("width", String(W));
    clone.setAttribute("height", String(H));
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.removeAttribute("class");
    for (const prop of ["cursor", "position", "left", "top", "width", "height", "pointer-events"]) clone.style.removeProperty(prop);
    const xml = new XMLSerializer().serializeToString(clone);
    const img = new Image();
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`;
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const bg = opts.background;
    if (Array.isArray(bg)) {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, bg[0]);
        g.addColorStop(0.7, bg[1]);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
    }
    else if (bg) {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);
    }
    ctx.drawImage(img, 0, 0, W, H);
    return canvas.toDataURL(opts.type ?? "image/png", 0.86);
}
/** Resolve a CSS custom property to a colour string canvas understands. */
export function cssColor(varName) {
    const probe = document.createElement("span");
    probe.style.color = `var(${varName})`;
    document.body.appendChild(probe);
    const c = getComputedStyle(probe).color;
    probe.remove();
    return c;
}

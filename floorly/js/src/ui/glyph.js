// Top-down drawing of one furniture item (SVG markup), centred on 0,0 and unrotated:
// its back is at the top (negative y) and it faces down (positive y). Sizes in cm.
/** Flat things that can lie under the house (drawn below the rooms so they never cover them). */
export const canGoUnder = (def) => !!def && ["ground", "stones", "pool", "terrace", "rug"].includes(def.shape);
/** Is this item under the house? Grass, paving and gravel are by default; the user can change it. */
export const isUnder = (f, def) => canGoUnder(def) && (f.layer ? f.layer === "under" : ["ground", "stones"].includes(def.shape));

/** Items you can stretch by dragging their edges (pools, paths, lawns, decks, fences, hedges). */
export const isStretchy = (def) => !!def && (["pool", "ground", "stones", "terrace", "fence"].includes(def.shape) || def.kind === "hedge");
/** Sides that can be dragged: thin things (fences, hedges) only get longer, not thicker. */
export const stretchSides = (def) => (def.shape === "fence" || def.kind === "hedge" ? ["e", "w"] : ["e", "w", "n", "s"]);

export function furnitureGlyph(def, selected) {
  const { w, d } = def;
  const x0 = -w / 2, y0 = -d / 2;
  const fill = `var(--furn-${def.tone})`;
  const edge = selected ? "var(--primary-strong)" : "var(--furn-edge)";
  const sw = selected ? 3 : 1.5;
  const R = (x, y, rw, rh, rx, f = fill, s = sw) =>
    `<rect x="${x}" y="${y}" width="${rw}" height="${rh}" rx="${rx}" style="fill:${f}" stroke="${edge}" stroke-width="${s}"/>`;
  const L = (x1, y1, x2, y2, s = 1) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${edge}" stroke-width="${s}"/>`;
  switch (def.shape) {
    case "sofa": {
      const arm = Math.min(18, w * 0.15), back = Math.min(22, d * 0.28);
      return `<g>${R(x0, y0, w, d, 10)}${R(x0, y0, w, back, 8)}${R(x0, y0, arm, d, 8)}${R(-x0 - arm, y0, arm, d, 8)}${w > 150 ? L(0, y0 + back, 0, -y0 - 6) : ""}</g>`;
    }
    case "bed": {
      const n = w > 120 ? 2 : 1, pw = (w - 20 - (n - 1) * 8) / n;
      let p = "";
      for (let i = 0; i < n; i++) p += R(x0 + 10 + i * (pw + 8), y0 + 16, pw, 30, 8, "var(--furn-white)", 1);
      return `<g>${R(x0, y0, w, d, 6)}${R(x0, y0, w, 10, 3, "var(--furn-wood)")}${p}${R(x0 + 2, y0 + d * 0.38, w - 4, d * 0.62 - 2, 5, "var(--furn-fabric)", 1)}</g>`;
    }
    case "chair":
      return `<g>${R(x0 + 3, y0 + 6, w - 6, d - 8, 8)}${R(x0, y0, w, 9, 4)}</g>`;
    case "rug":
      return `<g opacity="0.85">${R(x0, y0, w, d, 4)}<rect x="${x0 + 10}" y="${y0 + 10}" width="${w - 20}" height="${d - 20}" rx="3" fill="none" stroke="${edge}" stroke-width="1" stroke-dasharray="6 4"/></g>`;
    case "plant": {
      const r = Math.min(w, d) / 2;
      return `<g><circle r="${r}" style="fill:${fill}" stroke="${edge}" stroke-width="${sw}"/><circle r="${r / 2}" style="fill:var(--furn-wood)" stroke="${edge}" stroke-width="1"/></g>`;
    }
    case "counter":
      return `<g>${R(x0, y0, w, d, 2)}${L(x0, -y0 - 6, -x0, -y0 - 6)}${w >= 200 ? R(-25, y0 + 10, 50, d - 24, 6, "var(--furn-metal)", 1) : ""}</g>`;
    case "stove": {
      let c = "";
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) c += `<circle cx="${(sx * w) / 4}" cy="${(sy * d) / 4}" r="${Math.min(w, d) / 7}" fill="none" stroke="${edge}" stroke-width="2"/>`;
      return `<g>${R(x0, y0, w, d, 3)}${c}</g>`;
    }
    case "toilet":
      return `<g>${R(x0, y0, w, d * 0.28, 4)}<ellipse cx="0" cy="${y0 + d * 0.62}" rx="${w / 2 - 2}" ry="${d * 0.36}" style="fill:${fill}" stroke="${edge}" stroke-width="${sw}"/></g>`;
    case "sink":
      return `<g>${R(x0, y0, w, d, 6)}<ellipse cx="0" cy="4" rx="${w / 2 - 10}" ry="${d / 2 - 10}" fill="none" stroke="${edge}" stroke-width="1.5"/></g>`;
    case "bath":
      return `<g>${R(x0, y0, w, d, 10)}<rect x="${x0 + 10}" y="${y0 + 10}" width="${w - 20}" height="${d - 20}" rx="${d / 3}" fill="none" stroke="${edge}" stroke-width="1.5"/></g>`;
    case "shower":
      return `<g><rect x="${x0}" y="${y0}" width="${w}" height="${d}" style="fill:${fill};fill-opacity:.6" stroke="${edge}" stroke-width="${sw}"/>${L(x0, y0, -x0, -y0)}${L(-x0, y0, x0, -y0)}<circle r="5" style="fill:var(--furn-white)" stroke="${edge}" stroke-width="1"/></g>`;
    case "shelf": {
      const n = Math.max(2, Math.round(w / 45));
      let l = "";
      for (let i = 0; i < n - 1; i++) l += L(x0 + ((i + 1) * w) / n, y0, x0 + ((i + 1) * w) / n, -y0);
      return `<g>${R(x0, y0, w, d, 2)}${l}</g>`;
    }
    case "round":
      return `<g><ellipse rx="${w / 2}" ry="${d / 2}" style="fill:${fill}" stroke="${edge}" stroke-width="${sw}"/><ellipse rx="${w / 3}" ry="${d / 3}" fill="none" stroke="${edge}" stroke-width="1"/></g>`;
    case "lamp": {
      const r = Math.min(w, d) / 2;
      return `<g><circle r="${r}" style="fill:${fill}" stroke="${edge}" stroke-width="${sw}"/><circle r="${r / 2.2}" style="fill:var(--furn-white)" stroke="${edge}" stroke-width="1"/></g>`;
    }
    case "screen":
      return `<g>${R(x0, y0, w, d, 1)}${L(x0 + 3, 0, -x0 - 3, 0, 1)}</g>`;
    case "mirror":
      return `<g>${R(x0, y0, w, d, 1)}<line x1="${x0 + 4}" y1="0" x2="${-x0 - 4}" y2="0" stroke="var(--furn-white)" stroke-width="1" stroke-dasharray="6 4"/></g>`;
    case "stairs": {
      const n = Math.max(4, Math.round(d / 28));
      let l = "";
      for (let i = 1; i < n; i++) l += L(x0, y0 + (i * d) / n, -x0, y0 + (i * d) / n);
      return `<g>${R(x0, y0, w, d, 2)}${l}${L(0, -y0 - 10, 0, y0 + 14, 1.5)}<path d="M-8 ${y0 + 24} L0 ${y0 + 12} L8 ${y0 + 24}" fill="none" stroke="${edge}" stroke-width="1.5"/></g>`;
    }
    case "column": {
      const r = Math.min(w, d) / 2;
      return `<g><circle r="${r}" style="fill:${fill}" stroke="${edge}" stroke-width="${sw}"/><circle r="${r * 0.6}" fill="none" stroke="${edge}" stroke-width="1"/></g>`;
    }
    case "fence": {
      const n = Math.max(2, Math.round(w / 50));
      let p = "";
      for (let i = 0; i < n; i++) p += R(x0 + (i * (w - 6)) / (n - 1), y0 - 2, 6, d + 4, 1, "var(--furn-wood)", 1);
      return `<g>${R(x0, y0, w, d, 1)}${p}</g>`;
    }
    case "arch":
      return `<g>${R(x0, y0, 16, d, 2)}${R(-x0 - 16, y0, 16, d, 2)}<line x1="${x0 + 16}" y1="0" x2="${-x0 - 16}" y2="0" stroke="${edge}" stroke-width="1.5" stroke-dasharray="6 4"/></g>`;
    case "roof": {
      const h = d / 2;
      return `<g opacity="0.85">${R(x0, y0, w, d, 2)}${L(x0, y0, x0 + h, 0, 1.5)}${L(-x0, y0, -x0 - h, 0, 1.5)}${L(x0, -y0, x0 + h, 0, 1.5)}${L(-x0, -y0, -x0 - h, 0, 1.5)}${L(x0 + h, 0, -x0 - h, 0, 2)}</g>`;
    }
    case "tree": {
      const r = Math.min(w, d) / 2;
      let c = "";
      for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; c += `<circle cx="${Math.cos(a) * r * 0.55}" cy="${Math.sin(a) * r * 0.55}" r="${r * 0.48}" style="fill:${fill}" stroke="${edge}" stroke-width="${sw}"/>`; }
      return `<g>${c}<circle r="${r * 0.55}" style="fill:${fill}"/><circle r="${r * 0.14}" style="fill:var(--furn-wood)" stroke="${edge}" stroke-width="1"/></g>`;
    }
    case "person":
      return `<g><ellipse rx="${w / 2}" ry="${d / 2}" style="fill:${fill}" stroke="${edge}" stroke-width="${sw}"/><circle r="${d * 0.4}" style="fill:var(--furn-white)" stroke="${edge}" stroke-width="1"/></g>`;
    case "pet":
      return `<g><ellipse rx="${w / 2}" ry="${d / 2}" style="fill:${fill}" stroke="${edge}" stroke-width="${sw}"/><circle cy="${-y0 - w * 0.3}" r="${w * 0.36}" style="fill:${fill}" stroke="${edge}" stroke-width="1.5"/></g>`;
    case "cabinet":
      return `<g>${R(x0, y0, w, d, 2)}${L(0, y0 + 3, 0, -y0 - 3, 1)}<circle cx="-5" cy="${-y0 - 6}" r="1.8" fill="${edge}"/><circle cx="5" cy="${-y0 - 6}" r="1.8" fill="${edge}"/></g>`;
    case "appliance":
      return `<g>${R(x0, y0, w, d, 3)}${R(x0 + 4, y0 + 4, w - 8, d - 8, 2, "none", 1)}<circle r="${Math.min(w, d) / 6}" fill="none" stroke="${edge}" stroke-width="1.5"/></g>`;
    case "pool": {
      // deck around, light edge, deep water, ladder on one side (like a real pool plan)
      const deck = Math.min(45, Math.min(w, d) * 0.1), edgeW = Math.min(22, Math.min(w, d) * 0.05);
      const ix = x0 + deck, iy = y0 + deck, iw = w - deck * 2, idd = d - deck * 2;
      const lx = ix + iw * 0.78, lw = Math.min(70, iw * 0.15);
      return `<g>${R(x0, y0, w, d, 2, "var(--pool-deck)")}${R(ix, iy, iw, idd, 6, "var(--pool-edge)", 1.5)}` +
        `${R(ix + edgeW, iy + edgeW, iw - edgeW * 2, idd - edgeW * 2, 4, "var(--pool-water)", 1.5)}` +
        `${R(lx, iy + idd - edgeW - 12, lw, edgeW + 26, 2, "var(--pool-edge)", 1)}` +
        `<line x1="${lx + 4}" y1="${iy + idd - edgeW - 30}" x2="${lx + 4}" y2="${iy + idd + 12}" stroke="#55595c" stroke-width="3"/>` +
        `<line x1="${lx + lw - 4}" y1="${iy + idd - edgeW - 30}" x2="${lx + lw - 4}" y2="${iy + idd + 12}" stroke="#55595c" stroke-width="3"/></g>`;
    }
    case "ground": {
      // flat outdoor surface: grass, paving block or gravel
      let p = "";
      const line = (a, b, c, e) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${e}" stroke="${edge}" stroke-width=".8" opacity=".45"/>`;
      if (def.tone === "paving") {
        const bh = Math.max(20, Math.sqrt((w * d) / 2500)), bw = bh * 2;
        for (let y = y0 + bh, r = 0; y < -y0; y += bh, r++) p += line(x0, y, -x0, y);
        for (let y = y0, r = 0; y < -y0; y += bh, r++) for (let x = x0 + (r % 2 ? bw / 2 : bw); x < -x0; x += bw) p += line(x, y, x, Math.min(y + bh, -y0));
      } else if (def.tone === "grass") {
        const st = Math.max(30, Math.sqrt((w * d) / 900));
        for (let y = y0 + st / 2, r = 0; y < -y0; y += st, r++) for (let x = x0 + (r % 2 ? st : st / 2); x < -x0; x += st) p += `<path d="M${x - 5} ${y + 4} L${x} ${y - 5} L${x + 5} ${y + 4}" fill="none" stroke="oklch(0.5 0.13 145)" stroke-width="1.6"/>`;
      } else {
        const st = Math.max(14, Math.sqrt((w * d) / 2000));
        for (let y = y0 + st / 2, r = 0; y < -y0; y += st, r++) for (let x = x0 + (r % 2 ? st : st / 2); x < -x0; x += st) p += `<circle cx="${x}" cy="${y}" r="2.4" fill="${edge}" opacity=".35"/>`;
      }
      return `<g>${R(x0, y0, w, d, 2)}${p}</g>`;
    }
    case "stones": {
      // stepping stones along the length
      const n = Math.max(1, Math.round(d / 70)), gap = d / n;
      let s = "";
      for (let i = 0; i < n; i++) s += `<ellipse cx="${(i % 2 ? 1 : -1) * w * 0.08}" cy="${y0 + gap * (i + 0.5)}" rx="${w * 0.42}" ry="${Math.min(gap * 0.38, w * 0.36)}" style="fill:${fill}" stroke="${edge}" stroke-width="${sw}"/>`;
      return `<g>${selected ? R(x0, y0, w, d, 2, "none", 1) : ""}${s}</g>`;
    }
    case "car": {
      // top-down car, front at the bottom (+y): bonnet, windscreen, roof, rear window, mirrors, wheels
      const k = def.kind, cab = k === "mpv" || k === "vanCar" ? [0.2, 0.82] : k === "pickup" ? [0.28, 0.55] : k === "sportsCar" ? [0.38, 0.72] : k === "hatchback" ? [0.18, 0.66] : [0.27, 0.7];
      const top = y0 + d * (1 - cab[1]), bot = y0 + d * (1 - cab[0]), ws = Math.min(45, d * 0.1);
      const glass = "oklch(0.42 0.03 240)", wh = (x, y) => `<rect x="${x - 7}" y="${y - 18}" width="14" height="36" rx="5" fill="#1d1f21"/>`;
      return `<g>${wh(x0 + 4, y0 + d * 0.2)}${wh(-x0 - 4, y0 + d * 0.2)}${wh(x0 + 4, -y0 - d * 0.2)}${wh(-x0 - 4, -y0 - d * 0.2)}` +
        `${R(x0 + 4, y0, w - 8, d, Math.min(w, d) * 0.22)}` +
        `<rect x="${x0 + 14}" y="${top}" width="${w - 28}" height="${bot - top}" rx="12" style="fill:${glass}" stroke="${edge}" stroke-width="1"/>` +
        `${R(x0 + 20, top + (k === "pickup" ? 10 : 18), w - 40, bot - top - ws - (k === "pickup" ? 14 : 22), 8, fill, 1)}` +
        (k === "pickup" ? `<rect x="${x0 + 16}" y="${y0 + 12}" width="${w - 32}" height="${top - y0 - 22}" rx="4" fill="none" stroke="${edge}" stroke-width="1.5"/>` : "") +
        `<rect x="${x0 - 6}" y="${bot - ws - 4}" width="12" height="9" rx="3" style="fill:${fill}" stroke="${edge}" stroke-width="1"/><rect x="${-x0 - 6}" y="${bot - ws - 4}" width="12" height="9" rx="3" style="fill:${fill}" stroke="${edge}" stroke-width="1"/>` +
        `<rect x="${x0 + 16}" y="${-y0 - 7}" width="26" height="5" rx="2" fill="#fff3c4"/><rect x="${-x0 - 42}" y="${-y0 - 7}" width="26" height="5" rx="2" fill="#fff3c4"/></g>`;
    }
    case "moto": {
      // two-wheeler from above: wheels front and back, seat, handlebar
      return `<g><rect x="-6" y="${y0}" width="12" height="${d * 0.28}" rx="5" fill="#1d1f21"/><rect x="-6" y="${-y0 - d * 0.28}" width="12" height="${d * 0.28}" rx="5" fill="#1d1f21"/>` +
        `${R(-w * 0.22, y0 + d * 0.22, w * 0.44, d * 0.5, w * 0.2)}<rect x="-${w * 0.15}" y="${y0 + d * 0.3}" width="${w * 0.3}" height="${d * 0.22}" rx="${w * 0.12}" fill="#2a2c2e"/>` +
        `<line x1="${x0 + 4}" y1="${-y0 - d * 0.3}" x2="${-x0 - 4}" y2="${-y0 - d * 0.3}" stroke="${edge}" stroke-width="4" stroke-linecap="round"/></g>`;
    }
    case "terrace": {
      let l = "";
      for (let i = 1; i < d / 20; i++) l += L(x0, y0 + i * 20, -x0, y0 + i * 20);
      return `<g>${R(x0, y0, w, d, 1)}${l}</g>`;
    }
    case "table":
      return R(x0, y0, w, d, 6);
    default:
      return `<g>${R(x0, y0, w, d, 3)}${L(x0 + 8, y0 + 6, -x0 - 8, y0 + 6, 1.5)}</g>`;
  }
}

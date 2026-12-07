(() => {
  // js/src/lib/planner.js
  var ROOM_NAMES = [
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
    "Storage"
  ];
  var floorColor = (f) => `var(--floor-${f})`;
  var emptyPlan = () => ({ walls: [], rooms: [], openings: [], furniture: [] });
  var counter = 0;
  var uid = (prefix = "id") => `${prefix}_${Date.now().toString(36)}${(counter++).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  var r1 = (v) => Math.round(v * 10) / 10;
  var key = (p) => `${r1(p.x)},${r1(p.y)}`;
  var samePt = (a, b, eps = 0.5) => Math.abs(a.x - b.x) <= eps && Math.abs(a.y - b.y) <= eps;
  function signedArea(pts) {
    let s = 0;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      s += a.x * b.y - b.x * a.y;
    }
    return s / 2;
  }
  var totalArea = (p) => Math.round(p.rooms.reduce((sum, r2) => sum + Math.abs(signedArea(r2.points)) / 1e4, 0) * 10) / 10;
  var wallLength = (w) => Math.hypot(w.x2 - w.x1, w.y2 - w.y1);
  function rectWalls(x, y, w, h) {
    return [
      { id: uid("wall"), x1: x, y1: y, x2: x + w, y2: y },
      { id: uid("wall"), x1: x + w, y1: y, x2: x + w, y2: y + h },
      { id: uid("wall"), x1: x + w, y1: y + h, x2: x, y2: y + h },
      { id: uid("wall"), x1: x, y1: y + h, x2: x, y2: y }
    ];
  }
  function closestOnSegment(p, a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len2 = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2));
    const q = { x: a.x + t * dx, y: a.y + t * dy };
    return { pt: q, t, dist: Math.hypot(p.x - q.x, p.y - q.y) };
  }
  function pointInPolygon(p, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i];
      const b = poly[j];
      if (a.y > p.y !== b.y > p.y && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x)
        inside = !inside;
    }
    return inside;
  }
  function interiorPoint(poly) {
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
    const ys = poly.map((p) => p.y);
    const y = (Math.min(...ys) + Math.max(...ys)) / 2 + 0.37;
    const xs = [];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i];
      const b = poly[(i + 1) % poly.length];
      if (a.y > y !== b.y > y)
        xs.push(a.x + (y - a.y) * (b.x - a.x) / (b.y - a.y));
    }
    xs.sort((m, n2) => m - n2);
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
  function normalizeWalls(walls) {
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
          { x: s.x2, y: s.y2 }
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
    const seen = /* @__PURE__ */ new Set();
    segs.forEach((w, i) => {
      const a = { x: w.x1, y: w.y1 };
      const b = { x: w.x2, y: w.y2 };
      const pts = [a, ...cuts[i], b].map((p) => ({ p, t: closestOnSegment(p, a, b).t })).sort((m, n2) => m.t - n2.t).map((m) => m.p).filter((p, k, arr) => k === 0 || !samePt(p, arr[k - 1]));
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
  function detectFaces(walls) {
    const segs = normalizeWalls(walls);
    const pts = /* @__PURE__ */ new Map();
    const adj = /* @__PURE__ */ new Map();
    const link = (a, b) => {
      const ka = key(a);
      const kb = key(b);
      if (ka === kb)
        return;
      pts.set(ka, a);
      pts.set(kb, b);
      if (!adj.has(ka))
        adj.set(ka, /* @__PURE__ */ new Set());
      if (!adj.has(kb))
        adj.set(kb, /* @__PURE__ */ new Set());
      adj.get(ka).add(kb);
      adj.get(kb).add(ka);
    };
    for (const s of segs)
      link({ x: s.x1, y: s.y1 }, { x: s.x2, y: s.y2 });
    let pruned = true;
    while (pruned) {
      pruned = false;
      for (const [k, set] of adj) {
        if (set.size <= 1) {
          for (const n2 of set)
            adj.get(n2)?.delete(k);
          adj.delete(k);
          pruned = true;
        }
      }
    }
    const sorted = /* @__PURE__ */ new Map();
    for (const [k, set] of adj) {
      const p = pts.get(k);
      sorted.set(k, [...set].sort((m, n2) => {
        const pm = pts.get(m);
        const pn = pts.get(n2);
        return Math.atan2(pm.y - p.y, pm.x - p.x) - Math.atan2(pn.y - p.y, pn.x - p.x);
      }));
    }
    const used = /* @__PURE__ */ new Set();
    const faces = [];
    for (const [u, ns] of sorted) {
      for (const v of ns) {
        if (used.has(`${u}>${v}`))
          continue;
        const face = [];
        let a = u;
        let b = v;
        let guard = 0;
        while (!used.has(`${a}>${b}`) && guard++ < 1e4) {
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
    return faces.filter((f) => signedArea(f) > 1);
  }
  function syncRooms(walls, prev) {
    const faces = detectFaces(walls).map((points) => ({ points, area: Math.abs(signedArea(points)), ip: interiorPoint(points) })).sort((a, b) => b.area - a.area);
    const claimed = /* @__PURE__ */ new Set();
    const result = [];
    const pending = [];
    for (const f of faces) {
      const parent = prev.filter((r2) => pointInPolygon(f.ip, r2.points)).sort((a, b) => Math.abs(signedArea(a.points)) - Math.abs(signedArea(b.points)))[0];
      if (parent && !claimed.has(parent.id)) {
        claimed.add(parent.id);
        result.push({ ...parent, points: f.points });
      } else {
        pending.push({ points: f.points, floor: parent?.floor ?? "wood" });
      }
    }
    for (const p of pending) {
      const used = new Set(result.map((r2) => r2.name));
      const name = ROOM_NAMES.find((n2) => !used.has(n2)) ?? `Room ${result.length + 1}`;
      result.push({ id: uid("room"), points: p.points, name, floor: p.floor });
    }
    return result;
  }
  function planBounds(p) {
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
  function planFromRects(rects, openings = [], extraWalls = []) {
    return addRects(emptyPlan(), rects, openings, extraWalls);
  }
  function addRects(plan, rects, openings = [], extraWalls = []) {
    const seeds = rects.map((r2) => ({
      id: uid("room"),
      name: r2.name,
      floor: r2.floor,
      points: [
        { x: r2.x, y: r2.y },
        { x: r2.x + r2.w, y: r2.y },
        { x: r2.x + r2.w, y: r2.y + r2.h },
        { x: r2.x, y: r2.y + r2.h }
      ]
    }));
    const walls = normalizeWalls([...plan.walls, ...rects.flatMap((r2) => rectWalls(r2.x, r2.y, r2.w, r2.h)), ...extraWalls]);
    return {
      ...plan,
      walls,
      rooms: syncRooms(walls, [...seeds, ...plan.rooms]),
      openings: [...plan.openings, ...openings]
    };
  }

  // js/src/lib/templates.js
  var n = 0;
  var r = (name, x, y, w, h, floor) => ({
    name,
    x,
    y,
    w,
    h,
    floor
  });
  var door = (x, y, rot = 0, w = 90) => ({ id: `t${n++}`, type: "door", x, y, w, rot });
  var win = (x, y, rot = 0, w = 140) => ({ id: `t${n++}`, type: "window", x, y, w, rot });
  var TEMPLATES = [
    {
      id: "studio",
      name: "Studio Apartment",
      category: "Apartment",
      description: "Open living and sleeping area with a compact kitchen.",
      plan: planFromRects([r("Living & Bed", 0, 0, 450, 500, "wood"), r("Kitchen", 450, 0, 200, 300, "tile"), r("Bathroom", 450, 300, 200, 200, "tile")], [door(120, 500), door(450, 400, 90, 80), door(450, 150, 90, 90), win(225, 0, 0, 180), win(550, 0, 0, 100)])
    },
    {
      id: "one-bed",
      name: "One-Bedroom Flat",
      category: "Apartment",
      description: "Separate bedroom, walk-in closet and a bright living room.",
      plan: planFromRects([
        r("Living Room", 0, 0, 550, 450, "wood"),
        r("Kitchen", 0, 450, 300, 250, "tile"),
        r("Hallway", 300, 450, 250, 250, "stone"),
        r("Bedroom", 550, 0, 450, 400, "carpet"),
        r("Bathroom", 550, 400, 250, 300, "tile"),
        r("Closet", 800, 400, 200, 300, "wood")
      ], [
        door(425, 700),
        door(150, 450, 0, 90),
        door(425, 450, 0, 90),
        door(550, 300, 90),
        door(550, 550, 90, 80),
        door(900, 400, 0, 80),
        win(275, 0, 0, 200),
        win(775, 0, 0, 180),
        win(0, 225, 90, 160)
      ])
    },
    {
      id: "family",
      name: "Family House",
      category: "House",
      description: "Two bedrooms, a big kitchen and an open living space.",
      plan: planFromRects([
        r("Living Room", 0, 0, 600, 500, "wood"),
        r("Kitchen & Dining", 600, 0, 400, 500, "tile"),
        r("Bedroom", 0, 500, 400, 400, "carpet"),
        r("Bathroom", 400, 500, 200, 250, "tile"),
        r("Hall", 400, 750, 200, 150, "stone"),
        r("Kids Room", 600, 500, 400, 400, "carpet"),
        r("Terrace", 0, -250, 1e3, 250, "deck")
      ], [
        door(500, 900),
        door(300, 0, 0, 160),
        door(600, 250, 90, 120),
        door(400, 820, 90),
        door(600, 820, 90),
        door(500, 750, 0, 80),
        win(1e3, 250, 90, 200),
        win(200, 900, 0, 160),
        win(800, 900, 0, 160),
        win(0, 250, 90, 180)
      ])
    },
    {
      id: "loft",
      name: "Open Loft",
      category: "Apartment",
      description: "One large open-plan space with a tucked-away bedroom.",
      plan: planFromRects([r("Loft", 0, 0, 800, 600, "wood"), r("Bathroom", 800, 0, 300, 250, "tile"), r("Bedroom", 800, 250, 300, 350, "carpet")], [door(150, 600), door(800, 120, 90, 80), door(800, 420, 90), win(200, 0, 0, 220), win(560, 0, 0, 220), win(1100, 420, 90, 160)], [{ id: "tw1", x1: 300, y1: 600, x2: 300, y2: 380 }])
    },
    {
      id: "cabin",
      name: "Tiny Cabin",
      category: "House",
      description: "A cosy cabin with a storage nook and a front deck.",
      plan: planFromRects([r("Main Room", 0, 0, 350, 400, "wood"), r("Shower", 350, 0, 150, 200, "tile"), r("Storage", 350, 200, 150, 200, "stone"), r("Deck", 0, 400, 500, 160, "deck")], [door(175, 400), door(350, 100, 90, 70), door(350, 300, 90, 70), win(175, 0, 0, 160)])
    },
    {
      id: "office",
      name: "Home Office",
      category: "Office",
      description: "Work area, a small meeting room and a WC.",
      plan: planFromRects([r("Workspace", 0, 0, 450, 500, "carpet"), r("Meeting Room", 450, 0, 250, 300, "wood"), r("WC", 450, 300, 250, 200, "tile")], [door(200, 500), door(450, 150, 90), door(450, 400, 90, 80), win(225, 0, 0, 220), win(700, 150, 90, 140)])
    }
  ];

  // js/src/ui/icons.js
  var P = {
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
    redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    filePlus: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15h6"/>',
    template: '<rect x="3" y="3" width="18" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    rotateCw: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    rotateCcw: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
    flip: '<path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3M12 20v2M12 14v2M12 8v2M12 2v2"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    minus: '<path d="M5 12h14"/>',
    maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
    arrowLeft: '<path d="m12 19-7-7 7-7M19 12H5"/>',
    arrowRight: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    pointer: '<path d="m4 4 7 17 2.5-7.5L21 11z"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    squareDashed: '<path d="M5 3a2 2 0 0 0-2 2M19 3a2 2 0 0 1 2 2M21 19a2 2 0 0 1-2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h1M14 3h1M14 21h1M3 9v1M21 9v1M3 14v1M21 14v1"/>',
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-3 3 3 3"/>',
    palette: '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="10" r="1"/>',
    grad: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    building: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
    store: '<path d="M4 9 5 4h14l1 5M4 9v11h16V9M4 9a3 3 0 0 0 5 0 3 3 0 0 0 6 0 3 3 0 0 0 5 0M10 20v-6h4v6"/>',
    pen: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    ruler: '<rect x="2" y="9" width="20" height="6" rx="1"/><path d="M6 9v3M10 9v2M14 9v3M18 9v2"/>',
    sofa: '<path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M5 18v2M19 18v2"/>',
    tree: '<path d="M12 22v-6"/><path d="M7 16a4 4 0 0 1-1-7 5 5 0 0 1 9-2 4.5 4.5 0 0 1 3 8 4 4 0 0 1-3 1z"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    door: '<path d="M14 21V4l-9 2v13M14 21h6M14 12h1M3 21h11"/>'
  };
  var icon = (name, size = 16, cls = "") => `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ""}</svg>`;

  // js/src/ui/thumb.js
  function templateThumb(plan) {
    const b = planBounds(plan) ?? { minX: 0, minY: 0, maxX: 100, maxY: 100 };
    const pad = 40;
    const vb = `${b.minX - pad} ${b.minY - pad} ${b.maxX - b.minX + pad * 2} ${b.maxY - b.minY + pad * 2}`;
    const rooms = plan.rooms.map((r2) => `<polygon points="${r2.points.map((p) => `${p.x},${p.y}`).join(" ")}" style="fill:${floorColor(r2.floor)}"/>`).join("");
    const walls = plan.walls.map((w) => `<line x1="${w.x1}" y1="${w.y1}" x2="${w.x2}" y2="${w.y2}" style="stroke:var(--wall)" stroke-width="14" stroke-linecap="square"/>`).join("");
    const open = plan.openings.map((o) => `<g transform="translate(${o.x} ${o.y}) rotate(${o.rot})"><rect x="${-o.w / 2}" y="-9" width="${o.w}" height="18" style="fill:${o.type === "window" ? "var(--window-glass)" : "var(--background)"}"/></g>`).join("");
    return `<svg viewBox="${vb}" class="thumb" aria-hidden="true">${rooms}${walls}${open}</svg>`;
  }

  // js/src/ui/landing.js
  var $ = (s) => document.querySelector(s);
  var put = (s, h) => { const el = $(s); if (el) el.innerHTML = h; };
  put("#heroThumbs", TEMPLATES.slice(0, 4).map((t) => `<div class="mini">${templateThumb(t.plan)}</div>`).join(""));
  put("#tplCount", String(TEMPLATES.length));
  var stats = [
    ["2D + 3D", "Switch views with one click"],
    [String(TEMPLATES.length), "Ready-made floor plan templates"],
    ["10 min", "To your first finished floor plan"],
    ["Free", "Saved right in your browser"]
  ];
  put("#stats", stats.map(([k, v]) => `<div class="stat-card"><p class="stat-k">${k}</p><p class="stat-v">${v}</p></div>`).join(""));
  var family = TEMPLATES.find((t) => t.id === "one-bed");
  if (family) put("#featurePlan", `${templateThumb(family.plan)}<span class="area-badge">${totalArea(family.plan)} m\xB2</span>`);
  document.querySelectorAll(".tags").forEach((ul) => {
    ul.innerHTML = ul.dataset.icons.split("|").map((p) => {
      const [i, l] = p.split(":");
      return `<li>${icon(i, 16)} ${l}</li>`;
    }).join("");
  });
  put("#tplCards", TEMPLATES.map((t) => `
  <a class="tpl-big" href="editor.php?t=${t.id}">
    <div class="tpl-big-thumb">${templateThumb(t.plan)}</div>
    <div class="tpl-big-row"><div><p class="tpl-big-name">${t.name}</p><p class="tpl-big-desc">${t.description}</p></div><span class="badge">${totalArea(t.plan)} m\xB2</span></div>
  </a>`).join(""));
  var people = [
    ["home", "Homeowners", "Plan a renovation or a new build."],
    ["key", "Renters", "Check what fits before you move."],
    ["palette", "Interior designers", "Sketch layouts for clients fast."],
    ["grad", "Students", "Learn space planning hands-on."],
    ["building", "Real estate", "Show buyers a clear floor plan."],
    ["store", "Small business", "Lay out a shop, caf\xE9 or office."]
  ];
  put("#people", people.map(([i, t, d]) => `<a class="person" href="editor.php?start=build"><span class="person-ic">${icon(i, 20)}</span><span><b>${t}</b><small>${d}</small></span><span class="person-arrow">\u2192</span></a>`).join(""));
  var yr = $("#year");
  if (yr) yr.textContent = (/* @__PURE__ */ new Date()).getFullYear();
  /* arrows scroll a row of cards (hero cards on the old page, templates on the new one) */
  [["#heroPrev", "#heroNext", "#heroCards"], ["#tplPrev", "#tplNext", "#tplCards"]].forEach(([p, n, row]) => {
    const sc = $(row), a = $(p), b = $(n);
    if (!sc || !a || !b) return;
    a.onclick = () => sc.scrollBy({ left: -(sc.clientWidth * 0.8), behavior: "smooth" });
    b.onclick = () => sc.scrollBy({ left: sc.clientWidth * 0.8, behavior: "smooth" });
  });
})();

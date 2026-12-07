import { totalArea } from "../lib/planner.js";
import { TEMPLATES } from "../lib/templates.js";
import { icon } from "./icons.js";
import { templateThumb } from "./thumb.js";



const $ = (s) => document.querySelector(s);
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
if (family) put("#featurePlan", `${templateThumb(family.plan)}<span class="area-badge">${totalArea(family.plan)} m²</span>`);
document.querySelectorAll(".tags").forEach((ul) => {
  ul.innerHTML = ul.dataset.icons.split("|").map((p) => {
    const [i, l] = p.split(":");
    return `<li>${icon(i, 16)} ${l}</li>`;
  }).join("");
});
put("#tplCards", TEMPLATES.map((t) => `
<a class="tpl-big" href="editor.php?t=${t.id}">
  <div class="tpl-big-thumb">${templateThumb(t.plan)}</div>
  <div class="tpl-big-row"><div><p class="tpl-big-name">${t.name}</p><p class="tpl-big-desc">${t.description}</p></div><span class="badge">${totalArea(t.plan)} m²</span></div>
</a>`).join(""));
var people = [
  ["home", "Homeowners", "Plan a renovation or a new build."],
  ["key", "Renters", "Check what fits before you move."],
  ["palette", "Interior designers", "Sketch layouts for clients fast."],
  ["grad", "Students", "Learn space planning hands-on."],
  ["building", "Real estate", "Show buyers a clear floor plan."],
  ["store", "Small business", "Lay out a shop, café or office."]
];
put("#people", people.map(([i, t, d]) => `<a class="person" href="editor.php?start=build"><span class="person-ic">${icon(i, 20)}</span><span><b>${t}</b><small>${d}</small></span><span class="person-arrow">→</span></a>`).join(""));
var yr = $("#year");
if (yr) yr.textContent = new Date().getFullYear();
/* arrows scroll a row of cards (hero cards on the old page, templates on the new one) */
[["#heroPrev", "#heroNext", "#heroCards"], ["#tplPrev", "#tplNext", "#tplCards"]].forEach(([p, n, row]) => {
  const sc = $(row), a = $(p), b = $(n);
  if (!sc || !a || !b) return;
  a.onclick = () => sc.scrollBy({ left: -(sc.clientWidth * 0.8), behavior: "smooth" });
  b.onclick = () => sc.scrollBy({ left: sc.clientWidth * 0.8, behavior: "smooth" });
});

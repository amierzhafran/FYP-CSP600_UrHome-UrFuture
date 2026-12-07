/**
 * FLOORLY BY URHOME URFUTURE — BRIDGE BACK TO THE MAIN URHOME SITE
 * --------------------------------------------------------------------------
 * Loaded by index.php and editor.php with one tag:
 *   <script src="js/urhome-bridge.js"></script>
 *
 * Adds (without changing Floorly's own styles or the editor bundle):
 *   - a "Back to UrHome UrFuture" button in the header, using Floorly's
 *     existing .btn-line / .btn-pill button classes
 *   - the small "by UrHome UrFuture" label next to the Floorly logo
 *   - the Admin "View as Buyer" preview pill with Exit Preview
 *   - the logged-in UrHome user's name (or a Log in link) in the header
 *   - "Send to designer" in the editor: saves the plan picture and details as
 *     a CUSTOMIZATION record (same browser storage as the UrHome site), so it
 *     shows up in the buyer's Customization Status and the admin can assign
 *     a designer. A design sent again from the same Floorly project is added
 *     as a new version.
 *
 * The UrHome site passes its own address in the link (?urh_root=...), so the
 * fallback below is only used when Floorly is opened directly.
 */
(function (window, document) {
  "use strict";

  /* CONFIG — path from THIS Floorly folder to the main UrHome project folder.
       Floorly now lives INSIDE the project: D:\urhome-fyp\urhome\floorly\  ->  D:\urhome-fyp\urhome\   = "../"
       Same value works in XAMPP (htdocs\urhome\floorly).   */
  var URHOME_PATH = "../";

  var ROOT_KEY = "urh_floorly_root";
  var PREVIEW_FLAG_KEY = "urh_floorly_preview";

  var scriptEl = document.currentScript || document.querySelector('script[src*="urhome-bridge.js"]');
  var FLOORLY_ROOT = new URL("../", scriptEl ? scriptEl.src : window.location.href).href;

  function get(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function set(key, value) {
    try {
      if (value === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, value);
    } catch (e) { /* storage blocked */ }
  }

  function isSafeRoot(value) {
    try {
      var u = new URL(value);
      return u.protocol === "file:" || u.protocol === "http:" || u.protocol === "https:";
    } catch (e) {
      return false;
    }
  }

  /* ---- Work out where UrHome lives and whether an admin is previewing ---- */
  var params = new URLSearchParams(window.location.search);
  var passedRoot = params.get("urh_root");
  if (passedRoot && isSafeRoot(passedRoot)) set(ROOT_KEY, passedRoot);
  if (params.get("from") === "urhome") set(PREVIEW_FLAG_KEY, params.get("urh_preview") === "1" ? "1" : null);

  var storedRoot = get(ROOT_KEY);
  var URHOME_ROOT = storedRoot && isSafeRoot(storedRoot)
    ? storedRoot
    : new URL(URHOME_PATH, FLOORLY_ROOT).href;

  function sharedPreviewActive() {
    // Same browser storage as the UrHome site (works on localhost / XAMPP)
    try {
      var s = JSON.parse(get("urh_session_v1") || "null");
      var p = JSON.parse(get("urh_preview_v1") || "null");
      return !!(s && s.role === "admin" && p && p.active);
    } catch (e) {
      return false;
    }
  }

  var inPreview = get(PREVIEW_FLAG_KEY) === "1" || sharedPreviewActive();

  function urhome(path) {
    return new URL(path, URHOME_ROOT).href;
  }

  /* ---- Styles for the two small additions only ---- */
  function injectStyles() {
    var css = [
      ".urh-by{font-family:\"Figtree\",sans-serif;font-size:.72rem;font-weight:600;letter-spacing:.02em;opacity:.6;margin-left:.15rem;white-space:nowrap}",
      ".urh-back i{font-style:normal}",
      "#urhFloorlyPreview{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:12px;padding:8px 8px 8px 16px;border-radius:999px;background:#660033;color:#fff4e7;font:600 13px/1.2 \"Figtree\",sans-serif;box-shadow:0 12px 30px rgba(102,0,51,.35)}",
      "#urhFloorlyPreview b{font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:11px;background:rgba(255,244,231,.16);padding:4px 9px;border-radius:999px}",
      "#urhFloorlyPreview a{background:#fcc07d;color:#552523;font-weight:700;padding:7px 14px;border-radius:999px;text-decoration:none}",
      ".editor-page #urhFloorlyPreview{bottom:84px}",
      "@media(max-width:900px){.editor-page .urh-by{display:none}}",
      "@media(max-width:640px){.urh-back span{display:none}#urhFloorlyPreview b{display:none}}",
      ".urh-user{display:inline-flex;align-items:center;gap:8px;padding:4px 12px 4px 4px;border-radius:999px;background:var(--accent);color:var(--accent-foreground);font:600 13px/1.2 \"Figtree\",sans-serif;text-decoration:none;white-space:nowrap;max-width:220px}",
      ".urh-user b{width:28px;height:28px;flex-shrink:0;border-radius:50%;display:grid;place-items:center;background:var(--primary);color:var(--primary-foreground);font-size:11px;letter-spacing:.04em}",
      ".urh-user span{overflow:hidden;text-overflow:ellipsis}",
      ".site-header .urh-user small{display:none}",
      ".urh-user small{display:block;font-size:10px;font-weight:600;opacity:.7}",
      ".urh-user.is-guest{background:transparent;border:1px solid var(--border);padding:6px 14px;color:var(--foreground)}",
      ".urh-user:hover{background:var(--secondary)}",
      ".urh-send{background:var(--primary)!important;color:var(--primary-foreground)!important;border-color:var(--primary)!important}",
      ".urh-send:hover{background:var(--primary-strong)!important;color:#fff!important}",
      "#urhSendModal{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;padding:16px;background:rgba(20,30,25,.5)}",
      "#urhSendModal[hidden]{display:none}",
      "#urhSendModal .box{width:min(100%,560px);max-height:92vh;overflow:auto;background:var(--card);border-radius:20px;box-shadow:0 30px 70px rgba(20,30,25,.3);font:400 14px/1.5 \"Figtree\",sans-serif;color:var(--foreground)}",
      "#urhSendModal header{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:20px 22px 0}",
      "#urhSendModal h2{margin:0;font:600 20px/1.25 \"Outfit\",sans-serif;color:var(--foreground)}",
      "#urhSendModal header p{margin:4px 0 0;color:var(--muted-foreground);font-size:13px}",
      "#urhSendModal .x{border:0;background:var(--muted);width:34px;height:34px;border-radius:50%;cursor:pointer;font-size:18px;color:var(--foreground)}",
      "#urhSendModal .body{padding:16px 22px}",
      "#urhSendModal .pic{border:1px solid var(--border);border-radius:14px;background:var(--canvas);display:grid;place-items:center;min-height:180px;overflow:hidden}",
      "#urhSendModal .pic img{display:block;max-width:100%;max-height:260px}",
      "#urhSendModal .facts{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 14px}",
      "#urhSendModal .facts span{padding:4px 10px;border-radius:999px;background:var(--accent);color:var(--accent-foreground);font-size:12px;font-weight:700}",
      "#urhSendModal label{display:block;margin:12px 0 6px;font-weight:700;font-size:13px}",
      "#urhSendModal .eta{margin:-4px 0 12px;font-size:.84rem;color:var(--muted-foreground)} #urhSendModal .eta b{color:var(--primary-strong)}",
      "#urhSendModal .pkg{margin:-4px 0 14px;border:1px solid var(--border);border-radius:12px;font-size:13px}",
      "#urhSendModal .pkg summary{cursor:pointer;padding:9px 12px;font-weight:700;color:var(--primary-strong)}",
      "#urhSendModal .pkg summary span{font-weight:500;color:var(--muted-foreground);margin-left:6px}",
      "#urhSendModal .pkg .split{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:0 12px 8px}",
      "#urhSendModal .pkg .split span{background:var(--accent);border-radius:10px;padding:7px 9px;font-weight:700;color:var(--accent-foreground)}",
      "#urhSendModal .pkg .split b{display:block;font-size:11px;font-weight:600;color:var(--muted-foreground)}",
      "#urhSendModal .pkg ul{list-style:none;margin:0;padding:0 12px}",
      "#urhSendModal .pkg li{display:flex;gap:10px;justify-content:space-between;padding:7px 0;border-top:1px solid var(--border)}",
      "#urhSendModal .pkg li b i{font-style:normal;font-weight:500;color:var(--muted-foreground)}",
      "#urhSendModal .pkg li small{display:block;color:var(--muted-foreground);line-height:1.4}",
      "#urhSendModal .pkg li>span{font-weight:700;color:var(--primary-strong);white-space:nowrap}",
      "#urhSendModal .pkg p{margin:0;padding:8px 12px;border-top:1px solid var(--border);color:var(--muted-foreground);font-size:12px}",
      "@media (max-width:560px){#urhSendModal .pkg .split{grid-template-columns:1fr}#urhSendModal .pkg li{flex-direction:column;gap:2px}}",
      "#urhSendModal input,#urhSendModal textarea{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid var(--input);border-radius:12px;font:inherit;color:var(--foreground);background:var(--background)}",
      "#urhSendModal input:focus,#urhSendModal textarea:focus{outline:none;border-color:var(--ring);box-shadow:0 0 0 3px var(--accent)}",
      "#urhSendModal .err{display:block;margin-top:5px;color:var(--destructive);font-size:12px;font-weight:600}",
      "#urhSendModal .note{margin:12px 0 0;padding:10px 12px;border-radius:12px;background:var(--secondary);color:var(--secondary-foreground);font-size:12.5px}",
      "#urhSendModal footer{display:flex;justify-content:flex-end;gap:8px;padding:0 22px 20px;flex-wrap:wrap}",
      "#urhSendModal footer a,#urhSendModal footer button{display:inline-flex;align-items:center;gap:6px;padding:10px 18px;border-radius:999px;font:700 13px/1 \"Figtree\",sans-serif;cursor:pointer;text-decoration:none;border:1px solid var(--border)}",
      "#urhSendModal .ghost{background:var(--background);color:var(--foreground)}",
      "#urhSendModal .main{background:var(--primary);color:var(--primary-foreground);border-color:var(--primary)}",
      "#urhSendModal .main:hover{background:var(--primary-strong);color:#fff}",
      "#urhSendModal .main[disabled]{opacity:.6;cursor:wait}",
      "#urhSendModal .thumbs{display:flex;gap:6px;margin-top:8px;overflow-x:auto}",
      "#urhSendModal .thumb{flex:none;width:92px;padding:3px;border:2px solid var(--border);border-radius:10px;background:var(--background);cursor:pointer;font:600 11px/1.2 \"Figtree\",sans-serif;color:var(--foreground)}",
      "#urhSendModal .thumb img{display:block;width:100%;height:56px;object-fit:cover;border-radius:6px;margin-bottom:3px}",
      "#urhSendModal .thumb.on{border-color:var(--primary)}",
      "#urhSendModal .lotbox{margin-top:4px;padding:10px 12px;border-radius:12px;border:1px solid var(--border);font-size:13px}",
      "#urhSendModal .lotbox .ok{color:var(--primary-strong);font-weight:700}",
      "#urhSendModal .lotbox .chk{display:flex;gap:8px;align-items:flex-start;margin:8px 0 0;font-weight:600}",
      "#urhSendModal .lotbox .chk input{width:auto;margin-top:2px;accent-color:var(--primary-strong)}",
      "#urhSendModal .link{border:0;background:none;padding:0;margin-top:6px;color:var(--primary-strong);font:700 12.5px \"Figtree\",sans-serif;cursor:pointer;text-decoration:underline}",
      "#urhSendModal .done{text-align:center;padding:10px 0}",
      "#urhSendModal .done .tick{width:56px;height:56px;margin:0 auto 10px;border-radius:50%;display:grid;place-items:center;background:var(--accent);color:var(--primary-strong);font-size:28px}",
      "@media(max-width:1500px){.editor-page .urh-back span{display:none}}",
      "@media(max-width:1100px){.editor-page .urh-send span,.editor-page .saved{display:none}}",
      ".urh-user.is-signup{background:var(--primary);border-color:var(--primary);color:var(--primary-foreground)}",
      ".urh-user.is-signup:hover{background:var(--primary-strong,var(--primary));opacity:.92}",
      "@media(max-width:900px){.editor-page .urh-user:not(.is-guest) span{display:none}.editor-page .urh-user:not(.is-guest){padding:4px}.editor-page .urh-user.is-guest{padding:5px 10px;font-size:12px}}",
      "@media(max-width:640px){.site-header .urh-user.is-guest{padding:6px 11px;font-size:12.5px}.site-header .header-row{gap:.5rem}}",
      "@media(max-width:430px){.editor-page .urh-user.is-guest{padding:4px 8px;font-size:11.5px}.editor-page .topbar .urh-user.is-signup{display:none}}",
      ".urh-more{display:none}",
      "@media(max-width:640px){.editor-page .urh-more{display:grid;place-items:center;flex:none}}",
      ".urh-menu{position:fixed;top:58px;right:8px;z-index:90;width:min(280px,calc(100vw - 16px));display:grid;gap:2px;padding:8px;border:1px solid var(--border);border-radius:1rem;background:var(--background);box-shadow:var(--shadow-float-value);font:600 14px/1.3 \"Figtree\",sans-serif}",
      ".urh-menu[hidden]{display:none}",
      ".urh-mi{display:block;width:100%;text-align:left;padding:11px 12px;border:0;border-radius:.7rem;background:none;color:var(--foreground);font:inherit;text-decoration:none;cursor:pointer}",
      ".urh-mi:hover,.urh-mi:active{background:var(--muted)}",
      ".urh-mi.em{background:var(--primary);color:var(--primary-foreground);text-align:center}",
      ".urh-mlabel{display:grid;gap:4px;padding:6px 8px 10px;font-size:11px;color:var(--muted-foreground);text-transform:uppercase;letter-spacing:.04em}",
      ".urh-mname{font:600 14px \"Figtree\",sans-serif;text-transform:none;letter-spacing:0;padding:8px 10px;border:1px solid var(--border);border-radius:.6rem;color:var(--foreground);background:var(--background)}",
      ".urh-msep{padding:10px 12px 4px;font-size:11px;color:var(--muted-foreground);text-transform:uppercase;letter-spacing:.04em;border-top:1px solid var(--border);margin-top:6px}",
      ".urh-sheet-x{position:absolute;top:8px;right:8px;z-index:3;width:32px;height:32px;border:0;border-radius:50%;background:var(--muted);color:var(--foreground);font:400 22px/1 sans-serif;cursor:pointer}"
    ].join("\n");
    var style = document.createElement("style");
    style.id = "urhBridgeStyles";
    style.textContent = css;
    document.head.appendChild(style);
  }

  function addBrandLabel() {
    document.querySelectorAll(".logo .logo-text").forEach(function (el) {
      if (el.querySelector(".urh-by")) return;
      var small = document.createElement("small");
      small.className = "urh-by";
      small.textContent = "by UrHome UrFuture";
      el.appendChild(document.createTextNode(" "));
      el.appendChild(small);
    });
  }

  function addBackButton() {
    var href = urhome("make-booking.php");

    // Landing page header
    var headerRow = document.querySelector(".site-header .header-row");
    if (headerRow && !headerRow.querySelector(".urh-back")) {
      var start = headerRow.querySelector(".btn-primary");
      var back = document.createElement("a");
      back.className = "btn-line pill urh-back ml-auto";
      back.href = href;
      back.innerHTML = "<i>&larr;</i> <span>Back to UrHome UrFuture</span>";
      if (start) {
        start.classList.remove("ml-auto");
        headerRow.insertBefore(back, start);
      } else {
        headerRow.appendChild(back);
      }
    }

    // Editor top bar
    var right = document.querySelector(".editor-page .topbar .right");
    if (right && !right.querySelector(".urh-back")) {
      var btn = document.createElement("a");
      btn.className = "btn-pill urh-back";
      btn.href = href;
      btn.title = "Back to UrHome UrFuture";
      btn.innerHTML = "<i>&larr;</i> <span>UrHome UrFuture</span>";
      right.insertBefore(btn, right.firstChild);
    }
  }

  function exitTarget() {
    var back = "admin/dashboard.php";
    try {
      var p = JSON.parse(get("urh_preview_v1") || "null");
      if (p && p.returnTo && /^admin\/[\w.-]+\.(?:php|html)$/.test(p.returnTo)) back = p.returnTo;
    } catch (e) { /* use default */ }
    return back + "?urh_exit_preview=1";
  }

  function addPreviewPill() {
    if (!inPreview || document.getElementById("urhFloorlyPreview")) return;
    var pill = document.createElement("div");
    pill.id = "urhFloorlyPreview";
    pill.setAttribute("role", "status");
    pill.innerHTML =
      "<b>Admin Preview</b><span>Viewing Floorly as a Buyer</span>" +
      '<a href="' + urhome(exitTarget()) + '">Exit Preview</a>';
    document.body.appendChild(pill);
  }

  /* ==================================================================
     LOGGED-IN USER + SEND TO DESIGNER
     ================================================================== */
  var dbReady = null;
  /** Load UrHome's mock database (assets/js/mock-data.js) once. */
  function loadDb() {
    if (window.URH_DB) return Promise.resolve(window.URH_DB);
    if (dbReady) return dbReady;
    dbReady = new Promise(function (resolve) {
      var s = document.createElement("script");
      s.src = urhome("assets/js/mock-data.js");
      s.onload = function () { resolve(window.URH_DB || null); };
      s.onerror = function () { resolve(null); };
      document.head.appendChild(s);
    });
    return dbReady;
  }

  function session() {
    try { return JSON.parse(get("urh_session_v1") || "null"); } catch (e) { return null; }
  }

  /** { role, id, name } of the person logged in to UrHome, or null. */
  function currentUser(db) {
    var s = session();
    if (!s || !s.id || !db) return null;
    var d = db.get(), u = null, name = "";
    if (s.role === "buyer") { u = d.BUYER.find(function (x) { return x.buyerID === s.id; }); name = u && (u.buyerFName + " " + (u.buyerLName || "")).trim(); }
    if (s.role === "admin") { u = d.ADMIN.find(function (x) { return x.adminID === s.id; }); name = u && u.adminName; }
    if (s.role === "designer") { u = (d.DESIGNER || []).find(function (x) { return x.designerID === s.id; }); name = u && u.designerName; }
    return u ? { role: s.role, id: s.id, name: name || s.id } : null;
  }

  function initials(name) {
    return String(name || "?").split(/\s+/).filter(function (w) { return w && !/^(bin|binti|bt|b\.)$/i.test(w); })
      .slice(0, 2).map(function (w) { return w.charAt(0).toUpperCase(); }).join("") || "?";
  }

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  var ROLE_LABEL = { buyer: "Buyer", admin: "Admin", designer: "Designer" };
  var ROLE_HOME = { buyer: "user/dashboard.php", admin: "admin/dashboard.php", designer: "designer/dashboard.php" };

  function loginHref() {
    var here = /editor\.(php|html)/.test(window.location.pathname) ? "floorly/editor.php" : "floorly/index.php";
    return urhome("login.php?next=" + encodeURIComponent(here));
  }

  function signupHref() {
    var here = /editor\.(php|html)/.test(window.location.pathname) ? "floorly/editor.php" : "floorly/index.php";
    return urhome("signup.php?next=" + encodeURIComponent(here));
  }

  function addUserChip(user) {
    var chip = document.createElement("a");
    if (user) {
      chip.className = "urh-user";
      chip.href = urhome(ROLE_HOME[user.role] || "index.php");
      chip.title = "Signed in to UrHome UrFuture as " + user.name;
      var shown = String(user.name).split(/\s+/)[0];
      chip.innerHTML = "<b>" + esc(initials(user.name)) + "</b><span>" + esc(shown) + "<small>" + esc(ROLE_LABEL[user.role] || "") + " account</small></span>";
    } else {
      chip.className = "urh-user is-guest";
      chip.href = loginHref();
      chip.innerHTML = "<span>Log in</span>";
      chip.title = "Log in to UrHome UrFuture to send your design to a designer";
    }
    var chips = [chip];
    if (!user) {
      var join = document.createElement("a");
      join.className = "urh-user is-guest is-signup";
      join.href = signupHref();
      join.innerHTML = "<span>Sign up</span>";
      join.title = "Create a UrHome UrFuture account";
      chips.push(join);
    }
    var headerRow = document.querySelector(".site-header .header-row");
    if (headerRow && !headerRow.querySelector(".urh-user")) {
      var back = headerRow.querySelector(".urh-back");
      var at = back ? back.nextSibling : null;
      chips.forEach(function (c) { headerRow.insertBefore(c, at); });
      return;
    }
    var right = document.querySelector(".editor-page .topbar .right");
    if (right && !right.querySelector(".urh-user")) chips.forEach(function (c) { right.insertBefore(c, right.querySelector(".urh-more")); });
  }

  function today() { return new Date().toISOString().slice(0, 10); }
  function fileNameFor(name) { return (String(name || "floor-plan").trim().replace(/[^\w\- ]+/g, "").replace(/\s+/g, "-").toLowerCase() || "floor-plan") + ".json"; }

  /* ---- the "Send to designer" window ---- */
  function modal(html) {
    var m = document.getElementById("urhSendModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "urhSendModal";
      m.setAttribute("role", "dialog");
      m.setAttribute("aria-modal", "true");
      m.setAttribute("aria-labelledby", "urhSendTitle");
      document.body.appendChild(m);
      m.addEventListener("click", function (e) { if (e.target === m || e.target.closest("[data-close]")) m.hidden = true; });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !m.hidden) m.hidden = true; });
    }
    m.innerHTML = '<div class="box">' + html + "</div>";
    m.hidden = false;
    var f = m.querySelector("input, textarea, .main, .x");
    if (f) f.focus();
    return m;
  }

  function head(title, sub) {
    return '<header><div><h2 id="urhSendTitle">' + esc(title) + "</h2>" + (sub ? "<p>" + esc(sub) + "</p>" : "") + '</div><button type="button" class="x" data-close aria-label="Close">&times;</button></header>';
  }

  var ROOF_NAME = { hip: "Hip roof", gable: "Gable roof", flat: "Flat roof", none: "No roof" };

  function openSend() {
    loadDb().then(function (db) {
      var user = currentUser(db);
      var api = window.FloorlyAPI;
      if (!db || !api) return modal(head("Can't reach UrHome UrFuture", "") + '<div class="body"><p>Open Floorly from the UrHome UrFuture website so it can send your design.</p></div><footer><button type="button" class="ghost" data-close>Close</button></footer>');
      if (!user) {
        return modal(head("Log in to send your design", "Your design is sent to your UrHome UrFuture buyer account.") +
          '<div class="body"><p>Log in (or create a free buyer account), then come back to Floorly and press <b>Send to designer</b> again. Your plan stays saved in this browser.</p></div>' +
          '<footer><button type="button" class="ghost" data-close>Not now</button><a class="main" href="' + esc(loginHref()) + '">Log in</a></footer>');
      }
      if (user.role !== "buyer" || inPreview) {
        return modal(head("Only buyers can send designs", "") + '<div class="body"><p>You are signed in as <b>' + esc(user.name) + "</b> (" + esc(ROLE_LABEL[user.role] || user.role) + ")." +
          (inPreview ? " In Admin Preview nothing is sent." : " Log in with a buyer account to send a design to a designer.") + '</p></div><footer><button type="button" class="ghost" data-close>Close</button></footer>');
      }
      var info = api.info();
      if (info.empty) {
        return modal(head("Your plan is empty", "") + '<div class="body"><p>Draw some walls (or start from a plan in <b>Templates</b>) before sending it to a designer.</p></div><footer><button type="button" class="ghost" data-close>OK</button></footer>');
      }
      // A lot size is required before sending (free-design users choose it now).
      var lotStep = info.lot ? Promise.resolve(info.lot) : api.requireLot();
      lotStep.then(function (lot) {
        if (!lot) return; // cancelled
        info = api.info();
        if (!info.fits) {
          return modal(head("Your design goes outside your lot", "") + '<div class="body"><p>Move or shrink the rooms so everything sits inside your ' + esc(info.lot.size) + " lot, then send again.</p></div><footer><button type=\"button\" class=\"ghost\" data-close>OK</button></footer>");
        }
        modal(head("Preparing your design…", "Taking pictures of every level.") + '<div class="body"><div class="pic"><span>Please wait a moment…</span></div></div>');
        api.pictures().then(function (pics) { showSend(db, user, api.info(), pics || []); });
      });
    });
  }

  function showSend(db, user, info, pics) {
    var nameInput = document.getElementById("projectName");
    var name = (nameInput && nameInput.value.trim()) || info.name || "My design";
    var projectKey = (info.id || "floorly") + "|" + name.toLowerCase(); // same Floorly plan + same name = a new version
    var d = db.get();
    var existing = d.CUSTOMIZATION.filter(function (c) { return c.buyerID === user.id && c.uiFloorlyProject === projectKey; })
      .sort(function (a, b) { return a.submittedDate < b.submittedDate ? 1 : -1; })[0];
    var asVersion = existing && existing.status !== "Approved";
    var levelsTxt = info.floors + " floor" + (info.floors === 1 ? "" : "s");
    // Built-up size from the rooms on every floor, and the build time (6 months minimum)
    var sqft = Math.round(Number(info.m2 || 0) * (db.SQFT_PER_M2 || 10.7639));
    var builtFloors = (info.levels || []).filter(function (l) { return Number(l.m2 || 0) > 0; }).length || 1;
    var months = db.buildMonths ? db.buildMonths(sqft, builtFloors) : 6;
    var cost = db.costRange ? db.costRange(sqft) : { min: 0, max: 0, rateMin: 0, rateMax: 0 };
    /* What the price pays for: materials (cement, bricks, timber...), labour and the contractor */
    function pkgHtml(cr) {
      if (!db.breakdownFromRange || !cr.min) return "";
      var rows = db.breakdownFromRange(cr.min, cr.max);
      var money = function (a, b) { return rm(a) + (b > a ? " – " + rm(b) : ""); };
      var grp = function (g) { return rows.filter(function (r) { return r.group === g; }).reduce(function (t, r) { return [t[0] + r.min, t[1] + r.max, t[2] + r.share]; }, [0, 0, 0]); };
      var m = grp("Materials"), l = grp("Labour"), c = grp("Contractor & site");
      return '<details class="pkg"><summary>What\'s in the price? <span>Materials ' + m[2] + '% · Labour ' + l[2] + '% · Contractor ' + c[2] + '%</span></summary>' +
        '<div class="split"><span><b>Materials</b>' + money(m[0], m[1]) + '</span><span><b>Labour</b>' + money(l[0], l[1]) + '</span><span><b>Contractor &amp; site</b>' + money(c[0], c[1]) + '</span></div>' +
        '<ul>' + rows.map(function (r) { return '<li><div><b>' + esc(r.name) + ' <i>' + r.share + '%</i></b><small>' + esc(r.items) + '</small></div><span>' + money(r.min, r.max) + '</span></li>'; }).join("") + '</ul>' +
        '<p>Not included: land, architect and engineer fees, council permits, furniture and appliances.</p></details>';
    }
    var rm = function (v) { return "RM " + Number(v || 0).toLocaleString("en-MY"); };
    var thumbs = pics.length ? '<div class="thumbs">' + pics.map(function (p, i) {
      return '<button type="button" class="thumb' + (i === 0 ? " on" : "") + '" data-pic="' + i + '"><img src="' + p.image + '" alt=""><span>' + esc(p.label) + "</span></button>";
    }).join("") + "</div>" : "";
    var m = modal(head(asVersion ? "Send a new version" : "Send to a designer",
        asVersion ? "This adds version " + ((existing.revisions || []).length + 1) + " to “" + existing.designName + "” (" + existing.customizationID + ")." : "A UrHome UrFuture designer will review your plan and give you a cost estimate.") +
      '<div class="body">' +
        '<div class="pic">' + (pics[0] ? '<img id="urhSendPic" src="' + pics[0].image + '" alt="Picture of your design">' : "<span>Picture not available</span>") + "</div>" + thumbs +
        '<div class="facts"><span>' + esc(levelsTxt) + "</span><span>" + esc(ROOF_NAME[info.roof] || "No roof") + "</span>" + (info.m2 ? "<span>" + sqft.toLocaleString("en-MY") + " sq ft built-up (" + info.m2 + " m²)</span>" : "") +
          "<span>About " + months + " months to build</span>" + (cost.min ? "<span>Est. " + rm(cost.min) + (cost.max > cost.min ? " – " + rm(cost.max) : "") + "</span>" : "") + "</div>" +
        (cost.min ? '<p class="eta">Estimated building cost: <b>' + rm(cost.min) + (cost.max > cost.min ? " – " + rm(cost.max) : "") + "</b> (" + sqft.toLocaleString("en-MY") + " sq ft × RM " + cost.rateMin + (cost.rateMax > cost.rateMin ? "–" + cost.rateMax : "") + " per sq ft). This is a full build package: materials, labour and the contractor. Land, fees and permits are extra. Your designer confirms the final estimate.</p>" + pkgHtml(cost) : "") +
        '<p class="eta">Estimated Completion Date: <b>' + months + " months after your design is approved</b>" + (db.addMonths ? " (about " + esc(new Date(db.addMonths(db.todayIso(), months) + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })) + " if approved today)" : "") + ".</p>" +
        '<div class="lotbox"><b>Your land:</b> ' + esc(info.lot.name) + " · " + esc(info.lot.size) +
          '<br><span class="ok">✓ Your design fits inside this lot on every level.</span>' +
          '<label class="chk"><input type="checkbox" id="urhLotOk"> I confirm this is the size of my bungalow lot (as on my geran tanah).</label>' +
          '<button type="button" class="link" id="urhLotChange">Change lot size</button></div>' +
        '<label for="urhSendName">Design name</label><input id="urhSendName" maxlength="60" value="' + esc(asVersion ? existing.designName : name) + '"' + (asVersion ? " readonly" : "") + ">" +
        '<label for="urhSendNotes">' + (asVersion ? "What did you change?" : "Notes for the designer") + "</label>" +
        '<textarea id="urhSendNotes" rows="3" maxlength="500" placeholder="' + (asVersion ? "e.g. Moved the kitchen wall as you asked." : "e.g. Rumah banglo for a family of five, bigger master bedroom upstairs.") + '"></textarea>' +
        '<p class="note">This is your own Rumah Banglo design on your own land. It is not linked to an existing home: existing homes keep the developer’s layout.</p>' +
      "</div>" +
      '<footer><button type="button" class="ghost" data-close>Cancel</button><button type="button" class="main" id="urhSendGo">' + (asVersion ? "Send new version" : "Send to designer") + "</button></footer>");

    m.querySelectorAll("[data-pic]").forEach(function (b) {
      b.addEventListener("click", function () {
        m.querySelectorAll("[data-pic]").forEach(function (x) { x.classList.toggle("on", x === b); });
        m.querySelector("#urhSendPic").src = pics[Number(b.getAttribute("data-pic"))].image;
      });
    });
    m.querySelector("#urhLotChange").addEventListener("click", function () {
      m.hidden = true;
      window.FloorlyAPI.requireLot().then(function (lot) { if (lot) openSend(); else m.hidden = false; });
    });

    m.querySelector("#urhSendGo").addEventListener("click", function () {
      var btn = this;
      var nm = m.querySelector("#urhSendName"), notes = m.querySelector("#urhSendNotes"), ok = m.querySelector("#urhLotOk");
      [].slice.call(m.querySelectorAll(".err")).forEach(function (e) { e.remove(); });
      function err(el, msg) { var s = document.createElement("span"); s.className = "err"; s.textContent = msg; el.parentNode.insertBefore(s, el.nextSibling); el.focus(); }
      if (!ok.checked) return err(ok.parentNode, "Please confirm your lot size.");
      if (!nm.value.trim()) return err(nm, "Give your design a name.");
      if (!notes.value.trim()) return err(notes, asVersion ? "Tell the designer what you changed." : "Add a short note so the designer knows what you want.");
      btn.disabled = true; btn.textContent = "Sending...";
      var note = "Sent from Floorly: " + levelsTxt + ", " + (ROOF_NAME[info.roof] || "no roof").toLowerCase() + (info.m2 ? ", " + info.m2 + " m²" : "") + ", on a " + info.lot.size + " lot.";
      var details = {
        lot_label: info.lot.name, lot_width_ft: info.lot.wFt, lot_length_ft: info.lot.lFt, lot_sqft: info.lot.sqft,
        is_free_design: info.freeDesign ? 1 : 0, floor_count: builtFloors, roof_style: info.roof,
        calculated_builtup_sqft: sqft, estimated_duration_months: months, estimated_completion_date: "",
        estimated_cost_min: cost.min, estimated_cost_max: cost.max
      };
      var images = pics.map(function (p) { return { label: p.label, image: p.image }; });
      var all = db.get(), id, saved = true;
      try {
        if (asVersion) {
          var c = all.CUSTOMIZATION.find(function (x) { return x.customizationID === existing.customizationID; });
          var v = (c.revisions || []).length + 1;
          Object.assign(c, details);
          c.revisions = (c.revisions || []).concat([{ version: v, date: today(), note: notes.value.trim() + " (" + note + ")", fileName: fileNameFor(c.designName).replace(".json", "-v" + v + ".json"), image: images[0] ? images[0].image : "", images: images }]);
          c.feedback = (c.feedback || []).concat([{ date: today(), author: "system", text: "You sent version " + v + " from Floorly." + (c.designerID ? " Status changed to In Review." : "") }]);
          c.status = c.designerID ? "In Review" : "Pending Assignment";
          id = c.customizationID;
        } else {
          id = db.nextId("CUSTOMIZATION", "customizationID", "CU");
          all.CUSTOMIZATION.push(Object.assign({
            customizationID: id, buyerID: user.id, propertyID: "", bookingID: "",
            designName: nm.value.trim(), buyerNotes: notes.value.trim(), planImage: "",
            submittedDate: today(), status: "Pending Assignment", designerID: "", costEstimate: 0,
            feedback: [], uiFloorlyProject: projectKey,
            revisions: [{ version: 1, date: today(), note: note, fileName: fileNameFor(nm.value), image: images[0] ? images[0].image : "", images: images }]
          }, details));
        }
        db.save(all);
      } catch (e) { saved = false; }
      if (!saved) {
        btn.disabled = false; btn.textContent = "Try again";
        return err(notes, "Your browser storage is full, so the design could not be saved. Delete an old design and try again.");
      }
      modal(head("Design sent!", "") +
        '<div class="body done"><div class="tick">✓</div><p><b>' + esc(asVersion ? existing.designName : nm.value.trim()) + "</b> (" + esc(id) + ") is in your Customization Status, with pictures of " + images.length + " view" + (images.length === 1 ? "" : "s") + ".<br>" +
        (asVersion ? "Your designer has been told about the new version." : "Our admin team will assign a designer, who will review it and give you a cost estimate.") + "</p></div>" +
        '<footer><button type="button" class="ghost" data-close>Keep designing</button><a class="main" href="' + esc(urhome("user/customization-status.php?id=" + encodeURIComponent(id))) + '">View status</a></footer>');
    });
  }

  function addSendButton() {
    var right = document.querySelector(".editor-page .topbar .right");
    if (!right || right.querySelector(".urh-send")) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "btn-pill urh-send";
    b.title = "Send this plan to a UrHome UrFuture designer";
    b.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg> <span>Send to designer</span>';
    b.addEventListener("click", openSend);
    var newBtn = right.querySelector("#newBtn");
    right.insertBefore(b, newBtn || null);
  }

  /* ---- Phone: a "More" menu for the buttons that don't fit, and a close button on panels ---- */
  function addPhoneMenu() {
    var right = document.querySelector(".editor-page .topbar .right");
    if (!right || right.querySelector(".urh-more")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "icon-btn urh-more";
    btn.setAttribute("aria-label", "More options");
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
    right.appendChild(btn);
    var menu = document.createElement("div");
    menu.className = "urh-menu";
    menu.hidden = true;
    document.body.appendChild(menu);

    function close() { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    function open() {
      var nameBox = document.getElementById("projectName");
      var chips = [].slice.call(document.querySelectorAll(".editor-page .topbar .urh-user"));
      var acct = chips.map(function (c) {
        var t = c.classList.contains("is-guest") ? c.textContent.trim() : "My account (" + c.querySelector("span").firstChild.textContent + ")";
        return '<a class="urh-mi' + (c.classList.contains("is-signup") ? " em" : "") + '" href="' + esc(c.href) + '">' + esc(t) + "</a>";
      }).join("");
      menu.innerHTML =
        (nameBox ? '<label class="urh-mlabel">Project name<input type="text" class="urh-mname" value="' + esc(nameBox.value) + '"></label>' : "") +
        '<button type="button" class="urh-mi em" data-m="send">Send to designer</button>' +
        '<button type="button" class="urh-mi" data-m="new">New project</button>' +
        '<a class="urh-mi" href="' + esc(urhome("make-booking.php")) + '">&larr; Back to UrHome UrFuture</a>' +
        (acct ? '<div class="urh-msep">Account</div>' + acct : "");
      menu.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      var nm = menu.querySelector(".urh-mname");
      if (nm) nm.addEventListener("input", function () {
        nameBox.value = nm.value;
        nameBox.dispatchEvent(new Event("input", { bubbles: true }));
        nameBox.dispatchEvent(new Event("change", { bubbles: true }));
      });
    }
    btn.addEventListener("click", function (e) { e.stopPropagation(); if (menu.hidden) open(); else close(); });
    menu.addEventListener("click", function (e) {
      var b = e.target.closest("[data-m]");
      if (!b) return;
      close();
      if (b.dataset.m === "send") openSend();
      else if (b.dataset.m === "new") { var n = document.getElementById("newBtn"); if (n) n.click(); }
    });
    document.addEventListener("pointerdown", function (e) { if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) close(); });
    window.addEventListener("resize", close);

    // Panels on a phone: always give them a close button
    var panel = document.getElementById("panel");
    if (panel) {
      var addX = function () {
        if (panel.hidden || window.innerWidth > 640 || panel.querySelector('[data-action="close-panel"]')) return;
        var x = document.createElement("button");
        x.type = "button";
        x.className = "urh-sheet-x";
        x.setAttribute("data-action", "close-panel");
        x.setAttribute("aria-label", "Close panel");
        x.innerHTML = "&times;";
        panel.appendChild(x);
      };
      new MutationObserver(addX).observe(panel, { childList: true, attributes: true, attributeFilter: ["hidden"] });
      // picking a template on a phone: close the sheet so the plan can be seen
      panel.addEventListener("click", function (e) {
        if (window.innerWidth > 640 || !e.target.closest('[data-action="template"]')) return;
        setTimeout(function () {
          var x = panel.hidden ? null : panel.querySelector('[data-action="close-panel"]');
          if (x) x.click();
          setTimeout(function () { var f = document.getElementById("zoomFit"); if (f) f.click(); }, 80);
        }, 60);
      });
      addX();
    }
  }

  function init() {
    injectStyles();
    addBrandLabel();
    addBackButton();
    addPreviewPill();
    addSendButton();
    addPhoneMenu();
    loadDb().then(function (db) { addUserChip(currentUser(db)); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window, document);

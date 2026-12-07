/**
 * URHOME URFUTURE — MOCK SESSION, ROLES, NAVIGATION & PREVIEW MODE (UI phase)
 * --------------------------------------------------------------------------
 * Load AFTER assets/js/mock-data.js on every page:
 *   <script src="assets/js/mock-data.js"></script>
 *   <script src="assets/js/urhome-session.js"></script>
 *
 * What it does
 *   - Fake log in / sign up on login.php and signup.php (checks mock data)
 *   - Swaps the nav "Log in / Sign up" buttons for "Make a Booking / My Account"
 *     once a Buyer is logged in (same classes, so your existing look is kept)
 *   - Protects pages: <body data-urh-require="buyer"> or "admin"
 *   - Roles: buyer (user/), admin (admin/), designer (designer/)
 *   - Admin "View as Buyer" / "View as Designer" preview: top banner + Exit Preview button
 *   - Builds links to the Floorly customization module in D:\floorly
 *
 * Later (PHP phase): replace login/signup handlers with form posts to PHP,
 * and read the session from $_SESSION instead of localStorage.
 */
(function (window, document) {
  "use strict";

  /* ==========================================================================
     CONFIG — the ONLY line to change when the folders move
     Path from THIS project's root folder to the Floorly folder.
       Floorly lives inside the project: D:\urhome-fyp\urhome\floorly\   = "floorly/"
       XAMPP: copy BOTH folders into htdocs (htdocs\urhome + htdocs\floorly)
       and this same value keeps working.
     ========================================================================== */
  var FLOORLY_PATH = "floorly/";

  /* Where each role lands after logging in (pages inside the project root). */
  var ROLE_HOME = {
    buyer: "user/dashboard.php",
    admin: "admin/dashboard.php",
    designer: "designer/dashboard.php"
  };

  var SESSION_KEY = "urh_session_v1";
  var PREVIEW_KEY = "urh_preview_v1";

  /* Project root = the folder that contains /js/urhome-session.js */
  var scriptEl = document.currentScript ||
    document.querySelector('script[src*="urhome-session.js"]');
  var ROOT = new URL("../../", scriptEl ? scriptEl.src : window.location.href).href;   // assets/js/ -> urhome/

  var memory = {};

  function storeGet(key) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return memory[key] || null;
    }
  }

  function storeSet(key, value) {
    memory[key] = value;
    try {
      if (value === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* storage blocked: memory only */ }
  }

  function db() {
    return window.URH_DB;
  }

  /* ==========================================================================
     PUBLIC HELPERS
     ========================================================================== */
  var URH = {
    root: ROOT,

    url: function (path) {
      return new URL(path || "", ROOT).href;
    },

    floorlyUrl: function (page) {
      var target = new URL(FLOORLY_PATH + (page || "index.php"), ROOT);
      target.searchParams.set("from", "urhome");
      target.searchParams.set("urh_root", ROOT);
      if (URH.isPreview()) target.searchParams.set("urh_preview", "1");
      return target.href;
    },

    session: function () {
      return storeGet(SESSION_KEY);
    },

    ROLE_HOME: ROLE_HOME,

    home: function (role) {
      return URH.url(ROLE_HOME[role] || "index.php");
    },

    isPreview: function () {
      var s = URH.session();
      var p = storeGet(PREVIEW_KEY);
      return !!(s && s.role === "admin" && p && p.active);
    },

    /** "buyer" or "designer" while an admin previews; "" otherwise. */
    previewRole: function () {
      if (!URH.isPreview()) return "";
      return storeGet(PREVIEW_KEY).role || "buyer";
    },

    /** Role the visitor is acting as right now (preview counts as the previewed role). */
    actingRole: function () {
      var s = URH.session();
      if (!s) return "guest";
      return URH.previewRole() || s.role;
    },

    /** The Buyer whose data is shown: the logged-in buyer, or the previewed one. */
    currentBuyer: function () {
      var s = URH.session();
      if (!s || !db()) return null;
      if (s.role === "buyer") return db().getBuyer(s.id);
      if (URH.previewRole() === "buyer") {
        var p = storeGet(PREVIEW_KEY);
        return db().getBuyer(p.buyerID) || db().get().BUYER[0] || null;
      }
      return null;
    },

    /** The Designer whose data is shown: the logged-in designer, or the previewed one. */
    currentDesigner: function () {
      var s = URH.session();
      if (!s || !db()) return null;
      if (s.role === "designer") return db().getDesigner(s.id);
      if (URH.previewRole() === "designer") {
        var p = storeGet(PREVIEW_KEY);
        return db().getDesigner(p.designerID) || db().get().DESIGNER[0] || null;
      }
      return null;
    },

    currentAdmin: function () {
      var s = URH.session();
      return s && s.role === "admin" && db() ? db().getAdmin(s.id) : null;
    },

    login: function (role, id) {
      storeSet(SESSION_KEY, { role: role, id: id, at: new Date().toISOString() });
      storeSet(PREVIEW_KEY, null);
    },

    logout: function () {
      if (window.URH_API) window.URH_API.logout();   // end the PHP session too
      storeSet(SESSION_KEY, null);
      storeSet(PREVIEW_KEY, null);
      window.location.href = URH.url("index.php");
    },

    /** Pages an admin can start a Buyer preview on (used by the admin switcher). */
    PREVIEW_STARTS: [
      { key: "account",  page: "user/dashboard.php",     icon: "far fa-user",           label: "Buyer Dashboard",        desc: "Welcome card and the Make a Booking button" },
      { key: "choice",   page: "make-booking.php",       icon: "fas fa-calendar-check", label: "Make a Booking",       desc: "EXISTING HOME vs CUSTOMIZE HOME choice screen" },
      { key: "existing", page: "existing-homes.php",     icon: "fas fa-house",          label: "Existing Homes",       desc: "The 8 properties a buyer can book" },
      { key: "property", page: "property.php?id=P001",   icon: "far fa-images",         label: "Property details",     desc: "Photo collage, at-a-glance specs and Book Now card" },
      { key: "book",     page: "book.php?id=P008",       icon: "fas fa-file-signature", label: "Book Now form",        desc: "Buyer details and booking confirmation" },
      { key: "floorly",  page: "floorly",                 icon: "fas fa-pen-ruler",      label: "Customize Home flow",  desc: "Floorly by UrHome UrFuture designer" },
      { key: "status",   page: "user/my-bookings.php",   icon: "fas fa-list-check",     label: "My Bookings",          desc: "Bookings, price breakdown and booking slip" },
      { key: "custom",   page: "user/customization-status.php", icon: "fas fa-pen-ruler", label: "Customization status", desc: "Designer feedback and revision upload" }
    ],

    /** Pages an admin can start a Designer preview on. */
    DESIGNER_STARTS: [
      { key: "dashboard", page: "designer/dashboard.php",         icon: "fas fa-gauge-high",  label: "Designer Dashboard", desc: "Task queue and overview cards" },
      { key: "requests",  page: "designer/assigned-requests.php", icon: "fas fa-inbox",       label: "Assigned Requests",  desc: "Review buyer plans, set cost, give feedback" }
    ],

    /**
     * Admin only: start viewing the site as a Buyer.
     * landingPage: a page path, a PREVIEW_STARTS key, or "floorly".
     */
    startPreview: function (buyerID, landingPage) {
      var s = URH.session();
      if (!s || s.role !== "admin") return;
      var buyer = buyerID || (db() && db().get().BUYER[0] ? db().get().BUYER[0].buyerID : "U-0001");
      var here = relativeToRoot();
      storeSet(PREVIEW_KEY, {
        active: true,
        role: "buyer",
        buyerID: buyer,
        startedAt: new Date().toISOString(),
        returnTo: here.indexOf("admin/") === 0 ? here : ROLE_HOME.admin
      });
      var start = URH.PREVIEW_STARTS.find(function (p) { return p.key === landingPage; });
      var page = start ? start.page : (landingPage || ROLE_HOME.buyer);
      window.location.href = page === "floorly" ? URH.floorlyUrl("index.php") : URH.url(page);
    },

    /** Admin only: start viewing the Designer dashboard as one designer. */
    startDesignerPreview: function (designerID, landingPage) {
      var s = URH.session();
      if (!s || s.role !== "admin") return;
      var all = db() ? db().get().DESIGNER : [];
      var designer = designerID || (all[0] ? all[0].designerID : "DS001");
      var here = relativeToRoot();
      storeSet(PREVIEW_KEY, {
        active: true,
        role: "designer",
        designerID: designer,
        startedAt: new Date().toISOString(),
        returnTo: here.indexOf("admin/") === 0 ? here : ROLE_HOME.admin
      });
      var start = URH.DESIGNER_STARTS.find(function (p) { return p.key === landingPage; });
      window.location.href = URH.url(start ? start.page : (landingPage || ROLE_HOME.designer));
    },

    /** Leave preview and go back to the admin page where it started. */
    exitPreview: function () {
      var p = storeGet(PREVIEW_KEY);
      var back = p && p.returnTo && /^admin\/[\w.-]+\.(?:php|html)(\?[^#]*)?$/.test(p.returnTo) ? p.returnTo : ROLE_HOME.admin;
      // Admin pages were renamed: send old saved return pages to the new names
      var RENAMED = { "index.php": "dashboard.php", "properties.html": "manage-properties.php", "bookings.html": "manage-bookings.php", "users.html": "manage-users.php" };
      back = back.replace(/^admin\/([\w.-]+\.html)/, function (m, f) { return "admin/" + (RENAMED[f] || f); }).replace(/^(admin\/[\w.-]+)\.html/, "$1.php");
      storeSet(PREVIEW_KEY, null);
      window.location.href = URH.url(back);
    },

    formatRM: function (value) {
      var n = Number(value) || 0;
      return "RM " + n.toLocaleString("en-MY");
    },

    formatDate: function (iso) {
      if (!iso) return "-";
      var d = new Date(iso + (iso.length === 10 ? "T00:00:00" : ""));
      if (isNaN(d)) return iso;
      return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    },

    statusClass: function (status) {
      return "urh-status urh-status--" + String(status || "").toLowerCase().replace(/[^a-z]+/g, "-");
    },

    escape: function (value) {
      return String(value == null ? "" : value)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
  };

  window.URH = URH;

  /* ==========================================================================
     SMALL INJECTED STYLES (banner + auth messages) — uses your theme colours
     ========================================================================== */
  function injectStyles() {
    if (document.getElementById("urhSessionStyles")) return;
    var css = [
      "#urhPreviewBanner{position:fixed;top:0;left:0;right:0;height:44px;z-index:1100;display:flex;align-items:center;justify-content:center;gap:14px;padding:0 16px;background:#660033;color:#fff4e7;font-family:'Plus Jakarta Sans',sans-serif;font-size:14px;box-shadow:0 6px 18px rgba(102,0,51,.25)}",
      "#urhPreviewBanner .urh-pb-label{display:flex;align-items:center;gap:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      "#urhPreviewBanner .urh-pb-tag{font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:12px;background:rgba(255,244,231,.16);padding:3px 10px;border-radius:999px}",
      "#urhPreviewBanner button{flex-shrink:0;border:none;cursor:pointer;background:#fcc07d;color:#552523;font-weight:700;font-size:13px;padding:7px 16px;border-radius:999px;font-family:inherit;transition:transform .2s ease}",
      "#urhPreviewBanner button:hover{transform:translateY(-1px)}",
      "#urhPreviewBanner .urh-pb-jumps{display:flex;gap:4px;padding-left:12px;border-left:1px solid rgba(255,244,231,.2)}",
      "#urhPreviewBanner .urh-pb-jumps a{color:rgba(255,244,231,.82);font-size:12.5px;font-weight:600;padding:5px 10px;border-radius:999px;white-space:nowrap}",
      "#urhPreviewBanner .urh-pb-jumps a:hover{background:rgba(255,244,231,.12);color:#fff4e7}",
      "@media (max-width:1100px){#urhPreviewBanner .urh-pb-jumps{display:none}}",
      "body.urh-preview{padding-top:44px}",
      "body.urh-preview #mainNav{top:44px}",
"#mainNav .nav-auth-btn.urh-nav-book{background-color:#660033;color:#fff4e7}",
      ".nav-auth-btn.urh-nav-bell{position:relative;display:inline-flex;align-items:center;justify-content:center;width:42px;padding-left:0;padding-right:0;background:#fff4e7;color:#660033;border:1px solid rgba(102,0,51,.18)}",
      ".urh-nav-bell .urh-bell-n{position:absolute;top:-6px;right:-6px;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:#ef5d61;color:#fff;font-size:11px;font-weight:800;line-height:18px;text-align:center;border:2px solid #fff}",
      ".urh-auth-msg{margin:-4px 0 14px;padding:10px 14px;border-radius:12px;font-size:.92rem;line-height:1.45}",
      ".urh-auth-msg.is-error{background:rgba(239,93,97,.12);color:#660033;border:1px solid rgba(239,93,97,.35)}",
      ".urh-auth-msg.is-ok{background:#d8f0e7;color:#24533f;border:1px solid rgba(36,83,63,.2)}",
      ".urh-email-taken{display:block;position:relative;margin-top:6px;padding-left:22px;font-size:.84rem;font-weight:600;line-height:1.4;color:#b3262f}",
      ".urh-email-taken::before{content:'!';position:absolute;left:0;top:1px;display:grid;place-items:center;width:16px;height:16px;border-radius:50%;background:#b3262f;color:#fff;font-size:11px;font-weight:800}",
      ".urh-email-taken[hidden]{display:none}",
      ".urh-email-taken a{color:#660033;text-decoration:underline}",
      "input.is-taken{box-shadow:0 0 0 2px rgba(179,38,47,.55) !important}",
      ".urh-auth-msg[hidden]{display:none}",
      "@media (max-width:640px){#urhPreviewBanner{font-size:12.5px;gap:8px}#urhPreviewBanner .urh-pb-tag{display:none}}",
      /* good-news pop-up (approvals, keys) */
      "#urhPops{position:fixed;top:84px;right:20px;z-index:1200;display:flex;flex-direction:column;gap:12px;width:min(380px,calc(100vw - 32px));pointer-events:none;font-family:'Plus Jakarta Sans',sans-serif}",
      ".urh-pop{pointer-events:auto;position:relative;overflow:hidden;display:grid;grid-template-columns:48px 1fr;gap:4px 14px;padding:16px 16px 18px;border-radius:18px;background:#fff;color:#34212b;border:1px solid rgba(102,0,51,.14);box-shadow:0 18px 44px rgba(102,0,51,.22);animation:urhPopIn .45s cubic-bezier(.2,1.3,.4,1) both}",
      ".urh-pop.is-out{animation:urhPopOut .3s ease forwards}",
      ".urh-pop-icon{grid-row:1/span 3;width:48px;height:48px;border-radius:14px;display:grid;place-items:center;font-size:1.3rem;background:linear-gradient(135deg,#660033,#8a1f4f);color:#fcc07d;animation:urhPopRing 1.2s ease .3s 2}",
      ".urh-pop-tag{font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#d65d47}",
      ".urh-pop strong{font-size:1.02rem;color:#660033;line-height:1.3}",
      ".urh-pop p{margin:2px 0 0;font-size:.86rem;line-height:1.5;color:#5f4a54}",
      ".urh-pop-actions{grid-column:2;display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}",
      ".urh-pop-actions a{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;background:#660033;color:#fff4e7;font-weight:700;font-size:.84rem;text-decoration:none}",
      ".urh-pop-actions button{border:0;background:none;cursor:pointer;font:inherit;font-size:.82rem;font-weight:700;color:#8a7380;padding:6px 4px}",
      ".urh-pop-actions button:hover{color:#660033}",
      ".urh-pop-x{position:absolute;top:8px;right:10px;border:0;background:none;cursor:pointer;font-size:18px;line-height:1;color:#8a7380;padding:4px}",
      ".urh-pop-bar{position:absolute;left:0;bottom:0;height:3px;background:linear-gradient(90deg,#fcc07d,#d65d47);animation:urhPopBar 15s linear forwards}",
      ".urh-pop:hover .urh-pop-bar{animation-play-state:paused}",
      "@keyframes urhPopIn{from{opacity:0;transform:translateX(40px) scale(.96)}to{opacity:1;transform:none}}",
      "@keyframes urhPopOut{to{opacity:0;transform:translateX(40px)}}",
      "@keyframes urhPopBar{from{width:100%}to{width:0}}",
      "@keyframes urhPopRing{0%,100%{transform:rotate(0)}20%{transform:rotate(-12deg)}40%{transform:rotate(10deg)}60%{transform:rotate(-6deg)}80%{transform:rotate(4deg)}}",
      "body.urh-preview #urhPops{top:128px}",
      "@media (max-width:640px){#urhPops{top:72px;right:16px}}",
      "@media (prefers-reduced-motion:reduce){.urh-pop,.urh-pop-icon,.urh-pop-bar{animation:none}}"
    ].join("\n");
    var style = document.createElement("style");
    style.id = "urhSessionStyles";
    style.textContent = css;
    document.head.appendChild(style);
  }

  /* ==========================================================================
     QUERY PARAMS (coming back from Floorly)
     ========================================================================== */
  function handleQueryParams() {
    var params = new URLSearchParams(window.location.search);
    if (params.get("urh_exit_preview") === "1") {
      storeSet(PREVIEW_KEY, null);
    }
  }

  /* ==========================================================================
     PAGE GUARDS  <body data-urh-require="buyer|admin">
     ========================================================================== */
  function relativeToRoot() {
    var here = window.location.href.split("#")[0];
    return here.indexOf(ROOT) === 0 ? here.slice(ROOT.length) : "index.php";
  }

  function guardPage() {
    var need = document.body.getAttribute("data-urh-require");
    if (!need) return true;
    var s = URH.session();

    if (!s) {
      window.location.replace(URH.url("login.php?next=" + encodeURIComponent(relativeToRoot())));
      return false;
    }

    if (need === "admin") {
      if (s.role !== "admin") {
        window.location.replace(URH.home(s.role));
        return false;
      }
      if (URH.isPreview()) storeSet(PREVIEW_KEY, null); // opening an admin page ends preview
      return true;
    }

    // buyer / designer pages: the real role, or an admin previewing that role
    if (s.role === need || URH.previewRole() === need) return true;
    window.location.replace(URH.home(URH.actingRole()));
    return false;
  }

  /* ==========================================================================
     NAVIGATION — swap Log in / Sign up once logged in (keeps existing classes)
     ========================================================================== */
  function updateNav() {
    var s = URH.session();
    if (!s) {
      // Guests can browse and start a booking; login is asked at Book Now
      document.querySelectorAll(".nav-auth-actions").forEach(function (box) {
        if (box.querySelector(".urh-nav-book")) return;
        box.insertAdjacentHTML("afterbegin",
          '<a href="' + URH.url("make-booking.php") + '" class="nav-auth-btn urh-nav-book"><i class="fas fa-calendar-check"></i>&nbsp; Make a Booking</a>');
      });
      document.querySelectorAll(".side-nav-menu").forEach(function (menu) {
        if (menu.querySelector("[data-urh-added]")) return;
        [
          ["make-booking.php", "fas fa-calendar-check", "Make a Booking", ""],
          ["login.php", "fas fa-right-to-bracket", "Log in", " side-auth"],
          ["signup.php", "fas fa-user-plus", "Sign up", " side-auth side-auth--signup"]
        ].forEach(function (item) {
          var li = document.createElement("li");
          li.setAttribute("data-urh-added", "");
          li.innerHTML = '<a href="' + URH.url(item[0]) + '" class="side-link' + item[3] + '"><i class="' + item[1] + '"></i> <span>' + item[2] + "</span></a>";
          menu.appendChild(li);
        });
      });
      return;
    }

    var role = URH.actingRole();
    var desktopHtml, sideItems;

    if (role === "buyer") {
      var buyerNow = URH.currentBuyer();
      var unread = buyerNow && window.URH_DB && window.URH_DB.unreadCount ? window.URH_DB.unreadCount(buyerNow.buyerID) : 0;
      desktopHtml =
        '<a href="' + URH.url("user/dashboard.php#alerts") + '" class="nav-auth-btn urh-nav-bell" aria-label="Notifications' + (unread ? ", " + unread + " unread" : "") + '" title="Notifications"><i class="fas fa-bell"></i>' +
          (unread ? '<span class="urh-bell-n">' + (unread > 9 ? "9+" : unread) + "</span>" : "") + "</a>" +
        '<a href="' + URH.url("make-booking.php") + '" class="nav-auth-btn nav-auth-login"><i class="fas fa-calendar-check"></i>&nbsp; Make a Booking</a>' +
        '<a href="' + URH.home("buyer") + '" class="nav-auth-btn nav-auth-signup"><i class="far fa-user"></i>&nbsp; My Account</a>';
      sideItems = [
        ["user/dashboard.php#alerts", "fas fa-bell", "Notifications" + (unread ? " (" + unread + ")" : "")],
        ["make-booking.php", "fas fa-calendar-check", "Make a Booking"],
        [ROLE_HOME.buyer, "far fa-user", "My Account"]
      ];
    } else if (role === "designer") {
      desktopHtml =
        '<a href="' + URH.home("designer") + '" class="nav-auth-btn nav-auth-login"><i class="fas fa-pen-ruler"></i>&nbsp; Designer Studio</a>' +
        '<a href="#" class="nav-auth-btn nav-auth-signup" data-urh-logout>Log out</a>';
      sideItems = [[ROLE_HOME.designer, "fas fa-pen-ruler", "Designer Studio"]];
    } else {
      desktopHtml =
        '<a href="' + URH.home("admin") + '" class="nav-auth-btn nav-auth-login"><i class="fas fa-gauge"></i>&nbsp; Admin Dashboard</a>' +
        '<a href="#" class="nav-auth-btn nav-auth-signup" data-urh-logout>Log out</a>';
      sideItems = [[ROLE_HOME.admin, "fas fa-gauge", "Admin Dashboard"]];
    }

    document.querySelectorAll(".nav-auth-actions").forEach(function (box) {
      box.innerHTML = desktopHtml;
    });

    document.querySelectorAll(".side-nav-menu").forEach(function (menu) {
      if (menu.querySelector("[data-urh-added]")) return;
      sideItems.forEach(function (item) {
        var li = document.createElement("li");
        li.setAttribute("data-urh-added", "");
        li.innerHTML = '<a href="' + URH.url(item[0]) + '" class="side-link"><i class="' + item[1] + '"></i> <span>' + item[2] + "</span></a>";
        menu.appendChild(li);
      });
      var out = document.createElement("li");
      out.setAttribute("data-urh-added", "");
      out.innerHTML = '<a href="#" class="side-link side-auth" data-urh-logout><i class="fas fa-arrow-right-from-bracket"></i> <span>Log out</span></a>';
      menu.appendChild(out);
    });
  }

  // Dashboard pages that draw the website header themselves call this to fill in the account buttons
  URH.refreshNav = function () {
    document.querySelectorAll(".nav-auth-actions").forEach(function (box) { box.innerHTML = ""; });
    document.querySelectorAll(".side-nav-menu [data-urh-added]").forEach(function (li) { li.remove(); });
    updateNav();
  };

  /* ==========================================================================
     GOOD-NEWS POP-UP + CHIME (buyer): booking / design approved, keys ready
     Shows once per notification, on any page, and live when an admin approves
     in another tab of the same browser.
     ========================================================================== */
  var POP_TYPES = {
    booking_approved: { icon: "fa-house-circle-check", tag: "Booking approved" },
    customization_approved: { icon: "fa-pen-ruler", tag: "Design approved" },
    key_ready: { icon: "fa-key", tag: "Keys ready" },
    key_appointment: { icon: "fa-calendar-check", tag: "Key collection" },
    keys_collected: { icon: "fa-house-chimney-user", tag: "Welcome home" }
  };
  var chime = { ctx: null, waiting: false };
  function soundOn(buyerID) {
    try { return !(db() && db().prefs("buyer", buyerID).muteSound); } catch (e) { return true; }
  }
  function playChime() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      var ctx = chime.ctx || (chime.ctx = new AC());
      var ring = function () {
        var t = ctx.currentTime + 0.02;
        // three bright notes, like a doorbell "ding-ding-dong" (C6, E6, G6)
        [[1046.5, 0], [1318.5, 0.14], [1568, 0.28]].forEach(function (n) {
          var o = ctx.createOscillator(), g = ctx.createGain();
          o.type = "sine"; o.frequency.value = n[0];
          g.gain.setValueAtTime(0.0001, t + n[1]);
          g.gain.exponentialRampToValueAtTime(0.22, t + n[1] + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + 0.9);
          o.connect(g); g.connect(ctx.destination);
          o.start(t + n[1]); o.stop(t + n[1] + 0.95);
        });
      };
      if (ctx.state === "running") return ring();
      // Browsers only allow sound after the person has clicked or pressed a key on the page.
      if (!chime.waiting) {
        chime.waiting = true;
        var unlock = function () {
          document.removeEventListener("pointerdown", unlock, true); document.removeEventListener("keydown", unlock, true);
          chime.waiting = false;
          ctx.resume().then(function () { if (document.getElementById("urhPops") && document.querySelector(".urh-pop:not(.is-out)")) ring(); });
        };
        document.addEventListener("pointerdown", unlock, true); document.addEventListener("keydown", unlock, true);
      }
      ctx.resume().then(function () { if (chime.waiting && ctx.state === "running") { chime.waiting = false; ring(); } }).catch(function () {});
    } catch (e) { /* no sound: the pop-up still shows */ }
  }
  function poppedList(buyerID) {
    var v = storeGet("urh_popped_v1");
    return (v && v[buyerID]) || [];
  }
  function rememberPopped(buyerID, ids) {
    var v = storeGet("urh_popped_v1") || {};
    v[buyerID] = (v[buyerID] || []).concat(ids).slice(-200);
    storeSet("urh_popped_v1", v);
  }
  function closePop(card) {
    if (!card || card.classList.contains("is-out")) return;
    card.classList.add("is-out");
    setTimeout(function () { card.remove(); }, 320);
  }
  function showGoodNews() {
    if (!db() || URH.isPreview()) return;
    var s = URH.session();
    if (!s || s.role !== "buyer") return;
    var buyerID = s.id, seen = poppedList(buyerID);
    var fresh = (db().notificationsFor(buyerID) || []).filter(function (n) {
      return POP_TYPES[n.notif_type] && !Number(n.is_read) && seen.indexOf(n.notificationID) === -1;
    }).slice(0, 3).reverse();
    if (!fresh.length) return;
    rememberPopped(buyerID, fresh.map(function (n) { return n.notificationID; }));
    var box = document.getElementById("urhPops");
    if (!box) { box = document.createElement("div"); box.id = "urhPops"; box.setAttribute("role", "status"); box.setAttribute("aria-live", "polite"); document.body.appendChild(box); }
    var muted = !soundOn(buyerID);
    fresh.forEach(function (n, i) {
      var t = POP_TYPES[n.notif_type], card = document.createElement("div");
      card.className = "urh-pop";
      card.style.animationDelay = (i * 0.15) + "s";
      card.innerHTML =
        '<span class="urh-pop-icon" aria-hidden="true"><i class="fas ' + t.icon + '"></i></span>' +
        '<span class="urh-pop-tag">' + URH.escape(t.tag) + "</span>" +
        "<strong>" + URH.escape(n.title) + "</strong>" +
        "<p>" + URH.escape(n.message) + "</p>" +
        '<div class="urh-pop-actions">' +
          (n.link ? '<a href="' + URH.escape(URH.url("user/" + n.link)) + '">View <i class="fas fa-arrow-right"></i></a>' : "") +
          '<button type="button" data-pop-sound>' + (muted ? '<i class="fas fa-volume-xmark"></i> Sound off' : '<i class="fas fa-volume-high"></i> Sound on') + "</button>" +
        "</div>" +
        '<button type="button" class="urh-pop-x" aria-label="Close">&times;</button>' +
        '<span class="urh-pop-bar" aria-hidden="true"></span>';
      box.appendChild(card);
      card.querySelector(".urh-pop-x").addEventListener("click", function () { closePop(card); });
      card.querySelector("[data-pop-sound]").addEventListener("click", function () {
        var pr = db().prefs("buyer", buyerID); pr.muteSound = !pr.muteSound; db().savePrefs("buyer", buyerID, pr);
        var on = !pr.muteSound;
        box.querySelectorAll("[data-pop-sound]").forEach(function (b) { b.innerHTML = on ? '<i class="fas fa-volume-high"></i> Sound on' : '<i class="fas fa-volume-xmark"></i> Sound off'; });
        if (on) playChime();
      });
      card.querySelector(".urh-pop-bar").addEventListener("animationend", function () { closePop(card); });
    });
    if (!muted) playChime();
  }
  URH.showGoodNews = showGoodNews;

  function bindLogout() {
    document.addEventListener("click", function (e) {
      var target = e.target instanceof Element ? e.target.closest("[data-urh-logout]") : null;
      if (!target) return;
      e.preventDefault();
      URH.logout();
    });
  }

  /* ==========================================================================
     PREVIEW BANNER
     ========================================================================== */
  function renderPreviewBanner() {
    if (!URH.isPreview() || document.getElementById("urhPreviewBanner")) return;
    var asDesigner = URH.previewRole() === "designer";
    var name, jumps;
    if (asDesigner) {
      var d = URH.currentDesigner();
      name = d ? d.designerName : "Designer";
      jumps = URH.DESIGNER_STARTS.map(function (p) { return [p.label.replace("Designer ", ""), URH.url(p.page)]; });
      jumps.push(["Profile", URH.url("designer/profile.php")]);
    } else {
      var buyer = URH.currentBuyer();
      name = buyer ? buyer.buyerFName + " " + buyer.buyerLName : "Buyer";
      jumps = [
        ["Dashboard", URH.url("user/dashboard.php")],
        ["Make a Booking", URH.url("make-booking.php")],
        ["Existing Homes", URH.url("existing-homes.php")],
        ["Customize", URH.floorlyUrl("index.php")],
        ["My Bookings", URH.url("user/my-bookings.php")],
        ["Customization", URH.url("user/customization-status.php")]
      ];
    }

    var bar = document.createElement("div");
    bar.id = "urhPreviewBanner";
    bar.setAttribute("role", "status");
    bar.innerHTML =
      '<span class="urh-pb-label"><span class="urh-pb-tag"><i class="fas fa-eye"></i> Admin Preview</span>' +
      "<span>Viewing as " + (asDesigner ? "Designer" : "Buyer") + ": <strong>" + URH.escape(name) + "</strong></span></span>" +
      '<nav class="urh-pb-jumps" aria-label="Preview pages">' + jumps.map(function (j) {
        return '<a href="' + j[1] + '">' + j[0] + "</a>";
      }).join("") + "</nav>" +
      '<button type="button" id="urhExitPreview"><i class="fas fa-arrow-right-from-bracket"></i> Exit Preview</button>';
    document.body.insertBefore(bar, document.body.firstChild);
    document.body.classList.add("urh-preview");
    document.getElementById("urhExitPreview").addEventListener("click", URH.exitPreview);
  }

  /* ==========================================================================
     FLOORLY LINKS  <a data-urh-link="floorly" data-urh-page="editor.php?start=build">
     ========================================================================== */
  function wireFloorlyLinks() {
    document.querySelectorAll('[data-urh-link="floorly"]').forEach(function (a) {
      a.href = URH.floorlyUrl(a.getAttribute("data-urh-page") || "index.php");
    });
  }

  /* ==========================================================================
     MOCK LOG IN / SIGN UP (login.php & signup.php — no markup changes needed)
     ========================================================================== */
  var EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function safeNext() {
    var next = new URLSearchParams(window.location.search).get("next") || "";
    if (!next || /^[a-z]+:|^\/\/|\\/i.test(next)) return "";
    return next;
  }

  function messageBox(form) {
    var box = form.querySelector(".urh-auth-msg");
    if (!box) {
      box = document.createElement("p");
      box.className = "urh-auth-msg";
      box.setAttribute("role", "alert");
      box.hidden = true;
      var submit = form.querySelector(".primary-submit");
      var anchor = form.querySelector("[data-msg-anchor]") || form.querySelector(".helper-link") || submit;
      anchor.parentNode.insertBefore(box, anchor);
    }
    return box;
  }

  function showMsg(form, text, ok) {
    var box = messageBox(form);
    box.textContent = text;
    box.className = "urh-auth-msg " + (ok ? "is-ok" : "is-error");
    box.hidden = false;
  }

  function onEnter(form, handler) {
    form.querySelectorAll("input").forEach(function (input) {
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); handler(); }
      });
    });
  }

  function titleCase(text) {
    return text.replace(/[._-]+/g, " ").replace(/\b\w/g, function (c) { return c.toUpperCase(); }).trim();
  }

  function bindLogin() {
    var pwd = document.getElementById("loginPassword");
    if (!pwd || !db()) return;
    var form = pwd.closest(".modal-form");
    var emailInput = form.querySelector('input[type="email"]');
    var submit = form.querySelector(".primary-submit");

    function doLogin() {
      var email = emailInput.value.trim();
      var password = pwd.value;
      if (!email || !password) return showMsg(form, "Please enter your email and password.");
      if (!EMAIL_RX.test(email)) return showMsg(form, "Please enter a valid email address.");

      var admin = db().findAdminByEmail(email);
      if (admin) {
        if (!window.URH_API.login("admin", admin.adminID, password)) return showMsg(form, "Incorrect password. Please try again.");
        URH.login("admin", admin.adminID);
        showMsg(form, "Welcome back, " + admin.adminName + ". Opening the Admin Dashboard...", true);
        return setTimeout(function () { window.location.href = URH.home("admin"); }, 500);
      }

      var designer = db().findDesignerByEmail(email);
      if (designer) {
        if (!window.URH_API.verify("designer", designer.designerID, password)) return showMsg(form, "Incorrect password. Please try again.");
        if (designer.designerStatus !== "Verified") {
          return showMsg(form, "Your designer account is still pending verification by the UrHome admin. Please try again later.");
        }
        window.URH_API.login("designer", designer.designerID, password);
        URH.login("designer", designer.designerID);
        showMsg(form, "Welcome back, " + designer.designerName + ". Opening your Designer Studio...", true);
        return setTimeout(function () { window.location.href = URH.home("designer"); }, 500);
      }

      var buyer = db().findBuyerByEmail(email);
      if (!buyer) return showMsg(form, "No account found for this email. Please sign up first.");
      if (!window.URH_API.login("buyer", buyer.buyerID, password)) return showMsg(form, "Incorrect password. Please try again.");

      URH.login("buyer", buyer.buyerID);
      showMsg(form, "Welcome back, " + buyer.buyerFName + "!", true);
      setTimeout(function () { window.location.href = URH.url(safeNext() || ROLE_HOME.buyer); }, 500);
    }

    submit.addEventListener("click", doLogin);
    onEnter(form, doLogin);

    bindEyes(form);

  }

  /** Forgot password page (FYP demo): email + new password, then save. */
  function bindForgot() {
    var form = document.getElementById("forgotForm");
    if (!form) return;
    var email = document.getElementById("forgotEmail");
    var pw1 = document.getElementById("forgotNew"), pw2 = document.getElementById("forgotConfirm");
    var submit = form.querySelector(".primary-submit");
    var busy = false;
    var msgs = {
      no_account: "No account found for this email.",
      short: "Your new password needs at least 6 characters.",
      not_installed: "The database is not ready. Please start MySQL in XAMPP and try again.",
      network: "Cannot reach the server. Please check that Apache is running."
    };

    function go() {
      if (busy) return;
      var e = email.value.trim();
      if (!e) return showMsg(form, "Please enter your email.");
      if (!EMAIL_RX.test(e)) return showMsg(form, "Please enter a valid email address.");
      if (pw1.value.length < 6) return showMsg(form, "Your new password needs at least 6 characters.");
      if (pw1.value !== pw2.value) return showMsg(form, "The two passwords do not match.");
      busy = true;
      fetch("api/auth.php", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset_password", email: e, password: pw1.value }) })
        .then(function (r) { return r.json(); })
        .catch(function () { return { ok: false, error: "network" }; })
        .then(function (r) {
          busy = false;
          if (!r.ok) return showMsg(form, msgs[r.error] || "Something went wrong. Please try again.");
          submit.disabled = true;
          showMsg(form, "Your password has been reset. Taking you to log in...", true);
          setTimeout(function () { window.location.href = "login.php"; }, 1500);
        });
    }
    submit.addEventListener("click", go);
    onEnter(form, go);
    bindEyes(form);
  }

  /** Show / hide password buttons inside .field */
  function bindEyes(form) {
    form.querySelectorAll(".field .icon").forEach(function (eye) {
      var input = eye.parentNode.querySelector("input");
      if (!input) return;
      eye.style.pointerEvents = "auto";
      eye.style.cursor = "pointer";
      eye.addEventListener("click", function () {
        var show = input.type === "password";
        input.type = show ? "text" : "password";
        eye.setAttribute("aria-label", show ? "Hide password" : "Show password");
        var icon = eye.querySelector("i");
        if (icon) icon.className = show ? "fa-regular fa-eye" : "fa-regular fa-eye-slash";
      });
    });
  }

  function bindSignup() {
    var pwd = document.getElementById("signupPassword");
    if (!pwd || !db()) return;
    var form = pwd.closest(".modal-form");
    var $ = function (id) { return document.getElementById(id); };
    var emailInput = $("signupEmail") || form.querySelector('input[type="email"]');
    var submit = form.querySelector(".primary-submit");

    // Auto-format IC as 000000-00-0000
    var ic = $("signupIC");
    if (ic) ic.addEventListener("input", function () {
      var d = ic.value.replace(/\D/g, "").slice(0, 12);
      ic.value = d.length > 8 ? d.slice(0, 6) + "-" + d.slice(6, 8) + "-" + d.slice(8)
        : d.length > 6 ? d.slice(0, 6) + "-" + d.slice(6) : d;
    });

    function val(id) { var el = $(id); return el ? el.value.trim() : ""; }

    /* "This email has been taken" right under the email box, as soon as the address is typed */
    var takenNote = document.createElement("small");
    takenNote.className = "urh-email-taken";
    takenNote.setAttribute("role", "alert");
    takenNote.innerHTML = 'This email has been taken. <a href="' + URH.url("login.php") + '">Log in</a> or use a different email.';
    takenNote.hidden = true;
    var emailField = emailInput.closest(".field") || emailInput.parentNode;
    emailField.appendChild(takenNote);
    function markEmail(taken) {
      takenNote.hidden = !taken;
      emailInput.classList.toggle("is-taken", taken);
      emailInput.setAttribute("aria-invalid", taken ? "true" : "false");
      if (taken) emailInput.setAttribute("aria-describedby", "signupEmailTaken"); else emailInput.removeAttribute("aria-describedby");
    }
    takenNote.id = "signupEmailTaken";
    var emailTimer = null;
    function checkEmail() {
      var v = emailInput.value.trim();
      markEmail(EMAIL_RX.test(v) && window.URH_API.emailTaken(v));
    }
    emailInput.addEventListener("input", function () { clearTimeout(emailTimer); markEmail(false); emailTimer = setTimeout(checkEmail, 450); });
    emailInput.addEventListener("blur", checkEmail);

    function doSignup() {
      var fName = val("signupFName"), lName = val("signupLName");
      var icNo = val("signupIC"), phone = val("signupPhone");
      var email = emailInput.value.trim();
      var password = pwd.value;
      var confirm = $("signupConfirm") ? $("signupConfirm").value : password;
      var agree = $("signupAgree");

      if ($("signupFName") && (!fName || !lName)) return showMsg(form, "Please enter your first and last name.");
      if ($("signupIC") && !/^\d{6}-\d{2}-\d{4}$/.test(icNo)) return showMsg(form, "Please enter your IC number as 000000-00-0000.");
      if ($("signupPhone") && phone.replace(/\D/g, "").length < 10) return showMsg(form, "Please enter a valid phone number, for example 011-2233 4455.");
      if (!email || !password) return showMsg(form, "Please enter your email and create a password.");
      if (!EMAIL_RX.test(email)) return showMsg(form, "Please enter a valid email address.");
      if (password.length < 6) return showMsg(form, "Your password needs at least 6 characters.");
      if (password !== confirm) return showMsg(form, "Your passwords do not match.");
      if (agree && !agree.checked) return showMsg(form, "Please agree to the Terms of Use and Privacy Policy to continue.");
      if (window.URH_API.emailTaken(email)) {
        markEmail(true);
        return showMsg(form, "This email has been taken. Please log in, or sign up with a different email.");
      }

      var buyer = db().addBuyer({
        buyerFName: fName || titleCase(email.split("@")[0]),
        buyerLName: lName,
        buyerICNumber: icNo,
        buyerPhoneNumber: phone,
        buyerEmail: email,
        buyerPassword: password
      });
      window.URH_API.login("buyer", buyer.buyerID, password);   // start the PHP session (the password is now saved hashed)
      URH.login("buyer", buyer.buyerID);
      showMsg(form, "Account created! Taking you to your account...", true);
      setTimeout(function () { window.location.href = URH.url(safeNext() || ROLE_HOME.buyer + "?welcome=1"); }, 600);
    }

    submit.addEventListener("click", doSignup);
    onEnter(form, doSignup);
    bindEyes(form);
  }

  /* ==========================================================================
     INIT
     ========================================================================== */
  function init() {
    injectStyles();
    handleQueryParams();
    if (!guardPage()) return;
    updateNav();
    bindLogout();
    renderPreviewBanner();
    wireFloorlyLinks();
    setTimeout(showGoodNews, 600);
    // Live: an admin approving in another tab of this browser changes the saved data
    window.addEventListener("storage", function (e) {
      if (e.key === ((window.URH_DB && window.URH_DB.STORAGE_KEY) || "urh_mock_db_v1")) { setTimeout(showGoodNews, 200); if (URH.refreshNav) URH.refreshNav(); }
    });
    bindLogin();
    bindForgot();
    bindSignup();
    document.dispatchEvent(new CustomEvent("urh:ready"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window, document);

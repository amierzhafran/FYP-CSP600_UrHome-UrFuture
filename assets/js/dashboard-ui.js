/**
 * URHOME URFUTURE — SHARED DASHBOARD SHELL & UI HELPERS (UI phase)
 * --------------------------------------------------------------------------
 * ONE shell for all three dashboards: user/ (buyer), designer/ and admin/.
 * Every dashboard page has the same empty shell:
 *   <body class="adm-page" data-role="buyer|designer|admin"
 *         data-urh-require="buyer|designer|admin"
 *         data-dash-page="dashboard" data-dash-title="Dashboard">
 *   <aside class="adm-sidebar" id="admSidebar"></aside>
 *   <header class="adm-topbar" id="admTopbar"></header>
 * and this file fills both from the NAV table below, so each sidebar lives
 * in ONE place.
 *
 * Load order:
 *   ../assets/js/mock-data.js -> ../assets/js/urhome-session.js
 *   -> ../assets/js/dashboard-ui.js -> page script
 *
 * Page scripts listen for "dash:ready" (also fired as "adm:ready").
 * window.URHDash is the helper object (window.URHAdmin is an alias).
 */
(function (window, document) {
  "use strict";

  /* Sidebar per role. badge: a key in badgeCounts() (shown when > 0). */
  var NAV = {
    buyer: {
      sub: "Buyer Account",
      home: "dashboard.php",
      groups: [
        { label: "My Account", items: [
          { key: "dashboard", href: "dashboard.php", icon: "fas fa-gauge-high", label: "Dashboard" },
          { key: "bookings", href: "my-bookings.php", icon: "fas fa-calendar-check", label: "My Bookings", badge: "activeBookings" },
          { key: "customization", href: "customization-status.php", icon: "fas fa-pen-ruler", label: "Customization Status", badge: "revisionNeeded" },
          { key: "profile", href: "profile.php", icon: "far fa-user", label: "Profile" },
          { key: "settings", href: "settings.php", icon: "fas fa-gear", label: "Settings" }
        ]},
        { label: "Explore", items: [
          { key: "make", href: "../make-booking.php", icon: "fas fa-plus", label: "Make a Booking", action: "make-booking" },
          { key: "homes", href: "../existing-homes.php", icon: "fas fa-house", label: "Existing Homes" },
          { key: "site", href: "../index.php", icon: "fas fa-globe", label: "Back to Website" }
        ]}
      ]
    },
    designer: {
      sub: "Designer Studio",
      home: "dashboard.php",
      groups: [
        { label: "Studio", items: [
          { key: "dashboard", href: "dashboard.php", icon: "fas fa-gauge-high", label: "Dashboard" },
          { key: "requests", href: "assigned-requests.php", icon: "fas fa-inbox", label: "Assigned Requests", badge: "toReview" }
        ]},
        { label: "Account", items: [
          { key: "profile", href: "profile.php", icon: "far fa-user", label: "Profile" },
          { key: "settings", href: "settings.php", icon: "fas fa-gear", label: "Settings" },
          { key: "site", href: "../index.php", icon: "fas fa-globe", label: "Open Website", blank: true }
        ]}
      ]
    },
    admin: {
      sub: "Admin Panel",
      home: "dashboard.php",
      groups: [
        { label: "Manage", items: [
          { key: "dashboard", href: "dashboard.php", icon: "fas fa-gauge-high", label: "Dashboard" },
          { key: "properties", href: "manage-properties.php", icon: "fas fa-building", label: "Manage Properties", allow: "canProperties" },
          { key: "bookings", href: "manage-bookings.php", icon: "fas fa-calendar-check", label: "Manage Bookings", badge: "bookingsToAct", allow: "canBookings" },
          { key: "bookings", href: "manage-bookings.php?view=customizations", icon: "fas fa-pen-ruler", label: "Customization Requests", badge: "toAssign", allow: "onlyCustom" },
          { key: "users", href: "manage-users.php", icon: "fas fa-users", label: "Manage Users", badge: "toVerify", allow: "canUsers", customLabel: "Designers" },
          { key: "organization", href: "organization.php", icon: "fas fa-sitemap", label: "Organization", allow: "head" }
        ]},
        { label: "Preview", items: [
          { key: "preview", href: "preview.php", icon: "fas fa-eye", label: "View as Buyer / Designer" },
          { key: "site", href: "../index.php", icon: "fas fa-globe", label: "Open Website", blank: true }
        ]},
        { label: "Account", items: [
          { key: "profile", href: "profile.php", icon: "fas fa-user-gear", label: "Profile" },
          { key: "settings", href: "settings.php", icon: "fas fa-gear", label: "Settings" }
        ]},
        { label: "Developer", items: [
          { key: "dev", href: "dev-preview.php", icon: "fas fa-database", label: "Schema &amp; Data", allow: "canDev" }
        ]}
      ]
    }
  };

  var ACTIVE_BOOKING = ["Pending", "Action Required", "Approved", "Confirmed"];

  function esc(v) { return window.URH.escape(v); }

  function initials(name) {
    var parts = String(name || "?").trim().split(/\s+/);
    return ((parts[0] || "?").charAt(0) + (parts.length > 1 ? parts[parts.length - 1].charAt(0) : "")).toUpperCase();
  }

  /** The person the dashboard belongs to, normalised for the shell. */
  function whoAmI(role) {
    var U = window.URH;
    if (role === "buyer") {
      var b = U.currentBuyer();
      return b ? { id: b.buyerID, name: ((b.buyerFName || "") + " " + (b.buyerLName || "")).trim() || b.buyerEmail, email: b.buyerEmail, photo: b.uiPhoto || "", raw: b } : null;
    }
    if (role === "designer") {
      var d = U.currentDesigner();
      return d ? { id: d.designerID, name: d.designerName, email: d.designerEmail, photo: d.uiPhoto || "", raw: d } : null;
    }
    var a = U.currentAdmin();
    return a ? { id: a.adminID, name: a.adminName, email: a.adminEmail, photo: a.uiPhoto || "", raw: a } : null;
  }

  function badgeCounts(role, me) {
    var D = window.URH_DB, db = D.get(), out = {};
    if (role === "buyer" && me) {
      out.activeBookings = D.bookingsForBuyer(me.id).filter(function (b) { return ACTIVE_BOOKING.indexOf(b.bookingStatus) !== -1; }).length;
      out.revisionNeeded = D.customizationsForBuyer(me.id).filter(function (c) { return c.status === "Revision Needed"; }).length;
      out.reuploadNeeded = D.bookingsForBuyer(me.id).filter(function (b) { return b.bookingStatus === "Action Required"; }).length;
      out.unread = D.unreadCount(me.id);
    } else if (role === "designer" && me) {
      out.toReview = D.customizationsForDesigner(me.id).filter(function (c) { return c.status === "Assigned" || c.status === "In Review"; }).length;
    } else if (role === "admin") {
      var sc = D.adminScope(me ? me.raw : null);
      out.pending = sc.canBookings ? db.BOOKINGS.filter(function (b) { return b.bookingStatus === "Pending" && sc.ownsProperty(b.propertyID); }).length : 0;
      out.toAssign = sc.canCustomizations ? db.CUSTOMIZATION.filter(function (c) { return !c.designerID; }).length : 0;
      out.bookingsToAct = out.pending + (sc.head ? out.toAssign : 0);
      out.toVerify = sc.canUsers ? db.DESIGNER.filter(function (d) { return d.designerStatus !== "Verified"; }).length : 0;
    }
    return out;
  }

  var URHDash = {
    role: "buyer",
    me: null,
    admin: null,          // kept for admin pages written against URHAdmin
    ACTIVE_BOOKING: ACTIVE_BOOKING,

    initials: initials,

    /** True while an admin is previewing: pages show data but must not save. */
    readOnly: function () { return window.URH.isPreview(); },

    /** Shows a toast and returns true when a save must be blocked (preview). */
    blockedInPreview: function () {
      if (!window.URH.isPreview()) return false;
      this.toast("Preview mode is read-only. Changes are not saved.", "error");
      return true;
    },

    /** Avatar markup: photo if uploaded, otherwise initials (classes from urhome-ui.css). */
    avatar: function (name, photo, extraClass) {
      return '<span class="urh-avatar ' + (extraClass || "") + '">' +
        (photo ? '<img src="' + esc(this.asset(photo)) + '" alt="">' : esc(initials(name))) + "</span>";   // photo: data URL or a file in assets/
    },

    /** Root-relative asset path (as stored in mock data) -> URL usable from this page. */
    asset: function (path) {
      if (!path) return "";
      if (/^(data:|https?:|blob:)/.test(path)) return path;
      return window.URH.url(path);
    },

    /* ---------------------------------------------------------------- shell */
    renderShell: function () {
      var body = document.body;
      var role = body.getAttribute("data-role") || "admin";
      var page = body.getAttribute("data-dash-page") || body.getAttribute("data-adm-page") || "dashboard";
      var title = body.getAttribute("data-dash-title") || body.getAttribute("data-adm-title") || "Dashboard";
      var conf = NAV[role] || NAV.admin;
      var me = whoAmI(role);
      if (role === "admin") conf = this.adminNav(conf, me, page);
      var counts = badgeCounts(role, me);
      var preview = window.URH.isPreview();
      this.role = role;
      this.me = me;
      if (me && window.URH_DB.prefs(role, me.id).compactTables) body.classList.add("dash-compact");
      if (role === "admin") this.admin = me ? me.raw : null;

      if (role === "buyer") {
        // Buyers are customers: they keep the website's own header and footer (no staff sidebar)
        this.renderBuyerFrame(conf, page, title, counts, preview);
      } else {
        var sidebar = document.getElementById("admSidebar");
        if (sidebar) {
          sidebar.innerHTML =
            '<a href="' + conf.home + '" class="adm-brand">' +
              '<span class="adm-brand-logo"><img src="../assets/logo/LOGO LATEST TRANSPARENT.png" alt="URHOME URFUTURE logo"></span>' +
              '<span><span class="adm-brand-name">URHOME URFUTURE</span><span class="adm-brand-sub">' + esc(conf.sub) + "</span></span>" +
            "</a>" +
            conf.groups.map(function (g) {
              return '<div class="adm-nav-label">' + esc(g.label) + "</div>" +
                '<nav class="adm-nav" aria-label="' + esc(g.label) + '">' +
                g.items.map(function (item) {
                  var n = item.badge ? counts[item.badge] : 0;
                  var badge = n > 0 ? '<span class="adm-nav-count">' + n + "</span>" : "";
                  return '<a href="' + item.href + '"' +
                    (item.key === page ? ' class="is-active" aria-current="page"' : "") +
                    (item.action ? ' data-dash-action="' + item.action + '"' : "") +
                    (item.badge ? ' data-dash-badge="' + item.badge + '"' : "") +
                    (item.blank ? ' target="_blank" rel="noopener"' : "") + ">" +
                    '<i class="' + item.icon + '"></i><span>' + item.label + "</span>" + badge + "</a>";
                }).join("") + "</nav>";
            }).join("") +
            '<div class="adm-side-foot">' +
              '<a href="profile.php" class="adm-side-user">' + this.userChip() + "</a>" +
              '<nav class="adm-nav" style="margin-top:6px">' +
                (preview
                  ? '<button type="button" data-dash-exit-preview><i class="fas fa-arrow-right-from-bracket"></i><span>Exit Preview</span></button>'
                  : '<button type="button" data-urh-logout><i class="fas fa-arrow-right-from-bracket"></i><span>Log out</span></button>') +
              "</nav>" +
            "</div>";
        }

        var topbar = document.getElementById("admTopbar");
        if (topbar) {
          var today = new Date().toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
          var actions = "";
          if (role === "buyer") {
            actions = '<div class="dash-bell-wrap">' +
                '<button type="button" class="dash-bell" id="dashBell" aria-haspopup="true" aria-expanded="false" aria-controls="dashBellPanel" aria-label="Notifications">' +
                  '<i class="fas fa-bell"></i><span class="dash-bell-count" id="dashBellCount"' + (counts.unread ? "" : " hidden") + ">" + (counts.unread || "") + "</span></button>" +
                '<div class="dash-bell-panel" id="dashBellPanel" role="dialog" aria-label="Notifications" hidden></div>' +
              "</div>" +
              '<button type="button" class="urh-btn urh-btn--sm" data-dash-action="make-booking"><i class="fas fa-calendar-check"></i><span>Make a Booking</span></button>';
          } else if (role === "admin") {
            actions = '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-view-as-designer><i class="fas fa-pen-ruler"></i><span>View as Designer</span></button>' +
                      '<button type="button" class="urh-btn urh-btn--sm" data-adm-view-as-buyer><i class="fas fa-eye"></i><span>View as Buyer</span></button>';
          }
          topbar.innerHTML =
            '<button type="button" class="adm-menu-btn" id="admMenuBtn" aria-label="Open menu"><i class="fas fa-bars"></i></button>' +
            "<div>" +
              '<div class="adm-crumbs"><a href="' + conf.home + '">' + esc(conf.sub) + "</a>" +
                (page !== "dashboard" && page !== "overview" ? '<i class="fas fa-chevron-right"></i>' + esc(title) : "") + "</div>" +
              "<h1>" + esc(title) + "</h1>" +
            "</div>" +
            '<div class="adm-top-actions">' +
              '<span class="adm-date"><i class="far fa-calendar"></i>' + esc(today) + "</span>" + actions +
            "</div>";
        }
      }


      // Mobile menu
      var menuBtn = document.getElementById("admMenuBtn");
      if (menuBtn) {
        menuBtn.addEventListener("click", function () { document.body.classList.toggle("adm-nav-open"); });
        document.addEventListener("click", function (e) {
          if (document.body.classList.contains("adm-nav-open") &&
              e.target instanceof Element && !e.target.closest(".adm-sidebar") && !e.target.closest("#admMenuBtn")) {
            document.body.classList.remove("adm-nav-open");
          }
        });
      }

      document.addEventListener("click", function (e) {
        var t = e.target instanceof Element ? e.target : null;
        if (!t) return;
        if (t.closest('[data-dash-action="make-booking"]')) { e.preventDefault(); URHDash.openMakeBooking(); return; }
        if (t.closest("[data-dash-exit-preview]")) { e.preventDefault(); window.URH.exitPreview(); return; }
        // Admin: any element with data-adm-view-as-buyer opens the chooser.
        var vb = t.closest("[data-adm-view-as-buyer]");
        if (vb) { e.preventDefault(); URHDash.openPreviewChooser(vb.getAttribute("data-buyer"), vb.getAttribute("data-start")); return; }
        var vd = t.closest("[data-adm-view-as-designer]");
        if (vd) { e.preventDefault(); URHDash.openDesignerChooser(vd.getAttribute("data-designer"), vd.getAttribute("data-start")); }
      });
    },

    /* ---------------------------------------------------------------- admin roles */
    /** Menu for this admin's role; also blocks a page the role may not open. */
    adminNav: function (conf, me, page) {
      var sc = window.URH_DB.adminScope(me ? me.raw : null);
      this.scope = sc;
      sc.onlyCustom = sc.customization;
      var out = { sub: sc.role, home: conf.home, groups: conf.groups.map(function (g) {
        return { label: g.label, items: g.items.filter(function (it) { return !it.allow || sc[it.allow]; }).map(function (it) {
          return it.key === "users" && sc.designersOnly ? Object.assign({}, it, { label: it.customLabel }) : it;
        }) };
      }).filter(function (g) { return g.items.length; }) };
      var allowed = { properties: sc.canProperties, bookings: sc.canBookings || sc.canCustomizations, users: sc.canUsers, dev: sc.canDev, organization: sc.head };
      if (allowed[page] === false) {
        this.showBlocked = function () {
          var main = document.querySelector(".adm-content");
          if (main) main.innerHTML = '<div class="adm-panel"><div class="dash-empty"><i class="fas fa-lock"></i><h3>This page is not part of your role</h3>' +
            "<p>You are signed in as a <strong>" + esc(sc.role) + "</strong>. Only the Head Admin" + (page === "properties" ? " and Property Admins" : page === "users" ? " and Customization Admins" : "") + " can open this page.</p>" +
            '<a class="urh-btn" href="dashboard.php"><i class="fas fa-gauge-high"></i> Back to Dashboard</a></div></div>';
        };
        this.blocked = true;
      }
      return out;
    },

    /* ---------------------------------------------------------------- buyer frame (website look) */
    renderBuyerFrame: function (conf, page, title, counts, preview) {
      var U = function (p) { return esc(window.URH.url(p)); }, body = document.body, self = this;
      body.classList.add("dash-buyer-site", "urhome-brand");
      var side = document.getElementById("admSidebar");
      if (side) side.remove();
      var logo = U("assets/logo/LOGO LATEST.png");
      var wa = "https://wa.me/60108676714?text=Hi%21%20I%27d%20like%20to%20inquire%20about%20a%20property%20on%20UrHome%20UrFuture.";
      var socials = [[wa, "fab fa-whatsapp", "WhatsApp"], ["https://www.facebook.com/amierzhafran", "fab fa-facebook-f", "Facebook"],
        ["https://x.com/amier_zhafran", "fab fa-x-twitter", "X (Twitter)"], ["https://www.instagram.com/ame_zafre/", "fab fa-instagram", "Instagram"],
        ["https://www.tiktok.com/@amierzhafran", "fab fa-tiktok", "TikTok"]];
      var soc = function (cls) { return socials.map(function (x) { return '<a href="' + x[0] + '" target="_blank" rel="noopener noreferrer"' + (cls ? ' class="' + cls + '"' : "") + ' aria-label="' + x[2] + '"><i class="' + x[1] + '"></i></a>'; }).join(""); };

      // 1. Website header (same as the public pages; the login buttons become Bell / Make a Booking / My Account)
      body.insertAdjacentHTML("afterbegin",
        '<header id="mainNav" class="nav">' +
          '<div class="mobile-nav"><nav class="mobile-nav-bar"><div class="nav-logo"><a href="' + U("index.php") + '" class="logo-link"><img src="' + logo + '" alt="URHOME URFUTURE logo"><span class="brand-title">URHOME URFUTURE</span></a></div>' +
            '<button class="hamburger" id="hamburgerBtn" aria-label="Toggle navigation menu"><span class="line"></span><span class="line"></span><span class="line"></span></button></nav>' +
            '<div class="nav-overlay" id="navOverlay"></div>' +
            '<aside class="side-nav" id="sideNav" aria-hidden="true"><div class="side-nav-header"><div class="side-nav-logo"><a href="' + U("index.php") + '"><img src="' + logo + '" alt="URHOME URFUTURE logo"><span class="brand-title">URHOME URFUTURE</span></a></div>' +
              '<button class="side-nav-close" id="sideNavCloseBtn" aria-label="Close menu"><i class="fas fa-times"></i></button></div>' +
              '<div class="side-nav-content"><ul class="side-nav-menu"><li><a href="' + U("homes.php") + '" class="side-link"><i class="fas fa-home"></i> <span>Our Homes</span></a></li><li><a href="' + U("story.php") + '" class="side-link"><i class="fas fa-heart"></i> <span>About Us</span></a></li></ul>' +
              '<div class="side-nav-footer"><div class="side-socials">' + soc("") + '</div><p class="brand-subtext">URHOME URFUTURE</p></div></div></aside></div>' +
          '<div class="desktop-nav"><div class="nav-wrapper" id="desktopNavWrapper"><a href="' + U("index.php") + '" class="nav-brand"><div class="logo"><img src="' + logo + '" alt="URHOME URFUTURE logo"><span class="brand-title">URHOME URFUTURE</span></div></a>' +
            '<nav class="nav-content"><a href="' + U("homes.php") + '" class="nav-button developer-menu"><span>Our Homes</span></a><a href="' + U("story.php") + '" class="nav-button about-menu"><span>About Us</span></a>' +
            '<div class="nav-auth-actions"></div></nav></div></div>' +
        "</header>");

      // 2. Account bar: page title + account menu (replaces the staff top bar)
      var topbar = document.getElementById("admTopbar");
      if (topbar) {
        var items = conf.groups[0].items;
        topbar.className = "bd-accbar";
        topbar.innerHTML =
          '<div class="bd-accbar-inner">' +
            '<div class="bd-accbar-who"><span class="bd-accbar-eyebrow"><i class="far fa-user"></i> My Account</span><h1>' + esc(title) + "</h1></div>" +
            '<div class="bd-accbar-user">' + this.userChip() +
              (preview ? '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-dash-exit-preview><i class="fas fa-arrow-right-from-bracket"></i> Exit Preview</button>'
                       : '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-urh-logout><i class="fas fa-arrow-right-from-bracket"></i> Log out</button>') +
            "</div>" +
            '<nav class="bd-accbar-tabs" aria-label="My account">' + items.map(function (item) {
              var n = item.badge ? counts[item.badge] : 0;
              return '<a href="' + item.href + '"' + (item.key === page ? ' class="is-active" aria-current="page"' : "") + (item.badge ? ' data-dash-badge="' + item.badge + '"' : "") + ">" +
                '<i class="' + item.icon + '"></i><span>' + item.label + "</span>" + (n > 0 ? '<span class="adm-nav-count">' + n + "</span>" : "") + "</a>";
            }).join("") + "</nav>" +
          "</div>";
      }

      // 3. Website footer (the same shared footer app.js puts on every public page)
      body.insertAdjacentHTML("beforeend",
        '<footer class="footer site-footer" id="siteFooter"><div class="footer-container footer-main">' +
          '<div class="footer-brand"><div class="footer-brand-row"><img src="' + U("assets/logo/LOGO LATEST TRANSPARENT.png") + '" alt="URHOME URFUTURE" class="footer-logo"><div class="footer-brand-name">URHOME URFUTURE</div></div>' +
            '<div class="footer-project-logos"><img src="' + U("assets/logo/Logo UiTM TRANSPARENT.png") + '" alt="UiTM" class="footer-uitm-logo"><div class="footer-project-text">FINAL<br>YEAR PROJECT</div></div></div>' +
          '<div class="footer-center"><div class="footer-socials" aria-label="Social media">' + soc("") + '</div><p class="footer-bottom">&copy; 2026 URHOME URFUTURE. Built for final year project, Malaysia. All Rights Reserved.</p></div>' +
          '<nav class="policy-container" aria-label="Policy links"><div class="policy-links"><a href="' + U("story.php") + '" class="policy-item">Terms of Use</a><a href="' + U("story.php") + '" class="policy-item">PDPA</a><a href="' + U("story.php") + '" class="policy-item">Corporate Info</a></div></nav>' +
        "</div></footer>");

      // Header behaviour (same as the public site): sticky shadow + mobile drawer
      var wrap = document.getElementById("desktopNavWrapper"), hb = document.getElementById("hamburgerBtn"), sn = document.getElementById("sideNav"), ov = document.getElementById("navOverlay");
      window.addEventListener("scroll", function () { if (wrap) wrap.classList.toggle("scrolled", window.scrollY > 40); });
      function openNav(on) { hb.classList.toggle("is-active", on); sn.classList.toggle("open", on); sn.setAttribute("aria-hidden", String(!on)); ov.classList.toggle("show", on); body.style.overflow = on ? "hidden" : ""; }
      hb.addEventListener("click", function () { openNav(!sn.classList.contains("open")); });
      document.getElementById("sideNavCloseBtn").addEventListener("click", function () { openNav(false); });
      ov.addEventListener("click", function () { openNav(false); });
      if (window.URH.refreshNav) window.URH.refreshNav();
    },

    userChip: function () {
      var me = this.me;
      var label = { buyer: "Buyer", designer: "Designer", admin: "Admin" }[this.role];
      return this.avatar(me ? me.name : label, me ? me.photo : "") +
        "<span><strong>" + esc(me ? me.name : label) + "</strong><small>" + esc(me ? me.email : "") + "</small></span>";
    },

    /** Refresh sidebar badges and the user chip after data changes. */
    refreshShell: function () {
      this.me = whoAmI(this.role);
      if (this.role === "admin") this.admin = this.me ? this.me.raw : null;
      var counts = badgeCounts(this.role, this.me);
      document.querySelectorAll(".adm-nav a[data-dash-badge], .bd-accbar-tabs a[data-dash-badge]").forEach(function (link) {
        var n = counts[link.getAttribute("data-dash-badge")] || 0;
        var badge = link.querySelector(".adm-nav-count");
        if (n > 0) {
          if (!badge) { badge = document.createElement("span"); badge.className = "adm-nav-count"; link.appendChild(badge); }
          badge.textContent = n;
        } else if (badge) {
          badge.remove();
        }
      });
      var chip = document.querySelector(".adm-side-user");
      if (chip) chip.innerHTML = this.userChip();
      var bchip = document.querySelector(".bd-accbar-user");
      if (bchip) { /* buyer bar: refresh name + photo, keep the log out button */
        var btn = bchip.querySelector("button"); bchip.innerHTML = this.userChip(); if (btn) bchip.appendChild(btn);
      }
      if (this.role === "buyer" && window.URH.refreshNav) window.URH.refreshNav();
      this.paintBellCount();
    },

    /* ---------------------------------------------------------------- notifications (buyer) */
    paintBellCount: function () {
      var el = document.getElementById("dashBellCount");
      if (!el || !this.me || this.role !== "buyer") return;
      var n = window.URH_DB.unreadCount(this.me.id);
      el.hidden = !n; el.textContent = n > 9 ? "9+" : String(n || "");
      var btn = document.getElementById("dashBell");
      if (btn) btn.setAttribute("aria-label", n ? "Notifications, " + n + " unread" : "Notifications");
    },

    /** List of alerts (used by the bell panel and the dashboard card). */
    notifListHtml: function (buyerID, limit) {
      var list = window.URH_DB.notificationsFor(buyerID);
      if (limit) list = list.slice(0, limit);
      if (!list.length) return '<div class="dash-notif-empty"><i class="far fa-bell-slash"></i><p>No notifications yet. We will let you know when your booking or design is approved.</p></div>';
      var ICON = { booking_approved: "fa-house-circle-check", customization_approved: "fa-pen-ruler", key_ready: "fa-key", key_appointment: "fa-calendar-check", keys_collected: "fa-house-chimney" };
      return '<ul class="dash-notif-list">' + list.map(function (n) {
        var when = String(n.created_at || "");
        var d = new Date(when);
        var label = isNaN(d) ? when : d.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
        return '<li class="dash-notif' + (Number(n.is_read) ? "" : " is-unread") + '">' +
          '<a href="' + esc(n.link || "#") + '" data-notif="' + esc(n.notificationID) + '">' +
            '<span class="dash-notif-icon"><i class="fas ' + (ICON[n.notif_type] || "fa-bell") + '"></i></span>' +
            "<span><strong>" + esc(n.title) + "</strong><span>" + esc(n.message) + "</span><small>" + esc(label) + "</small></span>" +
          "</a></li>";
      }).join("") + "</ul>";
    },

    bindBell: function () {
      var self = this, btn = document.getElementById("dashBell"), panel = document.getElementById("dashBellPanel");
      if (!btn || !panel) return;
      function paint() {
        panel.innerHTML = '<div class="dash-bell-head"><strong>Notifications</strong>' +
          '<button type="button" class="urh-link" data-notif-all>Mark all as read</button></div>' + self.notifListHtml(self.me.id, 8) +
          '<a class="dash-bell-more" href="dashboard.php#alerts">See all on your dashboard</a>';
      }
      function close() { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); }
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        if (!panel.hidden) return close();
        paint(); panel.hidden = false; btn.setAttribute("aria-expanded", "true");
      });
      document.addEventListener("click", function (e) {
        var t = e.target instanceof Element ? e.target : null;
        if (!t) return;
        var a = t.closest("[data-notif]");
        if (a) { window.URH_DB.markRead(self.me.id, a.getAttribute("data-notif")); self.paintBellCount(); return; }
        if (t.closest("[data-notif-all]")) {
          window.URH_DB.markRead(self.me.id); self.paintBellCount(); paint();
          document.dispatchEvent(new CustomEvent("dash:notifs"));
          return;
        }
        if (!panel.hidden && !t.closest(".dash-bell-wrap")) close();
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { close(); btn.focus(); } });
    },

    /* ---------------------------------------------------------------- build timeline */
    /** "What's in the price": the build package (materials, labour, contractor) as a fold-out table. */
    costPackageHtml: function (min, max, open) {
      var rm = window.URH.formatRM, rows = window.URH_DB.breakdownFromRange(min, max);
      if (!Number(min)) return "";
      var money = function (r) { return rm(r.min) + (r.max > r.min ? " – " + rm(r.max) : ""); };
      var sum = function (g) { return rows.filter(function (r) { return r.group === g; }).reduce(function (t, r) { return { min: t.min + r.min, max: t.max + r.max, share: t.share + r.share }; }, { min: 0, max: 0, share: 0 }); };
      var mat = sum("Materials"), lab = sum("Labour"), con = sum("Contractor & site");
      return '<details class="dash-pkg"' + (open ? " open" : "") + '><summary><i class="fas fa-list-check"></i> What\'s in the price: full build package</summary>' +
        '<div class="dash-pkg-split">' +
          '<span><b>' + mat.share + '%</b> Materials<small>' + esc(money(mat)) + '</small></span>' +
          '<span><b>' + lab.share + '%</b> Labour<small>' + esc(money(lab)) + '</small></span>' +
          '<span><b>' + con.share + '%</b> Contractor &amp; site<small>' + esc(money(con)) + '</small></span>' +
        '</div><ul class="dash-pkg-list">' + rows.map(function (r) {
          return '<li><i class="fas ' + esc(r.icon) + '" aria-hidden="true"></i><div><strong>' + esc(r.name) + ' <em>' + r.share + '%</em></strong><small>' + esc(r.items) + '</small></div><span>' + esc(money(r)) + '</span></li>';
        }).join("") + '</ul><p class="dash-pkg-note">Included: everything needed to build the house and hand it over ready to live in. Not included: the land, architect and engineer fees, council permits, furniture and electrical appliances. Your designer confirms the final quote.</p></details>';
    },

    /* ---------------------------------------------------------------- payment plan (buyer) */
    /** Progress billing + estimated monthly bank instalment. kind: "booking" | "design". Display only: no real payments. */
    paymentPlanHtml: function (rec, kind) {
      var D = window.URH_DB, rm = window.URH.formatRM, plan = D.paymentPlan(rec, kind);
      if (plan.closed) return '<div class="dash-empty"><i class="fas fa-ban"></i><p>This booking is ' + esc(String(rec.bookingStatus).toLowerCase()) + ", so there is nothing to pay.</p></div>";
      var money = function (v) { return rm(Math.round(v)); };
      var ST = { Paid: ["completed", "fa-circle-check"], Billed: ["action", "fa-file-invoice"], Upcoming: ["pending", "fa-clock"], Held: ["valid", "fa-scale-balanced"] };
      var pill = function (s) { var k = ST[s] || ST.Upcoming; return '<span class="urh-status urh-status--' + k[0] + '"><i class="fas ' + k[1] + '" aria-hidden="true"></i> ' + esc(s) + "</span>"; };
      var head = plan.started
        ? (plan.billed ? '<div class="dash-pay-alert"><i class="fas fa-file-invoice"></i><span><strong>' + money(plan.billed) + " has been billed.</strong> " +
            (plan.cash ? "Please pay within 30 days of the developer's notice." : "The developer sends this bill to " + esc(plan.bank) + ", which pays it from your loan. Payment is due within 30 days of the notice.") + "</span></div>"
          : "")
        : '<div class="dash-pay-alert is-info"><i class="fas fa-circle-info"></i><span>' + (kind === "booking"
            ? "Billing starts after your booking is confirmed and you sign the Sale &amp; Purchase Agreement (SPA). Nothing is charged before that, and there is <strong>no booking fee</strong>."
            : "Billing starts when your design is approved and you sign the building contract.") + "</span></div>";
      var calc = plan.cash
        ? '<div class="dash-pay-cash"><i class="fas fa-money-bill-wave"></i> You chose to pay in <strong>cash</strong>, so there is no bank loan or monthly instalment. You pay each stage below yourself.</div>'
        : '<div class="dash-pay-calc" data-pay-calc data-loan="' + plan.loan + '">' +
            '<div class="dash-pay-monthly"><small>Estimated monthly instalment</small><strong data-pay-monthly>' + money(plan.monthly) + "</strong><span>paid to " + esc(plan.bank) + ", <b>not</b> to UrHome</span></div>" +
            '<label>Loan tenure<span><input type="number" min="5" max="35" step="1" value="' + plan.tenure + '" data-pay-years> years</span></label>' +
            '<label>Interest rate<span><input type="number" min="0" max="15" step="0.05" value="' + plan.rate + '" data-pay-rate> % a year</span></label>' +
            '<button type="button" class="urh-link" data-pay-reset data-years="' + plan.tenure + '" data-rate="' + plan.rate + '">Reset</button>' +
          "</div>";
      return head +
        '<div class="dash-pay-sum">' +
          "<div><small>" + esc(plan.priceLabel) + "</small><strong>" + money(plan.price) + "</strong></div>" +
          "<div><small>Down payment (10%)</small><strong>" + money(plan.down) + "</strong></div>" +
          "<div><small>" + (plan.cash ? "Balance (90%), paid by you" : "Loan amount (90%)") + "</small><strong>" + money(plan.price - plan.down) + "</strong></div>" +
          "<div><small>Paid so far</small><strong>" + money(plan.paid) + "</strong></div>" +
        "</div>" + calc +
        '<div class="dash-pay-head"><h4>Progress billing</h4><span>' + esc(plan.schedule) + " · Construction: " + esc(plan.buildText) + "</span></div>" +
        '<div class="dash-pay-table-wrap"><table class="dash-pay-table"><thead><tr><th>#</th><th>Stage</th><th>%</th><th>Amount</th><th>Paid by</th><th>Status</th></tr></thead><tbody>' +
          plan.rows.map(function (r) {
            return '<tr class="is-' + r.status.toLowerCase() + '"><td>' + r.no + "</td><td>" + esc(r.name) + "</td><td>" + r.pct + "%</td><td>" + money(r.amount) + "</td><td>" + esc(r.payer) + "</td><td>" + pill(r.status) + "</td></tr>";
          }).join("") +
        "</tbody></table></div>" +
        '<p class="dash-pay-note">' + (kind === "booking"
          ? "Stages follow the Third Schedule of the Housing Development (Control and Licensing) Regulations 1989. Each bill comes with the architect's certificate and is due within 30 days of the developer's notice. The last 5% stays with the developer's lawyer while defects are fixed."
          : "For a banglo on your own land the builder bills by construction stage, in the same way as Schedule G. The amount is based on your automatic building estimate; your designer and builder confirm the final contract.") +
        " This page is a guide only: no payment is taken here.</p>";
    },

    /** Live monthly instalment when the buyer tries a different tenure or interest rate (not saved). */
    bindPaymentPlan: function (root) {
      var box = root.querySelector("[data-pay-calc]");
      if (!box) return;
      var loan = Number(box.getAttribute("data-loan")), yrs = box.querySelector("[data-pay-years]"), rate = box.querySelector("[data-pay-rate]"), out = box.querySelector("[data-pay-monthly]");
      function paint() { var m = window.URH_DB.monthlyInstalment(loan, yrs.value, rate.value); out.textContent = m ? window.URH.formatRM(Math.round(m)) : "-"; }
      yrs.addEventListener("input", paint); rate.addEventListener("input", paint);
      box.querySelector("[data-pay-reset]").addEventListener("click", function () { yrs.value = this.getAttribute("data-years"); rate.value = this.getAttribute("data-rate"); paint(); });
    },

    /** Detail-grid rows: built-up size, build time and Estimated Completion Date of a design. */
    timelineRows: function (c) {
      var tl = window.URH_DB.customTimeline(c);
      var f = window.URH.formatDate;
      var parts = ["6 months base"];
      if (tl.sqft > 1500) parts.push("+" + Math.ceil((tl.sqft - 1500) / 500) + " for size above 1,500 sq ft");
      if (tl.floors >= 2) parts.push("+2 for a 2nd floor");
      var rm = window.URH.formatRM, cmin = Number(c.estimated_cost_min || 0), cmax = Number(c.estimated_cost_max || 0);
      return "<div><small>Built-up area</small><span>" + (tl.sqft ? esc(tl.sqft.toLocaleString("en-MY")) + " sq ft" : "-") + "</span></div>" +
        '<div><small>Estimated building cost</small><span class="dash-eta">' + (cmin ? esc(rm(cmin) + (cmax > cmin ? " – " + rm(cmax) : "")) +
          ' <span class="t-muted" style="font-weight:500">(automatic: materials, labour &amp; contractor)</span>' : "-") + "</span></div>" +
        (cmin ? '<div class="dash-pkg-row">' + window.URHDash.costPackageHtml(cmin, cmax) + "</div>" : "") +
        "<div><small>Estimated build time</small><span>" + tl.months + " months <span class=\"t-muted\" style=\"font-weight:500\">(" + esc(parts.join(", ")) + ")</span></span></div>" +
        "<div><small>" + (tl.approved ? "Approval / start date" : "Start date") + "</small><span>" + (tl.approved ? esc(f(tl.start)) : "When the design is approved") + "</span></div>" +
        '<div><small>Estimated Completion Date</small><span class="dash-eta">' + (tl.approved
          ? '<i class="far fa-calendar-check"></i> ' + esc(f(tl.completion))
          : '<i class="far fa-hourglass-half"></i> ' + tl.months + " months after approval <span class=\"t-muted\" style=\"font-weight:500\">(about " + esc(f(tl.ifApprovedToday)) + " if approved today)</span>") + "</span></div>";
    },

    /** Detail-grid row: Estimated Completion Date for a booking of an existing home. */
    bookingEtaRow: function (b) {
      var bt = window.URH_DB.bookingTimeline(b);
      var txt = bt.ready ? (bt.start ? "Ready now: completed (approved " + window.URH.formatDate(bt.start) + ")" : "Ready now: construction completed") : bt.text;
      return '<div><small>Estimated Completion Date</small><span class="dash-eta"><i class="far fa-calendar-check"></i> ' + esc(txt) + "</span></div>";
    },

    /* ---------------------------------------------------------------- key collection */
    keyBadge: function (rec) {
      var s = rec.handover_status || "Not Ready";
      var k = { "Not Ready": "pending", "Ready for Key Collection": "approved", "Appointment Scheduled": "valid", "Keys Collected": "completed" }[s];
      var waiting = s === "Ready for Key Collection" && rec.key_appointment_date && !Number(rec.key_appointment_confirmed);
      return '<span class="urh-status urh-status--' + k + '"><i class="fas fa-key" style="margin-right:5px"></i>' + esc(waiting ? "Appointment requested" : s) + "</span>";
    },

    keyStepsHtml: function (rec) {
      var steps = window.URH_DB.HANDOVER_STEPS, at = Math.max(0, steps.indexOf(rec.handover_status || "Not Ready"));
      return '<ol class="dash-keysteps">' + steps.map(function (s, i) {
        return '<li class="' + (i < at || (i === at && i === steps.length - 1) ? "is-done" : (i === at ? "is-current" : "")) + '"><span>' + (i + 1) + "</span>" + esc(s) + "</li>";
      }).join("") + "</ol>";
    },

    /** Buyer: key collection panel (status, booking form, pass). table: BOOKINGS | CUSTOMIZATION */
    keySectionHtml: function (rec, table) {
      var D = window.URH_DB, s = rec.handover_status || "Not Ready";
      var custom = table === "CUSTOMIZATION" || rec.uiSource === "customize";
      var html = this.keyStepsHtml(rec);
      if (s === "Not Ready") {
        var why = table === "BOOKINGS"
          ? (rec.bookingStatus === "Confirmed" ? "Your home is not ready for handover yet. We will notify you when you can collect your keys." : "Key collection opens after your booking is confirmed and the home is ready.")
          : (rec.status === "Approved" ? "Your bungalow is being built. We will notify you when you can collect your keys." : "Key collection opens after your design is approved and the bungalow is built.");
        return html + '<div class="adm-note"><i class="fas fa-lock"></i><div>' + esc(why) + "</div></div>";
      }
      if (s === "Keys Collected") {
        return html + '<div class="adm-note is-ok"><i class="fas fa-house-chimney"></i><div>Keys collected on <strong>' + esc(window.URH.formatDate(rec.keys_collected_at)) + "</strong>. Welcome home!</div></div>" +
          '<div class="dash-key-actions"><button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-key-pass><i class="fas fa-id-card"></i> View Key Collection Pass</button></div>';
      }
      var scheduled = s === "Appointment Scheduled";
      var requested = !!rec.key_appointment_date;
      var v = rec.handover_venue_name ? { type: rec.handover_location_type, name: rec.handover_venue_name, address: rec.handover_venue_address, officer: rec.handover_officer } : D.venueFor(rec);
      var t2 = new Date(D.todayIso() + "T00:00:00Z"); t2.setUTCDate(t2.getUTCDate() + 1);
      var minDate = t2.toISOString().slice(0, 10);
      html += '<div class="adm-note ' + (scheduled ? "is-ok" : "") + '"><i class="fas ' + (scheduled ? "fa-calendar-check" : "fa-key") + '"></i><div>' +
        (scheduled ? "Your appointment is confirmed. Print your Key Collection Pass and bring the items listed on it."
          : (requested ? "Thanks! We received your preferred date. The admin team will confirm it soon. You can still change it below."
            : "Your home is ready! You can now claim your key. Pick a date, time slot and venue below.")) + "</div></div>";
      if (!scheduled) {
        var choices = D.venueChoices(rec);
        html += '<form class="dash-key-form" data-key-form novalidate>' +
          '<div class="adm-form-grid">' +
            '<div class="adm-field"><label for="kDate">Preferred date <span class="req">*</span></label>' +
              '<input class="adm-input" type="date" id="kDate" min="' + minDate + '" value="' + esc(rec.key_appointment_date || "") + '">' +
              '<span class="adm-hint">Monday to Saturday.</span></div>' +
            '<div class="adm-field"><label for="kSlot">Time slot <span class="req">*</span></label><select class="adm-select" id="kSlot"><option value="">Choose a time slot</option>' +
              D.TIME_SLOTS.map(function (x) { return "<option" + (x === rec.key_time_slot ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + "</select></div>" +
            '<div class="adm-field is-full"><span class="adm-label">Handover venue <span class="req">*</span></span>' +
              (custom
                ? '<div class="adm-pick-list" role="radiogroup" aria-label="Handover venue">' + choices.map(function (c) {
                    var cv = D.venueFor(Object.assign({}, rec, { handover_location_type: c }), c);
                    return '<label class="adm-pick"><input type="radio" name="kVenue" value="' + c + '"' + ((v.type || "hq_office") === c ? " checked" : "") + ">" +
                      '<span class="dash-key-venue-ico"><i class="fas ' + (c === "owner_lot" ? "fa-map-location-dot" : "fa-building") + '"></i></span>' +
                      "<span><strong>" + esc(c === "owner_lot" ? "On-Site at Owner's Lot" : "Main HQ Office") + "</strong><small>" + esc(c === "owner_lot" ? "Meet the handover team at your own lot" : cv.address) + "</small></span></label>";
                  }).join("") + "</div>" +
                  '<div class="adm-field" id="kLotWrap" style="margin-top:10px"' + (v.type === "owner_lot" ? "" : " hidden") + '><label for="kLot">Your lot address <span class="req">*</span></label>' +
                  '<input class="adm-input" id="kLot" value="' + esc(v.type === "owner_lot" ? v.address : "") + '" placeholder="e.g. Lot 12, Jalan Banglo 3, 43800 Dengkil, Selangor"></div>'
                : '<div class="dash-key-venue"><span class="dash-key-venue-ico"><i class="fas fa-building"></i></span><span><strong>' + esc(v.name) + "</strong><small>" + esc(v.address) + "</small><small>Officer-in-Charge: " + esc(v.officer) + "</small></span></div>") +
            "</div>" +
          "</div>" +
          '<div class="dash-key-actions"><button type="submit" class="urh-btn urh-btn--sm"><i class="fas fa-calendar-plus"></i> ' + (requested ? "Update request" : "Request appointment") + "</button>" +
          '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-key-pass><i class="fas fa-id-card"></i> Key Collection Pass</button></div>' +
        "</form>";
      } else {
        html += '<div class="adm-detail" style="margin-top:12px">' +
          "<div><small>Date</small><span>" + esc(window.URH.formatDate(rec.key_appointment_date)) + "</span></div>" +
          "<div><small>Time slot</small><span>" + esc(rec.key_time_slot) + "</span></div>" +
          "<div><small>Venue</small><span>" + esc(v.name) + "</span></div>" +
          "<div><small>Officer-in-Charge</small><span>" + esc(v.officer) + "</span></div>" +
        "</div>" +
        '<div class="dash-key-actions"><button type="button" class="urh-btn urh-btn--sm" data-key-pass><i class="fas fa-print"></i> Print Key Collection Pass</button></div>';
      }
      return html;
    },

    /** Wire the buyer key panel inside root. onSaved() redraws the page. */
    bindKeySection: function (root, rec, table, onSaved) {
      var self = this, D = window.URH_DB, id = rec.bookingID || rec.customizationID;
      root.querySelectorAll("[data-key-pass]").forEach(function (b) { b.addEventListener("click", function () { self.openKeyPass(table, id); }); });
      var form = root.querySelector("[data-key-form]");
      if (!form) return;
      form.addEventListener("change", function (e) {
        if (e.target.name === "kVenue") form.querySelector("#kLotWrap").hidden = e.target.value !== "owner_lot";
      });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        self.clearErrors(form);
        var date = form.querySelector("#kDate"), slot = form.querySelector("#kSlot");
        var ok = true;
        function bad(el, msg) { self.fieldError(el, msg); ok = false; }
        if (!date.value) bad(date, "Choose a date.");
        else if (date.value <= D.todayIso()) bad(date, "Choose a date from tomorrow onwards.");
        else if (new Date(date.value + "T00:00:00").getDay() === 0) bad(date, "The office is closed on Sundays. Choose Monday to Saturday.");
        if (!slot.value) bad(slot, "Choose a time slot.");
        var pick = form.querySelector('input[name="kVenue"]:checked');
        var type = pick ? pick.value : "site_office";
        var lot = form.querySelector("#kLot");
        if (type === "owner_lot" && !lot.value.trim()) bad(lot, "Enter the address of your lot.");
        if (!ok) return;
        var v = type === "owner_lot" ? { type: "owner_lot", name: "On-Site at Owner's Lot", address: lot.value.trim(), officer: D.HQ_OFFICE.officer } : D.venueFor(rec, type);
        var db = D.get(), key = table === "BOOKINGS" ? "bookingID" : "customizationID";
        var row = db[table].find(function (r) { return r[key] === id; });
        Object.assign(row, { key_appointment_date: date.value, key_time_slot: slot.value, key_appointment_confirmed: 0,
          handover_location_type: v.type, handover_venue_name: v.name, handover_venue_address: v.address, handover_officer: v.officer });
        D.save(db);
        self.toast("Appointment requested for " + window.URH.formatDate(date.value) + ", " + slot.value + ". The admin team will confirm it.");
        if (onSaved) onSaved();
      });
    },

    /** Printable Key Collection Pass. */
    keyPassHtml: function (rec, table) {
      var D = window.URH_DB, f = window.URH.formatDate;
      var buyer = D.getBuyer(rec.buyerID) || {};
      var isB = table === "BOOKINGS";
      var p = isB ? D.getProperty(rec.propertyID) || {} : {};
      var v = rec.handover_venue_name ? { name: rec.handover_venue_name, address: rec.handover_venue_address, officer: rec.handover_officer } : D.venueFor(rec);
      var confirmed = rec.handover_status === "Appointment Scheduled" || rec.handover_status === "Keys Collected";
      var joint = isB && Number(rec.is_joint_spouse) === 1;
      var row = function (k, val) { return "<tr><th>" + esc(k) + "</th><td>" + esc(val) + "</td></tr>"; };
      var lotTxt = isB ? p.propertyName + " · " + rec.selectedLotSize + " · " + (p.propertyLocation || "")
        : "Customized bungalow: " + rec.designName + " · " + (rec.lot_label ? rec.lot_label + " (" + Number(rec.lot_sqft || 0).toLocaleString("en-MY") + " sq ft)" : "Own lot");
      return '<div class="dash-keypass">' +
        (confirmed ? "" : '<div class="dash-slip-watermark" aria-hidden="true">NOT YET CONFIRMED</div>') +
        '<header class="dash-keypass-head"><div class="dash-slip-brand"><img src="../assets/logo/LOGO LATEST TRANSPARENT.png" alt="URHOME URFUTURE logo"><div><strong>URHOME URFUTURE</strong><small>Key Collection Pass</small></div></div>' +
          '<div class="dash-keypass-code"><small>Key Claim Code</small><strong>' + esc(rec.key_claim_code || D.keyCode(rec)) + "</strong></div></header>" +
        '<div class="dash-keypass-meta">' +
          "<div><small>" + (isB ? "Booking ID" : "Request ID") + "</small><strong>" + esc(rec.bookingID || rec.customizationID) + "</strong></div>" +
          "<div><small>Date</small><strong>" + esc(rec.key_appointment_date ? f(rec.key_appointment_date) : "To be confirmed") + "</strong></div>" +
          "<div><small>Time slot</small><strong>" + esc(rec.key_time_slot || "To be confirmed") + "</strong></div>" +
        "</div>" +
        '<table class="dash-slip-table"><tbody>' +
          row("Owner", ((buyer.buyerFName || "") + " " + (buyer.buyerLName || "")).trim()) + row("MyKad No.", buyer.buyerICNumber || "-") +
          (joint ? row("Joint owner (spouse)", rec.spouse_name + " · " + rec.spouse_ic) : "") +
          row(isB ? "Property / unit" : "Home / lot", lotTxt) +
          row("Venue", v.name) + row("Address", v.address || "-") + row("Officer-in-Charge", v.officer || "-") +
          row("Appointment", confirmed ? "Confirmed" : "Waiting for admin confirmation") +
          (rec.keys_collected_at ? row("Keys collected", f(rec.keys_collected_at)) : "") +
        "</tbody></table>" +
        "<h4>Please bring</h4>" +
        '<ul class="dash-keypass-check">' +
          "<li>Your MyKad (original)</li>" +
          "<li>" + (isB ? "Booking Slip / SPA reference (Booking no. " + esc(rec.bookingID) + ")" : "Design approval / SPA reference (" + esc(rec.customizationID) + ")") + "</li>" +
          (joint ? "<li>Spouse MyKad (joint application)</li>" : "") +
          "<li>This Key Collection Pass (printed or on your phone)</li>" +
        "</ul>" +
        '<p class="dash-slip-note">Keys are released only to the registered owner' + (joint ? "s" : "") + ". Please arrive 10 minutes early.</p>" +
        '<div class="dash-slip-signs"><div class="dash-slip-sign"><span class="dash-slip-line"></span><strong>Officer-in-Charge</strong><small>' + esc(v.officer || "") + '</small></div>' +
          '<div class="dash-slip-sign"><span class="dash-slip-line"></span><strong>Owner\'s signature</strong><small>Date:</small></div></div>' +
      "</div>";
    },

    openKeyPass: function (table, id) {
      var D = window.URH_DB, key = table === "BOOKINGS" ? "bookingID" : "customizationID";
      var rec = (D.get()[table] || []).find(function (r) { return r[key] === id; });
      if (!rec) return;
      var html = this.keyPassHtml(rec, table);
      var canPrint = rec.handover_status === "Appointment Scheduled" || rec.handover_status === "Keys Collected";
      var m = this.openModal({
        size: "lg", title: "Key Collection Pass", subtitle: (rec.key_claim_code || D.keyCode(rec)) + " · " + rec.handover_status,
        body: html,
        foot: '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-close>Close</button>' +
          '<button type="button" class="urh-btn urh-btn--sm" id="kpPrint"' + (canPrint ? "" : ' disabled title="Available after the admin confirms your appointment"') + '><i class="fas fa-print"></i> Print pass</button>'
      });
      var btn = m.el.querySelector("#kpPrint");
      btn.addEventListener("click", function () {
        var box = document.createElement("div");
        box.id = "keyPassPrint"; box.innerHTML = html;
        document.body.appendChild(box);
        document.body.classList.add("dash-printing-key");
        window.print();
        setTimeout(function () { document.body.classList.remove("dash-printing-key"); box.remove(); }, 400);
      });
    },

    /** Admin: key handover window. table: BOOKINGS | CUSTOMIZATION */
    openKeyAdmin: function (table, id, onDone) {
      var self = this, D = window.URH_DB, f = window.URH.formatDate;
      var key = table === "BOOKINGS" ? "bookingID" : "customizationID";
      var rec = (D.get()[table] || []).find(function (r) { return r[key] === id; });
      if (!rec) return;
      var s = rec.handover_status || "Not Ready";
      var buyer = D.getBuyer(rec.buyerID) || {};
      var v = rec.handover_venue_name ? { name: rec.handover_venue_name, address: rec.handover_venue_address, officer: rec.handover_officer } : D.venueFor(rec);
      var requested = !!rec.key_appointment_date;
      var body = this.keyStepsHtml(rec) +
        '<div class="adm-detail" style="margin-top:16px">' +
          "<div><small>Buyer</small><span>" + esc(((buyer.buyerFName || "") + " " + (buyer.buyerLName || "")).trim()) + "</span></div>" +
          "<div><small>Key status</small><span>" + this.keyBadge(rec) + "</span></div>" +
          "<div><small>Key Claim Code</small><span>" + esc(rec.key_claim_code || "Given when ready") + "</span></div>" +
          "<div><small>Venue</small><span>" + esc(v.name) + "</span></div>" +
          "<div><small>Officer-in-Charge</small><span>" + esc(v.officer || "-") + "</span></div>" +
          "<div><small>Address</small><span>" + esc(v.address || "-") + "</span></div>" +
          "<div><small>Requested date</small><span>" + esc(requested ? f(rec.key_appointment_date) + ", " + rec.key_time_slot : "Not requested yet") + "</span></div>" +
          (rec.keys_collected_at ? "<div><small>Keys collected</small><span>" + esc(f(rec.keys_collected_at)) + "</span></div>" : "") +
        "</div>";
      var foot = '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-close>Close</button>';
      if (s !== "Not Ready") foot = '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-kadm="pass"><i class="fas fa-id-card"></i> View pass</button>' + foot;
      if (s === "Not Ready") {
        body += '<p class="adm-hint" style="margin-top:12px">When the home is built and ready, the buyer gets an alert and can pick a key collection date.</p>';
        foot += '<button type="button" class="urh-btn urh-btn--sm" data-kadm="ready"><i class="fas fa-key"></i> Mark Ready for Key Collection</button>';
      } else if (s === "Ready for Key Collection") {
        body += requested ? '<p class="adm-hint" style="margin-top:12px">Check the requested date with the Officer-in-Charge, then confirm it. The buyer will be able to print the pass.</p>'
          : '<p class="adm-hint" style="margin-top:12px">Waiting for the buyer to pick a date, time slot and venue.</p>';
        if (requested) foot += '<button type="button" class="urh-btn urh-btn--sm" data-kadm="confirm"><i class="fas fa-calendar-check"></i> Confirm appointment</button>';
      } else if (s === "Appointment Scheduled") {
        body += '<p class="adm-hint" style="margin-top:12px">After the keys are handed over in person, mark them as collected.</p>';
        foot += '<button type="button" class="urh-btn urh-btn--sm" data-kadm="collected"><i class="fas fa-house-chimney"></i> Mark Keys Collected</button>';
      }
      var m = this.openModal({ title: "Key handover · " + id, subtitle: (table === "BOOKINGS" ? "Booking" : "Customized bungalow") + " · " + s, body: body, foot: foot });
      m.el.addEventListener("click", function (e) {
        var b = e.target.closest("[data-kadm]");
        if (!b) return;
        var a = b.getAttribute("data-kadm");
        if (a === "pass") return self.openKeyPass(table, id);
        var next = { ready: "Ready for Key Collection", confirm: "Appointment Scheduled", collected: "Keys Collected" }[a];
        D.setHandover(table, id, { handover_status: next });
        m.close();
        self.toast(id + ": " + next + "." + (a === "ready" ? " The buyer has been notified." : (a === "confirm" ? " The buyer can now print the Key Collection Pass." : "")));
        if (onDone) onDone();
      });
    },

    /* ---------------------------------------------------------------- make a booking (buyer) */
    /** The EXISTING HOME / CUSTOMIZE HOME choice, same #5e002c cards as make-booking.php. */
    openMakeBooking: function () {
      var body =
        '<div class="dash-choice">' +
          '<div class="urh-choice-grid">' +
            '<div class="urh-choice-item">' +
              '<a href="' + window.URH.url("existing-homes.php") + '" class="urh-choice-card urh-choice-card--left" id="dcExistingCard" aria-describedby="dcExisting">Existing<br>Home</a>' +
              '<p class="urh-choice-caption" id="dcExisting"><strong><i class="fas fa-house"></i> Ready-built homes</strong>' +
                "Browse our 8 developments, choose your lot size and book.</p>" +
            "</div>" +
            '<div class="urh-choice-item">' +
              '<a href="' + window.URH.floorlyUrl("index.php") + '" class="urh-choice-card urh-choice-card--right" id="dcCustomCard" aria-describedby="dcCustom">Customize<br>Home</a>' +
              '<p class="urh-choice-caption" id="dcCustom"><strong><i class="fas fa-pen-ruler"></i> Floorly by UrHome UrFuture</strong>' +
                "Draw your own layout and send it to a designer for review.</p>" +
            "</div>" +
          "</div>" +
        "</div>";
      this.openModal({
        size: "lg",
        title: "Make a Booking",
        subtitle: "How would you like to start?",
        body: body
      });
    },

    /* ---------------------------------------------------------------- view as buyer (admin) */
    openPreviewChooser: function (buyerID, startKey) {
      var db = window.URH_DB.get();
      if (!db.BUYER.length) {
        this.toast("Add a buyer account first, then you can preview as that buyer.", "error");
        return;
      }
      var selBuyer = buyerID && window.URH_DB.getBuyer(buyerID) ? buyerID : db.BUYER[0].buyerID;
      var selStart = startKey || "account";
      var self = this;

      var body =
        '<div class="adm-field"><span class="adm-label">1. Choose a buyer account</span>' +
          '<div class="adm-pick-list" role="radiogroup" aria-label="Buyer">' +
            db.BUYER.map(function (b) {
              var name = ((b.buyerFName || "") + " " + (b.buyerLName || "")).trim() || b.buyerEmail;
              var n = db.BOOKINGS.filter(function (x) { return x.buyerID === b.buyerID; }).length;
              return '<label class="adm-pick"><input type="radio" name="pvBuyer" value="' + esc(b.buyerID) + '"' + (b.buyerID === selBuyer ? " checked" : "") + ">" +
                self.avatar(name, b.uiPhoto) +
                "<span><strong>" + esc(name) + "</strong><small>" + esc(b.buyerID) + " &middot; " + n + " booking" + (n === 1 ? "" : "s") + "</small></span></label>";
            }).join("") +
          "</div></div>" +
        '<div class="adm-field" style="margin-top:18px"><span class="adm-label">2. Start the preview on</span>' +
          '<div class="adm-pick-list adm-pick-list--starts" role="radiogroup" aria-label="Start page">' +
            window.URH.PREVIEW_STARTS.map(function (s) {
              return '<label class="adm-pick"><input type="radio" name="pvStart" value="' + s.key + '"' + (s.key === selStart ? " checked" : "") + ">" +
                '<span class="adm-pick-icon"><i class="' + s.icon + '"></i></span>' +
                "<span><strong>" + esc(s.label) + "</strong><small>" + esc(s.desc) + "</small></span></label>";
            }).join("") +
          "</div></div>";

      var m = this.openModal({
        title: "View as Buyer",
        subtitle: "See the site exactly as a buyer does. A banner with Exit Preview stays at the top.",
        body: body,
        foot: '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-close>Cancel</button>' +
              '<button type="button" class="urh-btn urh-btn--sm" id="pvStart"><i class="fas fa-eye"></i> Start preview</button>'
      });
      m.el.querySelector("#pvStart").addEventListener("click", function () {
        var b = m.el.querySelector('input[name="pvBuyer"]:checked');
        var s = m.el.querySelector('input[name="pvStart"]:checked');
        window.URH.startPreview(b ? b.value : selBuyer, s ? s.value : selStart);
      });
    },

    /* ---------------------------------------------------------------- booking journey */
    /**
     * journey(booking) -> [{ label, sub, state: "done"|"current"|"blocked"|"todo", icon }]
     * Existing home: Submitted > Admin review > Approved > Confirmed
     * Customize:     Submitted > Designer assigned > Design review > Design approved > Confirmed
     */
    journey: function (b) {
      var D = window.URH_DB;
      var st = b.bookingStatus;
      var closed = st === "Rejected" || st === "Cancelled";
      var confirmed = st === "Confirmed";
      var waiting = st === "Pending" || st === "Action Required";
      var steps = [{ label: "Booking submitted", sub: window.URH.formatDate(b.bookingDate), state: "done", icon: "fa-file-signature" }];
      steps.push({ label: "Document check", icon: "fa-file-shield",
        sub: st === "Action Required" ? "Re-upload needed" : (st === "Pending" ? "In progress" : (closed ? st : "Checked")),
        state: closed ? "blocked" : (st === "Action Required" ? "blocked" : (st === "Pending" ? "current" : "done")) });

      if (b.uiSource !== "customize") {
        steps.push({ label: "Booking approved", sub: closed ? "-" : (waiting ? "Waiting" : "Approved"), icon: "fa-circle-check",
          state: closed ? "todo" : (waiting ? "todo" : "done") });
      } else {
        var c = D.customizationForBooking(b.bookingID);
        var cs = c ? c.status : "Pending Assignment";
        var hasDesigner = !!(c && c.designerID);
        var designer = hasDesigner ? D.getDesigner(c.designerID) : null;
        steps.push({ label: "Designer assigned", sub: hasDesigner ? (designer ? designer.designerName : c.designerID) : "Waiting for admin", icon: "fa-user-pen",
          state: closed ? "todo" : (hasDesigner ? "done" : "current") });
        steps.push({ label: "Design review", icon: "fa-pen-ruler",
          sub: cs === "Revision Needed" ? "Revision needed" : (cs === "Approved" ? "Reviewed" : (hasDesigner ? "In review" : "-")),
          state: closed ? "todo" : (cs === "Approved" ? "done" : (cs === "Revision Needed" ? "blocked" : (hasDesigner ? "current" : "todo"))) });
        steps.push({ label: "Design approved", sub: cs === "Approved" ? "Approved" : "Waiting", icon: "fa-circle-check",
          state: cs === "Approved" ? "done" : "todo" });
      }

      var readyToConfirm = !closed && !confirmed && steps[steps.length - 1].state === "done";
      steps.push({ label: "Booking confirmed", icon: "fa-house-circle-check",
        sub: confirmed ? "Slip ready" : (closed ? st : (readyToConfirm ? "Admin confirming" : "Waiting")),
        state: confirmed ? "done" : (readyToConfirm ? "current" : (closed ? "blocked" : "todo")) });
      return steps;
    },

    /** Markup for journey(): <ol class="dash-tracker">. */
    trackerHtml: function (b) {
      var steps = this.journey(b);
      return '<ol class="dash-tracker" style="--steps:' + steps.length + '">' + steps.map(function (s) {
        var icon = s.state === "done" ? "fa-check" : (s.state === "blocked" ? "fa-exclamation" : s.icon);
        return '<li class="is-' + s.state + '"' + (s.state === "current" ? ' aria-current="step"' : "") + '>' +
          '<span class="dash-tracker-dot"><i class="fas ' + icon + '"></i></span>' +
          "<div><strong>" + esc(s.label) + "</strong><small>" + esc(s.sub) + "</small></div></li>";
      }).join("") + "</ol>";
    },

    /** Pictures of a Floorly design: every level + 3D view from the latest version that has them. */
    designImages: function (c) {
      var revs = (c && c.revisions) || [];
      for (var i = revs.length - 1; i >= 0; i--) {
        if (revs[i].images && revs[i].images.length) return revs[i].images;
        if (revs[i].image) return [{ label: "Plan v" + revs[i].version, image: revs[i].image }];
      }
      return c && c.planImage ? [{ label: "Plan", image: c.planImage }] : [];
    },

    /** One picture for small thumbnails: the 3D outside view when there is one. */
    designCover: function (c) {
      var imgs = this.designImages(c);
      var ext = imgs.filter(function (m) { return /3D/i.test(m.label); })[0];
      return (ext || imgs[0] || {}).image || "";
    },

    /** Big picture + thumbnails (click a thumbnail to swap). */
    designGallery: function (c, extraStyle) {
      var imgs = this.designImages(c), self = this;
      if (!imgs.length) return '<div class="dash-plan-view"' + (extraStyle ? ' style="' + extraStyle + '"' : "") + '><div class="dash-empty"><i class="fas fa-vector-square"></i><p>No preview image for this plan.</p></div></div>';
      return '<div class="dash-gallery" data-gallery' + (extraStyle ? ' style="' + extraStyle + '"' : "") + '>' +
        '<div class="dash-plan-view"><img data-main src="' + esc(self.asset(imgs[0].image)) + '" alt="' + esc((c.designName || "Design") + " - " + imgs[0].label) + '"></div>' +
        (imgs.length > 1 ? '<div class="dash-gal-thumbs" role="list">' + imgs.map(function (m, i) {
          return '<button type="button" class="dash-gal-thumb' + (i === 0 ? " is-on" : "") + '" data-gimg="' + esc(self.asset(m.image)) + '" data-glabel="' + esc(m.label) + '" aria-label="Show ' + esc(m.label) + '"><img src="' + esc(self.asset(m.image)) + '" alt=""><span>' + esc(m.label) + "</span></button>";
        }).join("") + "</div>" : "") +
      "</div>";
    },

    /** Lot, levels and roof rows for a Floorly design (detail-grid rows). */
    designFacts: function (c) {
      if (!c || (!c.lot_label && !c.floor_count)) return "";
      var ROOF = { hip: "Hip roof", gable: "Gable roof", flat: "Flat roof", none: "No roof" };
      var fmt = function (n) { return Number(n || 0).toLocaleString("en-MY"); };
      var lvl = (c.floor_count || 1) + " floor" + (Number(c.floor_count) === 1 ? "" : "s");
      return "<div><small>Banglo lot</small><span>" + esc(c.lot_label ? c.lot_label + " · " + fmt(c.lot_width_ft) + "' × " + fmt(c.lot_length_ft) + "' (" + fmt(c.lot_sqft) + " sq ft)" : "Not chosen") + "</span></div>" +
        "<div><small>Levels</small><span>" + esc(lvl) + "</span></div>" +
        "<div><small>Roof</small><span>" + esc(ROOF[c.roof_style] || "-") + "</span></div>" +
        "<div><small>Design mode</small><span>" + (Number(c.is_free_design) ? "Free design, lot confirmed when sent" : "Designed inside the lot boundary") + "</span></div>" +
        this.timelineRows(c);
    },

    /** Buyer-facing status badge, e.g. "Pending Admin Verification". */
    buyerBadge: function (b) {
      var s = window.URH_DB.buyerStatus(b);
      return '<span class="urh-status urh-status--' + s.key + '">' + esc(s.label) + "</span>";
    },

    /** One plain sentence for what happens next. */
    nextStep: function (b) {
      var D = window.URH_DB, st = b.bookingStatus;
      if (st === "Confirmed") return { text: "Your booking is confirmed. Print your booking slip and bring it to the sales office.", tone: "ok" };
      if (st === "Rejected") return { text: "This booking was not approved. You can make a new booking at any time.", tone: "bad" };
      if (st === "Cancelled") return { text: "This booking was cancelled.", tone: "bad" };
      if (st === "Action Required") return { text: "Some of your documents need to be uploaded again. Read the admin's note and re-upload them in My Bookings.", tone: "act", href: "my-bookings.php?id=" + encodeURIComponent(b.bookingID) + "#docsHead" };
      if (b.uiSource === "customize") {
        var c = D.customizationForBooking(b.bookingID);
        if (!c || !c.designerID) return { text: "The admin team is assigning a designer to review your Floorly plan.", tone: "wait" };
        if (c.status === "Revision Needed") return { text: "Your designer asked for changes. Open Customization Status to read the feedback and upload a revision.", tone: "act", href: "customization-status.php?id=" + c.customizationID };
        if (c.status === "Approved") return { text: "Your design is approved. The admin team will confirm the booking next.", tone: "wait" };
        return { text: "Your designer is reviewing your plan. You will see feedback in Customization Status.", tone: "wait", href: "customization-status.php?id=" + c.customizationID };
      }
      if (st === "Approved") return { text: "Your booking is approved. The admin team will confirm it and release your booking slip.", tone: "wait" };
      return { text: "The admin team is checking your details and documents.", tone: "wait" };
    },

    /* ---------------------------------------------------------------- view as designer (admin) */
    openDesignerChooser: function (designerID, startKey) {
      var D = window.URH_DB, list = D.get().DESIGNER.filter(function (d) { return d.designerStatus === "Verified"; });
      if (!list.length) {
        this.toast("Verify a designer account first, then you can preview as that designer.", "error");
        return;
      }
      var sel = designerID && list.some(function (d) { return d.designerID === designerID; }) ? designerID : list[0].designerID;
      var selStart = startKey || "dashboard";
      var self = this;
      var body =
        '<div class="adm-field"><span class="adm-label">1. Choose a designer account</span>' +
          '<div class="adm-pick-list" role="radiogroup" aria-label="Designer">' +
            list.map(function (d) {
              var n = D.customizationsForDesigner(d.designerID).length;
              return '<label class="adm-pick"><input type="radio" name="pvDesigner" value="' + esc(d.designerID) + '"' + (d.designerID === sel ? " checked" : "") + ">" +
                self.avatar(d.designerName, d.uiPhoto) +
                "<span><strong>" + esc(d.designerName) + "</strong><small>" + esc(d.designerID) + " &middot; " + n + " request" + (n === 1 ? "" : "s") + "</small></span></label>";
            }).join("") +
          "</div></div>" +
        '<div class="adm-field" style="margin-top:18px"><span class="adm-label">2. Start the preview on</span>' +
          '<div class="adm-pick-list adm-pick-list--starts" role="radiogroup" aria-label="Start page">' +
            window.URH.DESIGNER_STARTS.map(function (s) {
              return '<label class="adm-pick"><input type="radio" name="pvDStart" value="' + s.key + '"' + (s.key === selStart ? " checked" : "") + ">" +
                '<span class="adm-pick-icon"><i class="' + s.icon + '"></i></span>' +
                "<span><strong>" + esc(s.label) + "</strong><small>" + esc(s.desc) + "</small></span></label>";
            }).join("") +
          "</div></div>";
      var m = this.openModal({
        title: "View as Designer",
        subtitle: "See the Designer Studio exactly as a designer does. Only verified designers are listed.",
        body: body,
        foot: '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-close>Cancel</button>' +
              '<button type="button" class="urh-btn urh-btn--sm" id="pvDStartBtn"><i class="fas fa-eye"></i> Start preview</button>'
      });
      m.el.querySelector("#pvDStartBtn").addEventListener("click", function () {
        var d = m.el.querySelector('input[name="pvDesigner"]:checked');
        var s = m.el.querySelector('input[name="pvDStart"]:checked');
        window.URH.startDesignerPreview(d ? d.value : sel, s ? s.value : selStart);
      });
    },

    /* ---------------------------------------------------------------- photo upload */
    /** bindPhotoDrop(dropEl, inputEl, onImage(dataUrl)): square-crops to 256px so it fits in browser storage. */
    bindPhotoDrop: function (drop, input, onImage) {
      var self = this;
      function handle(file) {
        if (!file) return;
        if (!(/^image\/(png|jpe?g|pjpeg|webp)$/.test(file.type) || (!file.type && /\.(jpe?g|jfif|pjpeg|pjp|png|webp)$/i.test(file.name)))) return self.toast("Please choose a JPG/JPEG, PNG or WEBP image.", "error");
        if (file.size > 10 * 1024 * 1024) return self.toast("That image is larger than 10 MB.", "error");
        var reader = new FileReader();
        reader.onload = function () {
          var img = new Image();
          img.onload = function () {
            var size = 256, side = Math.min(img.width, img.height);
            var canvas = document.createElement("canvas");
            canvas.width = canvas.height = size;
            canvas.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
            onImage(canvas.toDataURL("image/jpeg", 0.85));
          };
          img.onerror = function () { self.toast("That file could not be read as an image.", "error"); };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      }
      input.addEventListener("change", function () { handle(input.files[0]); input.value = ""; });
      ["dragenter", "dragover"].forEach(function (ev) {
        drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add("is-over"); });
      });
      ["dragleave", "drop"].forEach(function (ev) {
        drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove("is-over"); });
      });
      drop.addEventListener("drop", function (e) { handle(e.dataTransfer.files[0]); });
    },

    /** Password strength 0-4 (same rules as the admin profile). */
    strength: function (v) {
      var s = 0;
      if (v.length >= 8) s++;
      if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
      if (/\d/.test(v)) s++;
      if (/[^A-Za-z0-9]/.test(v) || v.length >= 12) s++;
      return v ? Math.max(1, s) : 0;
    },

    /** Is this email used by any account other than (table, id)? */
    emailTaken: function (email, selfTable, selfID) {
      var e = String(email || "").trim().toLowerCase(), db = window.URH_DB.get();
      function hit(rows, idKey, emKey, table) {
        return (rows || []).some(function (r) { return !(table === selfTable && r[idKey] === selfID) && String(r[emKey] || "").toLowerCase() === e; });
      }
      return hit(db.BUYER, "buyerID", "buyerEmail", "BUYER") ||
             hit(db.ADMIN, "adminID", "adminEmail", "ADMIN") ||
             hit(db.DESIGNER, "designerID", "designerEmail", "DESIGNER");
    },

    /* ---------------------------------------------------------------- toast */
    toast: function (message, type) {
      var wrap = document.querySelector(".adm-toasts");
      if (!wrap) {
        wrap = document.createElement("div");
        wrap.className = "adm-toasts";
        wrap.setAttribute("aria-live", "polite");
        document.body.appendChild(wrap);
      }
      var t = document.createElement("div");
      t.className = "adm-toast" + (type === "error" ? " is-error" : "");
      t.innerHTML = '<i class="fas ' + (type === "error" ? "fa-circle-exclamation" : "fa-circle-check") + '"></i><span>' + esc(message) + "</span>";
      wrap.appendChild(t);
      setTimeout(function () {
        t.classList.add("is-leaving");
        setTimeout(function () { t.remove(); }, 320);
      }, 3200);
    },

    /* ---------------------------------------------------------------- modal */
    /**
     * openModal({ title, subtitle, body, foot, size: "sm" }) -> { el, close }
     * body / foot are HTML strings you build with URH.escape() for any data.
     */
    openModal: function (opts) {
      var backdrop = document.createElement("div");
      backdrop.className = "adm-modal-backdrop";
      backdrop.innerHTML =
        '<div class="adm-modal' + (opts.size ? " adm-modal--" + opts.size : "") + '" role="dialog" aria-modal="true" aria-labelledby="admModalTitle">' +
          '<button type="button" class="adm-modal-close" aria-label="Close"><i class="fas fa-xmark"></i></button>' +
          '<div class="adm-modal-head">' + (opts.icon || "") +
            '<h3 id="admModalTitle">' + esc(opts.title || "") + "</h3>" +
            (opts.subtitle ? "<p>" + esc(opts.subtitle) + "</p>" : "") +
          "</div>" +
          '<div class="adm-modal-body">' + (opts.body || "") + "</div>" +
          (opts.foot ? '<div class="adm-modal-foot">' + opts.foot + "</div>" : "") +
        "</div>";
      document.body.appendChild(backdrop);
      document.body.style.overflow = "hidden";
      var lastFocus = document.activeElement;

      function close() {
        document.removeEventListener("keydown", onKey);
        backdrop.remove();
        if (!document.querySelector(".adm-modal-backdrop")) document.body.style.overflow = "";
        if (lastFocus && lastFocus.focus) lastFocus.focus();
        if (typeof opts.onClose === "function") opts.onClose();
      }
      function onKey(e) { if (e.key === "Escape") close(); }

      backdrop.addEventListener("mousedown", function (e) { if (e.target === backdrop) close(); });
      backdrop.querySelector(".adm-modal-close").addEventListener("click", close);
      backdrop.querySelectorAll("[data-adm-close]").forEach(function (b) { b.addEventListener("click", close); });
      document.addEventListener("keydown", onKey);

      var first = backdrop.querySelector(".adm-modal-body input:not([type=hidden]):not([readonly]), .adm-modal-body select, .adm-modal-body textarea");
      setTimeout(function () { (first || backdrop.querySelector(".adm-modal-close")).focus(); }, 40);

      return { el: backdrop, close: close };
    },

    /** confirm({ title, message, confirmText, tone: "danger"|"info" }) -> Promise<boolean> */
    confirm: function (opts) {
      var self = this;
      return new Promise(function (resolve) {
        var answered = false;
        var tone = opts.tone || "danger";
        var m = self.openModal({
          size: "sm",
          icon: '<div class="adm-confirm-icon' + (tone === "info" ? " is-info" : "") + '"><i class="fas ' + (tone === "info" ? "fa-circle-info" : "fa-triangle-exclamation") + '"></i></div>',
          title: opts.title,
          body: '<p style="color:var(--urh-muted);line-height:1.6">' + esc(opts.message) + "</p>",
          foot:
            (opts.hideCancel ? "" : '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-close>Cancel</button>') +
            '<button type="button" class="urh-btn urh-btn--sm' + (tone === "danger" ? " urh-btn--danger" : "") + '" data-adm-ok>' + esc(opts.confirmText || "Confirm") + "</button>",
          onClose: function () { if (!answered) resolve(false); }
        });
        m.el.querySelector("[data-adm-ok]").addEventListener("click", function () {
          answered = true;
          resolve(true);
          m.close();
        });
      });
    },

    /* ---------------------------------------------------------------- forms */
    /** Mark a field invalid with a message under it; returns false for chaining. */
    fieldError: function (input, message) {
      var field = input.closest(".adm-field");
      input.classList.add("is-invalid");
      if (field) {
        var err = field.querySelector(".adm-error");
        if (!err) {
          err = document.createElement("span");
          err.className = "adm-error";
          field.appendChild(err);
        }
        err.textContent = message;
      }
      return false;
    },

    clearErrors: function (root) {
      root.querySelectorAll(".is-invalid").forEach(function (el) { el.classList.remove("is-invalid"); });
      root.querySelectorAll(".adm-error").forEach(function (el) { el.remove(); });
    },

    /** Password show/hide buttons: <button class="adm-eye" data-adm-eye="inputId"> */
    bindEyes: function (root) {
      (root || document).querySelectorAll("[data-adm-eye]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var input = document.getElementById(btn.getAttribute("data-adm-eye"));
          if (!input) return;
          var show = input.type === "password";
          input.type = show ? "text" : "password";
          btn.innerHTML = '<i class="far ' + (show ? "fa-eye" : "fa-eye-slash") + '"></i>';
          btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
        });
      });
    },

    isEmail: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim()); },

    /** Whole-table text search helper. */
    matches: function (query, values) {
      query = String(query || "").trim().toLowerCase();
      if (!query) return true;
      return values.join(" ").toLowerCase().indexOf(query) !== -1;
    }

  };

  window.URHDash = URHDash;
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-gimg]");
    if (!b) return;
    var g = b.closest("[data-gallery]"), main = g && g.querySelector("img[data-main]");
    if (!main) return;
    main.src = b.getAttribute("data-gimg");
    g.querySelectorAll("[data-gimg]").forEach(function (x) { x.classList.toggle("is-on", x === b); });
  });
  if (!window.URHAdmin) window.URHAdmin = URHDash;

  /* Phones: every table row becomes a card, so each cell needs its column name (data-label) */
  function labelTables() {
    document.querySelectorAll("table.adm-table").forEach(function (t) {
      var heads = Array.prototype.map.call(t.querySelectorAll("thead th"), function (th) { return th.textContent.trim(); });
      if (!heads.length) return;
      t.querySelectorAll("tbody tr").forEach(function (tr) {
        Array.prototype.forEach.call(tr.children, function (td, i) {
          if (!td.hasAttribute("data-label")) td.setAttribute("data-label", heads[i] || "");
          if (td.childNodes.length > 1 && !(td.firstChild && td.firstChild.classList && td.firstChild.classList.contains("adm-cell-wrap"))) {
            var wrap = document.createElement("div");   // keeps a cell's parts together in the phone card (display: contents on wider screens)
            wrap.className = "adm-cell-wrap";
            while (td.firstChild) wrap.appendChild(td.firstChild);
            td.appendChild(wrap);
          }
        });
      });
    });
  }
  var labelQueued = false;
  new MutationObserver(function () {
    if (labelQueued) return;
    labelQueued = true;
    requestAnimationFrame(function () { labelQueued = false; labelTables(); });
  }).observe(document.documentElement, { childList: true, subtree: true });

  document.addEventListener("urh:ready", function () {
    URHDash.renderShell();
    if (URHDash.blocked) { URHDash.showBlocked(); return; }   // page not part of this admin's role
    document.dispatchEvent(new CustomEvent("dash:ready"));
    document.dispatchEvent(new CustomEvent("adm:ready"));
  });
})(window, document);

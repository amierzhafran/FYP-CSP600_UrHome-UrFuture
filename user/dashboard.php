<?php
require_once __DIR__ . '/../includes/session.php';
urh_require(['buyer'], '../');
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <?php urh_session_script(); ?>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dashboard | My Account | URHOME URFUTURE</title>
  <meta name="description" content="Your URHOME URFUTURE buyer dashboard: bookings, customizations and what happens next.">
  <link rel="icon" type="image/png" href="../assets/logo/LOGO LATEST.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,800;125,900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <link rel="stylesheet" href="../<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/urhome-ui.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/dashboard.css') ?>">
</head>
<body class="adm-page" data-role="buyer" data-urh-require="buyer" data-dash-page="dashboard" data-dash-title="Dashboard">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Account navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content bd-page">
        <div class="urh-toast" id="welcomeToast" hidden style="margin-bottom:18px">
          <i class="fas fa-circle-check"></i>
          <span>Your account is ready. Start by making your first booking.</span>
        </div>

        <!-- 1. Welcome + what to do next + Make a Booking -->
        <section class="dash-hero" aria-label="Welcome">
          <div class="adm-panel bd-welcome">
            <span class="urh-eyebrow">Buyer Account</span>
            <h2 class="urh-title" id="greeting">Welcome back</h2>
            <p class="urh-lead" id="greetingLead">Follow your bookings and home designs from one place.</p>
            <div class="bd-todo" aria-labelledby="todoHead">
              <h3 id="todoHead"><i class="fas fa-list-check"></i> What to do next</h3>
              <ul id="todoList"></ul>
            </div>
          </div>
          <aside class="dash-hero-cta">
            <div>
              <span class="urh-eyebrow">Your future home</span>
              <h2>Ready to book your home?</h2>
              <p>Choose a finished home from our developments, or design your own layout with Floorly.</p>
            </div>
            <button type="button" class="urh-btn urh-btn--light urh-btn--lg" data-dash-action="make-booking" id="makeBookingBtn">
              <i class="fas fa-calendar-check"></i> Make a Booking
            </button>
          </aside>
        </section>

        <!-- 2. Summary cards -->
        <section class="adm-stats adm-stats--3" aria-label="Summary">
          <a class="adm-stat adm-stat--accent" href="my-bookings.php">
            <i class="fas fa-arrow-right dash-stat-go" aria-hidden="true"></i>
            <div class="adm-stat-icon"><i class="fas fa-calendar-check"></i></div>
            <strong id="sActive">0</strong><span>Active Bookings</span>
            <small id="sActiveFoot"><i class="fas fa-hourglass-half"></i> 0 waiting for review</small>
          </a>
          <a class="adm-stat" href="customization-status.php">
            <i class="fas fa-arrow-right dash-stat-go" aria-hidden="true"></i>
            <div class="adm-stat-icon"><i class="fas fa-pen-ruler"></i></div>
            <strong id="sReview">0</strong><span>Customizations In Review</span>
            <small id="sReviewFoot"><i class="fas fa-rotate"></i> 0 need your revision</small>
          </a>
          <a class="adm-stat" href="customization-status.php?filter=Approved">
            <i class="fas fa-arrow-right dash-stat-go" aria-hidden="true"></i>
            <div class="adm-stat-icon"><i class="fas fa-circle-check"></i></div>
            <strong id="sApproved">0</strong><span>Approved Designs</span>
            <small id="sApprovedFoot"><i class="fas fa-tags"></i> RM 0 in approved changes</small>
          </a>
        </section>

        <!-- 3. Shortcuts -->
        <nav class="bd-shortcuts" aria-label="Shortcuts">
          <a href="my-bookings.php"><i class="fas fa-receipt"></i><span>My bookings<small>Slip &amp; documents</small></span></a>
          <a href="customization-status.php"><i class="fas fa-comments"></i><span>My designs<small>Designer feedback</small></span></a>
          <a href="../floorly/index.php?from=urhome" data-urh-link="floorly" data-urh-page="index.php"><i class="fas fa-pen-ruler"></i><span>Open Floorly<small>Design your banglo</small></span></a>
          <a href="../existing-homes.php"><i class="fas fa-house"></i><span>Existing homes<small>Browse &amp; book</small></span></a>
          <a href="profile.php"><i class="far fa-user"></i><span>My profile<small>Name, phone, photo</small></span></a>
          <a href="settings.php"><i class="fas fa-gear"></i><span>Settings<small>Password &amp; alerts</small></span></a>
        </nav>

        <!-- 4. My homes: every booking and design at a glance -->
        <section class="adm-panel" aria-labelledby="homesHead" style="margin-bottom:24px">
          <div class="adm-panel-head">
            <div><h2 id="homesHead">My Homes</h2><p id="homesSub">Your bookings and home designs.</p></div>
            <div class="adm-tabs" role="tablist" aria-label="Show" id="homesTabs">
              <button type="button" role="tab" class="adm-tab is-active" aria-selected="true" data-show="all">All</button>
              <button type="button" role="tab" class="adm-tab" aria-selected="false" data-show="booking">Bookings</button>
              <button type="button" role="tab" class="adm-tab" aria-selected="false" data-show="design">Designs</button>
              <button type="button" role="tab" class="adm-tab" aria-selected="false" data-show="owned">Owned</button>
            </div>
          </div>
          <div class="bd-homes" id="homesList"></div>
        </section>

        <!-- 5. Booking progress -->
        <section class="adm-panel" aria-labelledby="trackHead" style="margin-bottom:24px">
          <div class="adm-panel-head">
            <div><h2 id="trackHead">Booking Progress</h2><p id="trackSub">Where your booking is right now.</p></div>
            <div class="adm-tabs" role="tablist" aria-label="Choose a booking" id="trackPick"></div>
          </div>
          <div id="trackBody"></div>
        </section>

        <!-- 6. Notifications + recent activity -->
        <div class="adm-grid-2 bd-feeds">
          <section class="adm-panel" aria-labelledby="actHead">
            <div class="adm-panel-head">
              <div><h2 id="actHead">Recent Activity</h2><p>Updates on your bookings and designs.</p></div>
            </div>
            <div class="dash-list" id="activity"></div>
          </section>
          <section class="adm-panel" aria-labelledby="alertHead" id="alerts">
            <div class="adm-panel-head">
              <div><h2 id="alertHead"><i class="fas fa-bell" style="margin-right:8px"></i>Notifications</h2><p id="alertSub">Approvals and key collection updates.</p></div>
              <button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" id="alertRead"><i class="fas fa-check-double"></i> Mark all as read</button>
            </div>
            <div id="alertList"></div>
          </section>

        </div>
      </main>
    </div>
  </div>

  <script src="../<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="../<?= urh_v('assets/js/property-content.js') ?>"></script>
  <script src="../<?= urh_v('assets/js/urhome-session.js') ?>"></script>
  <script src="../<?= urh_v('assets/js/dashboard-ui.js') ?>"></script>
  <script>
    document.addEventListener("dash:ready", function () {
      "use strict";
      var buyer = URH.currentBuyer();
      if (!buyer) return;
      var esc = URH.escape;

      /* ---------- greeting ---------- */
      var welcome = new URLSearchParams(location.search).get("welcome") === "1";
      function drawAlerts() {
        var n = URH_DB.unreadCount(buyer.buyerID);
        document.getElementById("alertSub").textContent = n ? n + " unread · approvals and key collection updates." : "Approvals and key collection updates.";
        document.getElementById("alertRead").hidden = !n;
        document.getElementById("alertList").innerHTML = URHDash.notifListHtml(buyer.buyerID, 4);
      }
      drawAlerts();
      document.getElementById("alertRead").addEventListener("click", function () {
        URH_DB.markRead(buyer.buyerID); drawAlerts(); URHDash.refreshShell();
      });
      document.addEventListener("dash:notifs", drawAlerts);

      document.getElementById("greeting").textContent = (welcome ? "Welcome, " : "Welcome back, ") + buyer.buyerFName;
      document.getElementById("welcomeToast").hidden = !welcome;

      var bookings = URH_DB.bookingsForBuyer(buyer.buyerID).slice().sort(function (a, b) { return a.bookingDate < b.bookingDate ? 1 : -1; });
      var customs = URH_DB.customizationsForBuyer(buyer.buyerID);

      /* ---------- summary cards ---------- */
      var active = bookings.filter(function (b) { return URHDash.ACTIVE_BOOKING.indexOf(b.bookingStatus) !== -1; });
      var waiting = active.filter(function (b) { return b.bookingStatus === "Pending"; }).length;
      var reupload = active.filter(function (b) { return b.bookingStatus === "Action Required"; }).length;
      var inReview = customs.filter(function (c) { return c.status !== "Approved" && c.status !== "Rejected"; });
      var revision = customs.filter(function (c) { return c.status === "Revision Needed"; }).length;
      var approved = customs.filter(function (c) { return c.status === "Approved"; });
      var approvedRM = approved.reduce(function (s, c) { return s + Number(c.costEstimate || 0); }, 0);

      document.getElementById("sActive").textContent = active.length;
      document.getElementById("sActiveFoot").innerHTML = reupload
        ? '<i class="fas fa-circle-exclamation"></i> ' + reupload + " need" + (reupload === 1 ? "s" : "") + " a document re-upload"
        : '<i class="fas fa-hourglass-half"></i> ' + waiting + " waiting for admin verification";
      document.getElementById("sReview").textContent = inReview.length;
      document.getElementById("sReviewFoot").innerHTML = '<i class="fas fa-rotate"></i> ' + revision + " need" + (revision === 1 ? "s" : "") + " your revision";
      document.getElementById("sApproved").textContent = approved.length;
      document.getElementById("sApprovedFoot").innerHTML = '<i class="fas fa-tags"></i> ' + esc(URH.formatRM(approvedRM)) + " in approved changes";

      document.getElementById("greetingLead").textContent = bookings.length
        ? "You have " + active.length + " active booking" + (active.length === 1 ? "" : "s") + " and " + customs.length + " home design" + (customs.length === 1 ? "" : "s") + " with our designers."
        : "You have no bookings yet. Make your first booking to get started.";

      /* ---------- what to do next ---------- */
      function propOf(rec) { return URH_DB.getProperty(rec.propertyID) || {}; }
      function keyHref(rec, isDesign) { return isDesign ? "customization-status.php?id=" + encodeURIComponent(rec.customizationID) + "#keys" : "my-bookings.php?id=" + encodeURIComponent(rec.bookingID) + "#keys"; }
      var todos = [];
      bookings.forEach(function (b) {
        var nm = propOf(b).propertyName || b.propertyID;
        if (b.bookingStatus === "Action Required") todos.push({ tone: "act", icon: "fa-file-arrow-up", title: "Re-upload your documents", sub: nm + " · " + b.bookingID + ": read the admin's note and upload again.", href: "my-bookings.php?id=" + encodeURIComponent(b.bookingID) + "#docsHead", btn: "Re-upload" });
        if (b.bookingStatus === "Confirmed") todos.push({ tone: "ok", icon: "fa-print", title: "Print your booking slip", sub: nm + " · " + b.bookingID + " is confirmed.", href: "my-bookings.php?id=" + encodeURIComponent(b.bookingID), btn: "Open slip" });
      });
      customs.forEach(function (c) {
        if (c.status === "Revision Needed") todos.push({ tone: "act", icon: "fa-pen-to-square", title: "Revise your design", sub: "“" + c.designName + "”: your designer asked for changes.", href: "customization-status.php?id=" + encodeURIComponent(c.customizationID), btn: "See feedback" });
      });
      bookings.map(function (b) { return [b, false]; }).forEach(function (pair) {   // key collection: property bookings only
        var r = pair[0], isD = pair[1], nm = isD ? r.designName : (propOf(r).propertyName || r.propertyID);
        if (r.handover_status === "Ready for Key Collection" && !r.key_appointment_date) todos.push({ tone: "act", icon: "fa-key", title: "Choose a date to collect your keys", sub: nm + " is ready for handover.", href: keyHref(r, isD), btn: "Pick a date" });
        else if (r.handover_status === "Appointment Scheduled") todos.push({ tone: "ok", icon: "fa-calendar-day", title: "Key collection on " + URH.formatDate(r.key_appointment_date), sub: nm + (r.key_time_slot ? " · " + r.key_time_slot : "") + ": bring your IC and key pass.", href: keyHref(r, isD), btn: "Key pass" });
      });
      var unread = URH_DB.unreadCount(buyer.buyerID);
      if (unread) todos.push({ tone: "info", icon: "fa-bell", title: unread + " new notification" + (unread === 1 ? "" : "s"), sub: "Approvals and key collection updates.", href: "#alerts", btn: "Read" });
      todos.sort(function (a, b) { var o = { act: 0, ok: 1, info: 2 }; return o[a.tone] - o[b.tone]; });
      document.getElementById("todoList").innerHTML = todos.length ? todos.slice(0, 4).map(function (t) {
        return '<li class="bd-todo-item is-' + t.tone + '"><i class="fas ' + t.icon + '" aria-hidden="true"></i><span><strong>' + esc(t.title) + "</strong><small>" + esc(t.sub) + '</small></span><a class="urh-btn urh-btn--sm' + (t.tone === "act" ? "" : " urh-btn--ghost") + '" href="' + esc(t.href) + '">' + esc(t.btn) + "</a></li>";
      }).join("") : '<li class="bd-todo-item is-ok"><i class="fas fa-circle-check" aria-hidden="true"></i><span><strong>You\'re all set</strong><small>Nothing needs your attention right now. We will let you know when something changes.</small></span></li>';

      /* ---------- my homes (bookings + designs as cards) ---------- */
      function coverOf(b) {
        var c = window.URH_PROPERTY ? URH_PROPERTY.get(propOf(b)) : null;
        var u = c && c.fallback && c.fallback.cover;
        return u ? "../" + u : "";
      }
      function logoOf(b) { var l = propOf(b).uiLogo; return l ? "../" + encodeURI(l) : ""; }
      var homes = bookings.map(function (b) {
        var p = propOf(b), next = URHDash.nextStep(b);
        return { kind: "booking", date: b.bookingDate,
          img: coverOf(b), logo: logoOf(b),
          title: p.propertyName || b.propertyID,
          meta: b.bookingID + " · " + b.selectedLotSize + " · " + (b.uiSource === "customize" ? "Customized home" : "Existing home"),
          badge: URHDash.buyerBadge(b) + (b.handover_status && b.handover_status !== "Not Ready" ? " " + URHDash.keyBadge(b) : ""),
          text: next.text, tone: next.tone,
          href: "my-bookings.php?id=" + encodeURIComponent(b.bookingID), btn: "View booking" };
      }).concat(customs.map(function (c) {
        var tl = URH_DB.customTimeline(c), img = URHDash.designCover(c);
        var txt = { "Revision Needed": "Your designer asked for changes. Read the feedback and send a new version.",
          "Approved": "Approved. " + (tl.completion ? "Estimated completion: " + URH.formatDate(tl.completion) + "." : ""),
          "Rejected": "This design was not approved." }[c.status] || (c.designerID ? "Your designer is reviewing this design." : "Waiting for the admin team to assign a designer.");
        return { kind: "design", date: c.submittedDate || "",
          img: img ? URHDash.asset(img) : "", logo: "", icon: "fa-pen-ruler",
          title: c.designName,
          meta: c.customizationID + " · Floorly design" + (tl.sqft ? " · " + tl.sqft.toLocaleString("en-MY") + " sq ft" : ""),
          badge: '<span class="' + URH.statusClass(c.status) + '">' + esc(c.status) + "</span>",
          text: txt, tone: c.status === "Revision Needed" ? "act" : (c.status === "Approved" ? "ok" : "wait"),
          href: "customization-status.php?id=" + encodeURIComponent(c.customizationID), btn: "View design" };
      }));
      /* Homes the buyer already owns (sold in 2026, from the owner register) */
      var owned = URH_DB.ownedUnitsOf(buyer.buyerID);
      homes = homes.concat(owned.map(function (u) {
        var p = URH_DB.getProperty(u.propertyID) || {};
        return { kind: "owned", date: String(u.purchaseYear || ""),
          img: coverOf(u), logo: logoOf(u),
          title: p.propertyName || u.propertyID,
          meta: "Unit " + u.unitID + " · " + u.unitType + (u.purchaseYear ? " · Owned since " + u.purchaseYear : ""),
          badge: '<span class="urh-status urh-status--completed"><i class="fas fa-house-circle-check"></i> Owner</span>',
          text: "This home is yours" + (u.jointOwnerName ? ", jointly owned with " + u.jointOwnerName : "") + ". Bought in " + (u.purchaseYear || 2026) + ", so there is no booking to follow.",
          tone: "ok", href: "../" + (p.uiPage || "homes.php"), btn: "View property", docsUnit: u.unitID, docsCount: URH_DB.ownershipDocs(u.unitID).length };
      }));
      homes.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      var homesShow = "all";
      function drawHomes() {
        var list = homes.filter(function (h) { return homesShow === "all" || h.kind === homesShow; });
        document.getElementById("homesSub").textContent = (owned.length ? owned.length + " home" + (owned.length === 1 ? "" : "s") + " owned · " : "") + bookings.length + " booking" + (bookings.length === 1 ? "" : "s") + " · " + customs.length + " design" + (customs.length === 1 ? "" : "s");
        document.getElementById("homesList").innerHTML = list.length ? list.map(function (h) {
          var pic = h.img
            ? '<img src="' + esc(h.img) + '" alt="" loading="lazy" onerror="this.parentNode.classList.add(\'is-empty\');this.remove();">'
            : "";
          var fallback = h.logo ? '<img class="bd-home-logo" src="' + esc(h.logo) + '" alt="">' : '<i class="fas ' + (h.icon || "fa-house") + '"></i><em>Floorly plan</em>';
          return '<article class="bd-home is-' + h.tone + '">' +
            '<a class="bd-home-pic' + (h.img ? "" : " is-empty") + '" href="' + esc(h.href) + '" tabindex="-1" aria-hidden="true">' + pic + '<span class="bd-home-fallback">' + fallback + '</span><span class="bd-home-kind">' + (h.kind === "booking" ? "Booking" : h.kind === "owned" ? "My home" : "Design") + "</span></a>" +
            '<div class="bd-home-body"><div class="bd-home-badges">' + h.badge + "</div>" +
              "<h3>" + esc(h.title) + "</h3><small>" + esc(h.meta) + "</small>" +
              "<p>" + esc(h.text) + "</p>" +
              '<div class="bd-home-btns"><a class="urh-btn urh-btn--sm' + (h.tone === "act" ? "" : " urh-btn--ghost") + '" href="' + esc(h.href) + '">' + esc(h.btn) + ' <i class="fas fa-arrow-right"></i></a>' +
                (h.docsCount ? '<button type="button" class="urh-btn urh-btn--sm" data-own-docs="' + esc(h.docsUnit) + '"><i class="fas fa-file-contract"></i> Proof of ownership (' + h.docsCount + ")</button>" : "") + "</div></div>" +
          "</article>";
        }).join("") : '<div class="dash-empty"><i class="fas fa-house-circle-check"></i><h3>Nothing here yet</h3><p>Book an existing home or design your own banglo with Floorly.</p><button type="button" class="urh-btn" data-dash-action="make-booking"><i class="fas fa-calendar-check"></i> Make a Booking</button></div>';
      }
      /* Proof-of-ownership documents of an owned home */
      document.getElementById("homesList").addEventListener("click", function (e) {
        var bt = e.target.closest("[data-own-docs]");
        if (!bt) return;
        var uid = bt.getAttribute("data-own-docs"), u = (URH_DB.get().UNIT || []).find(function (x) { return x.unitID === uid; }) || {}, p = URH_DB.getProperty(u.propertyID) || {};
        URHDash.openModal({
          title: "Proof of ownership",
          subtitle: (p.propertyName || "") + " · Unit " + uid + " · " + (u.ownerName || "") + (u.jointOwnerName ? " & " + u.jointOwnerName : ""),
          body: '<ul class="bd-own-docs">' + URH_DB.ownershipDocs(uid).map(function (d) {
              return '<li><i class="fas fa-file-pdf" aria-hidden="true"></i><span><strong>' + esc(d.label) + "</strong><small>" + esc((d.ref ? "Ref " + d.ref + " · " : "") + (d.date ? URH.formatDate(d.date) : (d.year ? "Issued " + d.year : ""))) + "</small></span>" +
                '<a class="urh-btn urh-btn--ghost urh-btn--sm" href="../' + esc(d.file) + '" target="_blank" rel="noopener"><i class="fas fa-eye"></i> View</a>' +
                '<a class="urh-btn urh-btn--ghost urh-btn--sm" href="../' + esc(d.file) + '" download><i class="fas fa-download"></i> Download</a></li>';
            }).join("") + '</ul><p class="t-muted" style="margin:12px 0 0;font-size:.8rem">These are plain sample documents for the demo (marked "SAMPLE – for demonstration only"). Names are left out on purpose.</p>',
          foot: '<button type="button" class="urh-btn urh-btn--sm" data-adm-close>Close</button>'
        });
      });

      document.getElementById("homesTabs").addEventListener("click", function (e) {
        var t = e.target.closest("[data-show]"); if (!t) return;
        homesShow = t.getAttribute("data-show");
        [].forEach.call(this.querySelectorAll("[data-show]"), function (x) { var on = x === t; x.classList.toggle("is-active", on); x.setAttribute("aria-selected", String(on)); });
        drawHomes();
      });
      drawHomes();

      /* ---------- progress tracker ---------- */
      var pick = document.getElementById("trackPick");
      var trackBody = document.getElementById("trackBody");
      var tracked = active.length ? active : bookings;
      var selected = tracked[0] ? tracked[0].bookingID : "";

      function propName(b) { var p = URH_DB.getProperty(b.propertyID); return p ? p.propertyName : b.propertyID; }

      function drawTracker() {
        pick.hidden = tracked.length < 2;
        pick.innerHTML = tracked.map(function (b) {
          var on = b.bookingID === selected;
          return '<button type="button" role="tab" class="adm-tab' + (on ? " is-active" : "") + '" aria-selected="' + on + '" data-id="' + esc(b.bookingID) + '">' +
            esc(propName(b)) + " <b>" + esc(b.bookingID) + "</b></button>";
        }).join("");

        var b = tracked.find(function (x) { return x.bookingID === selected; });
        if (!b) {
          trackBody.innerHTML =
            '<div class="dash-empty"><i class="fas fa-house-circle-check"></i><h3>No bookings yet</h3>' +
            "<p>Pick an existing home or customize your own design to make your first booking.</p>" +
            '<button type="button" class="urh-btn" data-dash-action="make-booking"><i class="fas fa-calendar-check"></i> Make a Booking</button></div>';
          return;
        }
        var next = URHDash.nextStep(b);
        document.getElementById("trackSub").textContent = propName(b) + " · " + b.selectedLotSize + " · " + (b.uiSource === "customize" ? "Customized home" : "Existing home");
        trackBody.innerHTML = URHDash.trackerHtml(b) +
          '<div class="adm-note" style="margin-top:22px;display:flex;align-items:center;gap:12px;flex-wrap:wrap">' +
            '<i class="fas ' + (next.tone === "act" ? "fa-circle-exclamation" : (next.tone === "ok" ? "fa-circle-check" : "fa-circle-info")) + '"></i>' +
            '<span style="flex:1;min-width:220px">' + URHDash.buyerBadge(b) + "<br>" + esc(next.text) + "</span>" +
            (next.href ? '<a class="urh-btn urh-btn--sm" href="' + esc(next.href) + '">Open</a>' : "") +
            '<a class="urh-btn urh-btn--ghost urh-btn--sm" href="my-bookings.php?id=' + encodeURIComponent(b.bookingID) + '">View booking</a>' +
          "</div>";
      }
      pick.addEventListener("click", function (e) {
        var t = e.target.closest("[data-id]");
        if (!t) return;
        selected = t.getAttribute("data-id");
        drawTracker();
      });
      drawTracker();

      /* ---------- recent activity (from bookings, feedback, revisions) ---------- */
      var events = [];
      bookings.forEach(function (b) {
        events.push({ date: b.bookingDate, icon: "fa-file-signature", title: "Booking " + b.bookingID + " submitted", sub: propName(b) + " · " + b.selectedLotSize, badge: URHDash.buyerBadge(b), href: "my-bookings.php?id=" + b.bookingID });
      });
      customs.forEach(function (c) {
        var href = "customization-status.php?id=" + c.customizationID;
        (c.feedback || []).forEach(function (f) {
          if (f.author !== "designer") return;
          var d = c.designerID ? URH_DB.getDesigner(c.designerID) : null;
          events.push({ date: f.date, icon: "fa-comment-dots", title: "Feedback on " + c.designName, sub: (d ? d.designerName + ": " : "") + f.text, href: href });
        });
        (c.revisions || []).forEach(function (r) {
          events.push({ date: r.date, icon: "fa-upload", title: c.designName + " · version " + r.version + " sent", sub: r.note || r.fileName, href: href });
        });
      });
      events.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      var act = document.getElementById("activity");
      act.innerHTML = events.length ? events.slice(0, 6).map(function (ev) {
        return '<a class="dash-row" href="' + esc(ev.href) + '">' +
          '<span class="dash-row-icon"><i class="fas ' + ev.icon + '"></i></span>' +
          '<span class="dash-row-main"><strong>' + esc(ev.title) + "</strong><small>" + esc(ev.sub) + "</small></span>" +
          '<span class="dash-row-side">' + (ev.badge || "") +
            "<small>" + esc(URH.formatDate(ev.date)) + "</small></span></a>";
      }).join("") : '<div class="dash-empty"><i class="far fa-bell"></i><h3>Nothing yet</h3><p>Updates from the admin team and designers appear here.</p></div>';
    });
  </script>
</body>
</html>

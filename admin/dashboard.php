<?php
require_once __DIR__ . '/../includes/session.php';
urh_require(['admin'], '../');
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <?php urh_session_script(); ?>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dashboard | Admin | URHOME URFUTURE</title>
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
<body class="adm-page" data-role="admin" data-urh-require="admin" data-adm-page="dashboard" data-adm-title="Dashboard">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Admin navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content">
        <section class="adm-welcome">
          <div>
            <h2 id="greeting">Welcome back</h2>
            <p id="roleLead">Here is what is happening across URHOME URFUTURE today.</p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <a href="manage-bookings.php?view=customizations" class="urh-btn urh-btn--ghost" data-need="custom"><i class="fas fa-user-pen"></i> Assign designers</a>
            <a href="manage-bookings.php?status=Pending" class="urh-btn" data-need="bookings"><i class="fas fa-hourglass-half"></i> Review bookings</a>
          </div>
        </section>

        <!-- KPIs -->
        <section class="adm-stats" aria-label="Key figures">
          <a class="adm-stat" href="manage-properties.php" data-need="props">
            <i class="fas fa-arrow-right dash-stat-go" aria-hidden="true"></i>
            <div class="adm-stat-icon"><i class="fas fa-building"></i></div>
            <strong id="kProps">0</strong><span>Total Properties</span>
            <small id="kPropsFoot"><i class="fas fa-circle-check"></i> 0 open for booking</small>
          </a>
          <a class="adm-stat" href="manage-properties.php?sort=lots" data-need="props">
            <i class="fas fa-arrow-right dash-stat-go" aria-hidden="true"></i>
            <div class="adm-stat-icon"><i class="fas fa-border-all"></i></div>
            <strong id="kLots">0</strong><span>Available Units</span>
            <small id="kLotsFoot"><i class="fas fa-chart-pie"></i> of 0 lots</small>
          </a>
          <a class="adm-stat" href="manage-bookings.php?view=customizations" data-need="custom">
            <i class="fas fa-arrow-right dash-stat-go" aria-hidden="true"></i>
            <div class="adm-stat-icon"><i class="fas fa-user-pen"></i></div>
            <strong id="kAssign">0</strong><span>Pending Designer Assignments</span>
            <small id="kAssignFoot"><i class="fas fa-user-check"></i> 0 verified designers</small>
          </a>
          <a class="adm-stat adm-stat--accent" href="manage-bookings.php?status=Pending" data-need="bookings">
            <i class="fas fa-arrow-right dash-stat-go" aria-hidden="true"></i>
            <div class="adm-stat-icon"><i class="fas fa-hourglass-half"></i></div>
            <strong id="kApprove">0</strong><span>Pending Booking Approvals</span>
            <small id="kApproveFoot"><i class="fas fa-circle-check"></i> 0 ready to confirm</small>
          </a>
        </section>

        <div class="adm-grid-2" style="margin-bottom:22px">
          <!-- Recent activity -->
          <section class="adm-panel" aria-labelledby="actHead">
            <div class="adm-panel-head">
              <div><h2 id="actHead">Recent Activity</h2><p>Bookings, designs and designer reviews across the system.</p></div>
            </div>
            <div class="dash-list" id="activity"></div>
          </section>

          <div class="adm-stack">
            <!-- Needs attention -->
            <section class="adm-panel" aria-labelledby="todoHead">
              <div class="adm-panel-head">
                <div><h2 id="todoHead">Needs Your Attention</h2><p>Work waiting on the admin team.</p></div>
              </div>
              <div class="dash-list" id="todo"></div>
            </section>

            <section class="adm-panel" aria-labelledby="quickHead">
              <div class="adm-panel-head"><h2 id="quickHead">Quick Actions</h2></div>
              <div class="adm-quick">
                <a href="manage-properties.php?new=1" data-need="head"><i class="fas fa-plus"></i>Add a property</a>
                <a href="manage-bookings.php?view=customizations" data-need="custom"><i class="fas fa-user-pen"></i>Assign designers</a>
                <a href="manage-users.php?tab=designers" data-need="custom"><i class="fas fa-user-check"></i>Verify designers</a>
                <a href="manage-users.php?new=buyer" data-need="head"><i class="fas fa-user-plus"></i>Add a user</a>
                <a href="manage-bookings.php?status=Pending" data-need="bookings"><i class="fas fa-hourglass-half"></i>Review bookings</a>
                <a href="manage-properties.php" data-need="props"><i class="fas fa-building"></i>My properties</a>
              </div>
            </section>
          </div>
        </div>

        <div class="adm-grid-3">
          <section class="adm-panel" aria-labelledby="availHead" data-need="props">
            <div class="adm-panel-head">
              <div><h2 id="availHead">Unit Availability</h2><p>Units still open in each development.</p></div>
            </div>
            <div class="adm-bars" id="lotBars"></div>
          </section>

          <section class="adm-panel" aria-labelledby="statusHead" data-need="bookings">
            <div class="adm-panel-head">
              <div><h2 id="statusHead">Booking Status</h2><p>All bookings by current status.</p></div>
            </div>
            <div class="adm-bars" id="statusBars"></div>
          </section>

          <section class="adm-panel" aria-labelledby="designHead" data-need="custom">
            <div class="adm-panel-head">
              <div><h2 id="designHead">Design Reviews</h2><p>Customization requests by status.</p></div>
            </div>
            <div class="adm-bars" id="designBars"></div>
          </section>
        </div>
      </main>
    </div>
  </div>

  <script src="../<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="../<?= urh_v('assets/js/urhome-session.js') ?>"></script>
  <script src="../<?= urh_v('assets/js/dashboard-ui.js') ?>"></script>
  <script>
    document.addEventListener("dash:ready", function () {
      "use strict";
      var esc = URH.escape;
      var admin = URHDash.admin;
      /* Only what this admin's role covers (read-only view of the data) */
      var sc = URHDash.scope || URH_DB.adminScope(admin), full = URH_DB.get();
      var db = Object.assign({}, full, {
        PROPERTIES: sc.canProperties ? full.PROPERTIES.filter(function (p) { return sc.ownsProperty(p.propertyID); }) : [],
        BOOKINGS: sc.canBookings ? full.BOOKINGS.filter(function (b) { return sc.ownsProperty(b.propertyID); }) : [],
        CUSTOMIZATION: sc.canCustomizations ? full.CUSTOMIZATION : [],
        DESIGNER: sc.canUsers ? full.DESIGNER : []
      });
      var can = { props: sc.canProperties, bookings: sc.canBookings, custom: sc.canCustomizations, head: sc.head };
      document.querySelectorAll("[data-need]").forEach(function (el) { if (!can[el.getAttribute("data-need")]) { el.hidden = true; el.style.display = "none"; } });
      document.getElementById("roleLead").textContent = sc.head
        ? "Head Admin · here is what is happening across URHOME URFUTURE today."
        : sc.property
          ? "Property Admin · your properties: " + (db.PROPERTIES.map(function (p) { return p.propertyName; }).join(" and ") || "none assigned yet") + "."
          : "Customization Admin · Floorly banglo designs, designers and building estimates.";
      function buyerName(id) { var b = URH_DB.getBuyer(id); return b ? ((b.buyerFName || "") + " " + (b.buyerLName || "")).trim() : id; }
      function propName(id) { var p = URH_DB.getProperty(id); return p ? p.propertyName : id; }

      /* Greeting */
      var h = new Date().getHours();
      var part = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
      document.getElementById("greeting").textContent = part + ", " + (admin ? admin.adminName.split(" ")[0] : "Admin");

      /* KPIs */
      var totalLots = 0, openLots = 0;
      db.PROPERTIES.forEach(function (p) { totalLots += Number(p.propertyTotalLots || 0); openLots += Number(p.propertyAvailableLots || 0); });
      var unassigned = db.CUSTOMIZATION.filter(function (c) { return !c.designerID; });
      var verified = db.DESIGNER.filter(function (d) { return d.designerStatus === "Verified"; });
      var pending = db.BOOKINGS.filter(function (b) { return b.bookingStatus === "Pending"; });
      var readyToConfirm = db.BOOKINGS.filter(function (b) {
        if (b.bookingStatus === "Confirmed" || b.bookingStatus === "Rejected" || b.bookingStatus === "Cancelled") return false;
        if (!URH_DB.docsReady(b)) return false;
        if (b.uiSource === "customize") { var c = URH_DB.customizationForBooking(b.bookingID); return !!(c && c.status === "Approved") && (b.bookingStatus === "Approved" || b.bookingStatus === "Pending"); }
        return b.bookingStatus === "Approved";
      });

      document.getElementById("kProps").textContent = db.PROPERTIES.length;
      document.getElementById("kPropsFoot").innerHTML = '<i class="fas fa-circle-check"></i> ' + db.PROPERTIES.filter(function (p) { return p.propertyStatus !== "Sold Out"; }).length + " open for booking";
      document.getElementById("kLots").textContent = openLots.toLocaleString("en-MY");
      document.getElementById("kLotsFoot").innerHTML = '<i class="fas fa-chart-pie"></i> of ' + totalLots.toLocaleString("en-MY") + " units (" + (totalLots ? Math.round(openLots / totalLots * 100) : 0) + "%)";
      document.getElementById("kAssign").textContent = unassigned.length;
      document.getElementById("kAssignFoot").innerHTML = '<i class="fas fa-user-check"></i> ' + verified.length + " verified designer" + (verified.length === 1 ? "" : "s");
      document.getElementById("kApprove").textContent = pending.length;
      var reupload = db.BOOKINGS.filter(function (b) { return b.bookingStatus === "Action Required"; }).length;
      document.getElementById("kApproveFoot").innerHTML = '<i class="fas fa-circle-check"></i> ' + readyToConfirm.length + " ready to confirm" + (reupload ? " · " + reupload + " waiting for re-upload" : "");

      /* Recent activity */
      var ev = [];
      db.BOOKINGS.forEach(function (b) {
        ev.push({ date: b.bookingDate, icon: "fa-file-signature", title: buyerName(b.buyerID) + " booked " + propName(b.propertyID),
                  sub: b.bookingID + " · " + b.selectedLotSize + " · " + (b.uiSource === "customize" ? "Customized" : "Existing home"),
                  status: b.bookingStatus, href: "manage-bookings.php?review=" + b.bookingID });
      });
      db.CUSTOMIZATION.forEach(function (c) {
        ev.push({ date: c.submittedDate, icon: "fa-pen-ruler", title: buyerName(c.buyerID) + " submitted “" + c.designName + "”",
                  sub: URH_DB.designPlace(c) + " · " + c.customizationID, status: c.status, href: "manage-bookings.php?view=customizations&id=" + c.customizationID });
        var d = c.designerID ? URH_DB.getDesigner(c.designerID) : null;
        (c.feedback || []).forEach(function (f) {
          if (f.author !== "designer") return;
          ev.push({ date: f.date, icon: "fa-comment-dots", title: (d ? d.designerName : "Designer") + " reviewed “" + c.designName + "”", sub: f.text,
                    href: "manage-bookings.php?view=customizations&id=" + c.customizationID });
        });
      });
      ev.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      document.getElementById("activity").innerHTML = ev.slice(0, 8).map(function (x) {
        return '<a class="dash-row" href="' + esc(x.href) + '">' +
          '<span class="dash-row-icon"><i class="fas ' + x.icon + '"></i></span>' +
          '<span class="dash-row-main"><strong>' + esc(x.title) + "</strong><small>" + esc(x.sub) + "</small></span>" +
          '<span class="dash-row-side">' + (x.status ? '<span class="' + URH.statusClass(x.status) + '">' + esc(x.status) + "</span>" : "") +
            "<small>" + esc(URH.formatDate(x.date)) + "</small></span></a>";
      }).join("") || '<div class="dash-empty"><i class="far fa-bell"></i><h3>Nothing yet</h3></div>';

      /* Needs attention */
      var todo = [];
      unassigned.forEach(function (c) {
        todo.push({ icon: "fa-user-pen", title: "Assign a designer to “" + c.designName + "”", sub: buyerName(c.buyerID) + " · " + URH_DB.designPlace(c), href: "manage-bookings.php?view=customizations&id=" + c.customizationID, cta: "Assign" });
      });
      readyToConfirm.forEach(function (b) {
        todo.push({ icon: "fa-house-circle-check", title: "Confirm booking " + b.bookingID, sub: buyerName(b.buyerID) + " · " + (b.uiSource === "customize" ? "design approved" : "booking approved"), href: "manage-bookings.php?review=" + b.bookingID, cta: "Confirm" });
      });
      pending.filter(function (b) { return b.uiSource !== "customize"; }).forEach(function (b) {
        todo.push({ icon: "fa-hourglass-half", title: "Review booking " + b.bookingID, sub: buyerName(b.buyerID) + " · " + propName(b.propertyID), href: "manage-bookings.php?review=" + b.bookingID, cta: "Review" });
      });
      db.DESIGNER.filter(function (d) { return d.designerStatus !== "Verified"; }).forEach(function (d) {
        todo.push({ icon: "fa-user-check", title: "Verify designer " + d.designerName, sub: (d.designerSpecialty || []).join(", "), href: "manage-users.php?tab=designers&verify=" + d.designerID, cta: "Verify" });
      });
      document.getElementById("todo").innerHTML = todo.length ? todo.slice(0, 6).map(function (x) {
        return '<div class="dash-row"><span class="dash-row-icon"><i class="fas ' + x.icon + '"></i></span>' +
          '<span class="dash-row-main"><strong>' + esc(x.title) + "</strong><small>" + esc(x.sub) + "</small></span>" +
          '<a class="urh-btn urh-btn--ghost urh-btn--sm" href="' + esc(x.href) + '">' + esc(x.cta) + "</a></div>";
      }).join("") : '<div class="dash-empty"><i class="fas fa-mug-hot"></i><h3>All caught up</h3><p>Nothing is waiting on you right now.</p></div>';

      /* Bars */
      function bars(el, defs) {
        document.getElementById(el).innerHTML = defs.map(function (d) {
          return '<div class="adm-bar-row"><div class="adm-bar-label"><span>' + esc(d.label) + "</span><span>" + esc(d.text) + "</span></div>" +
            '<div class="adm-bar"><i class="' + d.cls + '" style="width:' + d.pct + '%"></i></div></div>';
        }).join("");
      }
      bars("lotBars", db.PROPERTIES.map(function (p) {
        var t = Number(p.propertyTotalLots || 0), a = Number(p.propertyAvailableLots || 0);
        var pct = t ? Math.round(a / t * 100) : 0;
        return { label: p.propertyName, text: a + " / " + t, pct: pct, cls: a === 0 ? "is-coral" : (pct < 15 ? "is-sand" : "is-green") };
      }));
      function byStatus(rows, key, defs) {
        var total = rows.length || 1;
        return defs.map(function (d) {
          var n = rows.filter(function (r) { return r[key] === d[0]; }).length;
          return { label: d[0], text: n + " of " + rows.length, pct: Math.round(n / total * 100), cls: d[1] };
        });
      }
      bars("statusBars", byStatus(db.BOOKINGS, "bookingStatus", [["Pending", "is-sand"], ["Action Required", "is-coral"], ["Approved", "is-green"], ["Confirmed", "is-green"], ["Rejected", "is-coral"], ["Cancelled", "is-grey"]]));
      bars("designBars", byStatus(db.CUSTOMIZATION, "status", [["Pending Assignment", "is-sand"], ["Assigned", "is-grey"], ["In Review", "is-sand"], ["Revision Needed", "is-coral"], ["Approved", "is-green"]]));
    });
  </script>
</body>
</html>

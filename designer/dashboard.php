<?php
require_once __DIR__ . '/../includes/session.php';
urh_require(['designer'], '../');
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <?php urh_session_script(); ?>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dashboard | Designer Studio | URHOME URFUTURE</title>
  <link rel="icon" type="image/png" href="../assets/logo/LOGO LATEST.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <link rel="stylesheet" href="../<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/urhome-ui.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/dashboard.css') ?>">
</head>
<body class="adm-page" data-role="designer" data-urh-require="designer" data-dash-page="dashboard" data-dash-title="Dashboard">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Designer navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content">
        <section class="adm-welcome">
          <div>
            <h2 id="greeting">Welcome back</h2>
            <p id="greetingSub">Here are the home designs waiting for your review.</p>
          </div>
          <a href="assigned-requests.php" class="urh-btn"><i class="fas fa-inbox"></i> Open Assigned Requests</a>
        </section>

        <!-- Summary cards -->
        <section class="adm-stats" aria-label="Summary">
          <a class="adm-stat" href="assigned-requests.php">
            <i class="fas fa-arrow-right dash-stat-go" aria-hidden="true"></i>
            <div class="adm-stat-icon"><i class="fas fa-inbox"></i></div>
            <strong id="sAssigned">0</strong><span>Assigned Requests</span>
            <small id="sAssignedFoot"><i class="fas fa-layer-group"></i> 0 in total</small>
          </a>
          <a class="adm-stat adm-stat--accent" href="assigned-requests.php?filter=review">
            <i class="fas fa-arrow-right dash-stat-go" aria-hidden="true"></i>
            <div class="adm-stat-icon"><i class="fas fa-magnifying-glass"></i></div>
            <strong id="sPending">0</strong><span>Pending Review</span>
            <small id="sPendingFoot"><i class="fas fa-bolt"></i> 0 new</small>
          </a>
          <a class="adm-stat" href="assigned-requests.php?filter=revision">
            <i class="fas fa-arrow-right dash-stat-go" aria-hidden="true"></i>
            <div class="adm-stat-icon"><i class="fas fa-rotate"></i></div>
            <strong id="sRevision">0</strong><span>Revisions Requested</span>
            <small><i class="fas fa-user-clock"></i> waiting for the buyer</small>
          </a>
          <a class="adm-stat" href="assigned-requests.php?filter=approved">
            <i class="fas fa-arrow-right dash-stat-go" aria-hidden="true"></i>
            <div class="adm-stat-icon"><i class="fas fa-circle-check"></i></div>
            <strong id="sApproved">0</strong><span>Approved Designs</span>
            <small id="sApprovedFoot"><i class="fas fa-tags"></i> RM 0 estimated</small>
          </a>
        </section>

        <div class="adm-grid-2">
          <!-- Priority queue -->
          <section class="adm-panel" aria-labelledby="queueHead">
            <div class="adm-panel-head">
              <div><h2 id="queueHead">Priority Task Queue</h2><p>What to review next. New revisions and the oldest requests come first.</p></div>
            </div>
            <div class="dash-list" id="queue"></div>
          </section>

          <div class="adm-stack">
            <section class="adm-panel" aria-labelledby="actHead">
              <div class="adm-panel-head">
                <div><h2 id="actHead">Recent Activity</h2><p>Latest messages and uploads on your requests.</p></div>
              </div>
              <div class="dash-list" id="activity"></div>
            </section>

            <section class="adm-panel" aria-labelledby="howHead">
              <div class="adm-panel-head"><div><h2 id="howHead">How reviews work</h2></div></div>
              <ol class="dash-revisions" style="list-style:none">
                <li><span class="dash-rev-no">1</span><div><strong>Open the buyer's finished design</strong><small>Designs are view only. You can't change the buyer's plan.</small></div></li>
                <li><span class="dash-rev-no">2</span><div><strong>Set a cost estimate</strong><small>The buyer sees it in their price breakdown.</small></div></li>
                <li><span class="dash-rev-no">3</span><div><strong>Approve or request a revision</strong><small>Explain what to change. Approved designs let the admin confirm the booking.</small></div></li>
              </ol>
            </section>
          </div>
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
      var me = URH.currentDesigner();
      if (!me) return;
      var esc = URH.escape;
      var list = URH_DB.customizationsForDesigner(me.designerID);
      function buyerName(id) { var b = URH_DB.getBuyer(id); return b ? ((b.buyerFName || "") + " " + (b.buyerLName || "")).trim() : id; }
      function propName(id) { var p = URH_DB.getProperty(id); return p ? p.propertyName : id; }
      function daysSince(d) { return Math.max(0, Math.floor((Date.now() - new Date(d + "T00:00:00").getTime()) / 86400000)); }

      var h = new Date().getHours();
      document.getElementById("greeting").textContent = (h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening") + ", " + me.designerName.split(" ")[0];

      var toReview = list.filter(function (c) { return c.status === "Assigned" || c.status === "In Review"; });
      var fresh = list.filter(function (c) { return c.status === "Assigned"; });
      var revision = list.filter(function (c) { return c.status === "Revision Needed"; });
      var approved = list.filter(function (c) { return c.status === "Approved"; });
      var active = list.filter(function (c) { return c.status !== "Approved"; });

      document.getElementById("sAssigned").textContent = active.length;
      document.getElementById("sAssignedFoot").innerHTML = '<i class="fas fa-layer-group"></i> ' + list.length + " in total";
      document.getElementById("sPending").textContent = toReview.length;
      document.getElementById("sPendingFoot").innerHTML = '<i class="fas fa-bolt"></i> ' + fresh.length + " new";
      document.getElementById("sRevision").textContent = revision.length;
      document.getElementById("sApproved").textContent = approved.length;
      document.getElementById("sApprovedFoot").innerHTML = '<i class="fas fa-tags"></i> ' + esc(URH.formatRM(approved.reduce(function (s, c) { return s + Number(c.costEstimate || 0); }, 0))) + " estimated";
      document.getElementById("greetingSub").textContent = toReview.length
        ? "You have " + toReview.length + " design" + (toReview.length === 1 ? "" : "s") + " waiting for your review."
        : "You're all caught up. New requests appear here when the admin team assigns them.";

      /* Priority queue */
      function newRevision(c) {
        var revs = c.revisions || [];
        if (revs.length < 2) return false;
        var lastRev = revs[revs.length - 1].date;
        var lastReview = (c.feedback || []).filter(function (f) { return f.author === "designer"; }).map(function (f) { return f.date; }).sort().pop() || "";
        return lastRev >= lastReview;
      }
      var queue = toReview.map(function (c) {
        var age = daysSince(c.submittedDate);
        var tag, rank;
        if (newRevision(c)) { tag = ["New revision", "urh-status--revision-needed"]; rank = 0; }
        else if (c.status === "Assigned") { tag = ["New request", "urh-status--pending"]; rank = 1; }
        else { tag = ["In review", "urh-status--in-review"]; rank = 2; }
        return { c: c, age: age, tag: tag, rank: age >= 5 ? Math.min(rank, 0.5) : rank };
      }).sort(function (a, b) { return a.rank - b.rank || b.age - a.age; });

      document.getElementById("queue").innerHTML = queue.length ? queue.map(function (q, i) {
        var c = q.c;
        return '<div class="dash-row">' +
          '<span class="dash-rev-no">' + (i + 1) + "</span>" +
          '<span class="dash-row-main"><strong>' + esc(c.designName) + "</strong>" +
            "<small>" + esc(buyerName(c.buyerID)) + " &middot; " + esc(URH_DB.designPlace(c)) + " &middot; waiting " + q.age + " day" + (q.age === 1 ? "" : "s") + "</small></span>" +
          '<span class="dash-row-side"><span class="urh-status ' + q.tag[1] + '">' + esc(q.tag[0]) + "</span>" +
            '<a class="urh-btn urh-btn--sm" href="assigned-requests.php?id=' + encodeURIComponent(c.customizationID) + '">Review</a></span>' +
        "</div>";
      }).join("") : '<div class="dash-empty"><i class="fas fa-mug-hot"></i><h3>Nothing to review</h3><p>New requests appear here when the admin team assigns them to you.</p></div>';

      /* Recent activity */
      var ev = [];
      list.forEach(function (c) {
        var href = "assigned-requests.php?id=" + c.customizationID;
        (c.feedback || []).forEach(function (f) {
          var who = f.author === "designer" ? "You" : (f.author === "buyer" ? buyerName(c.buyerID) : "Update");
          ev.push({ date: f.date, icon: f.author === "buyer" ? "fa-user" : (f.author === "system" ? "fa-circle-info" : "fa-comment-dots"), title: who + " · " + c.designName, sub: f.text, href: href });
        });
        (c.revisions || []).forEach(function (r) {
          ev.push({ date: r.date, icon: "fa-upload", title: buyerName(c.buyerID) + " sent version " + r.version, sub: c.designName + (r.note ? " · " + r.note : ""), href: href });
        });
      });
      ev.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      document.getElementById("activity").innerHTML = ev.slice(0, 5).map(function (x) {
        return '<a class="dash-row" href="' + esc(x.href) + '"><span class="dash-row-icon"><i class="fas ' + x.icon + '"></i></span>' +
          '<span class="dash-row-main"><strong>' + esc(x.title) + "</strong><small>" + esc(x.sub) + "</small></span>" +
          '<span class="dash-row-side"><small>' + esc(URH.formatDate(x.date)) + "</small></span></a>";
      }).join("") || '<div class="dash-empty"><i class="far fa-bell"></i><p>No activity yet.</p></div>';
    });
  </script>
</body>
</html>

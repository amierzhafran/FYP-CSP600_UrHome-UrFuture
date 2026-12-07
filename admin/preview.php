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
  <title>View as Buyer / Designer | Admin | URHOME URFUTURE</title>
  <link rel="icon" type="image/png" href="../assets/logo/LOGO LATEST.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <link rel="stylesheet" href="../<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/urhome-ui.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/dashboard.css') ?>">
</head>
<body class="adm-page" data-role="admin" data-urh-require="admin" data-adm-page="preview" data-adm-title="View as Buyer / Designer">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Admin navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content">
        <div class="adm-stack">

          <section class="adm-panel" aria-labelledby="pvHead">
            <div class="adm-panel-head">
              <div>
                <h2 id="pvHead">Preview the Buyer experience</h2>
                <p>Pick a buyer account, then open any step of their journey. Nothing is changed while you preview.</p>
              </div>
            </div>

            <div class="adm-grid-2" style="grid-template-columns:minmax(0,1fr) minmax(0,1.3fr)">
              <div class="adm-field">
                <label for="pvBuyerSelect">Preview as buyer</label>
                <select class="adm-select" id="pvBuyerSelect"></select>
                <span class="adm-hint">The preview shows this buyer's name, profile and bookings.</span>
              </div>

              <div class="adm-detail" id="pvBuyerCard" style="margin:0"></div>
            </div>
          </section>

          <section class="adm-panel" aria-labelledby="jrHead">
            <div class="adm-panel-head">
              <div>
                <h2 id="jrHead">Buyer journey</h2>
                <p>Each button opens that page in Buyer view with the preview banner at the top.</p>
              </div>
            </div>
            <div class="adm-journey" id="journey"></div>
          </section>

          <section class="adm-panel" aria-labelledby="dzHead">
            <div class="adm-panel-head">
              <div>
                <h2 id="dzHead">Preview the Designer Studio</h2>
                <p>Pick a verified designer, then open their dashboard or assigned requests. Nothing is saved while you preview.</p>
              </div>
            </div>
            <div class="adm-grid-2" style="grid-template-columns:minmax(0,1fr) minmax(0,1.3fr)">
              <div class="adm-field">
                <label for="pvDesignerSelect">Preview as designer</label>
                <select class="adm-select" id="pvDesignerSelect"></select>
                <span class="adm-hint">Only verified designers can be previewed.</span>
              </div>
              <div class="adm-detail" id="pvDesignerCard" style="margin:0"></div>
            </div>
            <div class="adm-journey" id="dJourney" style="margin-top:18px"></div>
          </section>

          <div class="adm-note">
            <i class="fas fa-circle-info"></i>
            <div>
              <strong>How preview mode works.</strong>
              A maroon banner stays at the top of every buyer or designer page with quick links and an <strong>Exit Preview</strong> button.
              Inside Floorly, the same controls appear as a pill at the bottom of the screen.
              Exit Preview brings you back to this page, and your admin session stays signed in the whole time.
            </div>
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
      var esc = URH.escape;
      var db = URH_DB.get();
      var select = document.getElementById("pvBuyerSelect");
      var params = new URLSearchParams(location.search);

      function name(b) { return ((b.buyerFName || "") + " " + (b.buyerLName || "")).trim() || b.buyerEmail; }

      if (!db.BUYER.length) {
        document.getElementById("journey").innerHTML =
          '<div class="urh-empty" style="grid-column:1/-1"><i class="fas fa-user-plus"></i><h3>No buyer accounts yet</h3>' +
          '<p>Add a buyer in Manage Users first, then preview the site as that buyer.</p>' +
          '<a class="urh-btn" href="manage-users.php?new=buyer"><i class="fas fa-user-plus"></i> Add a buyer</a></div>';
        select.disabled = true;
        return;
      }

      select.innerHTML = db.BUYER.map(function (b) {
        return '<option value="' + esc(b.buyerID) + '">' + esc(name(b) + " (" + b.buyerID + ")") + "</option>";
      }).join("");
      if (params.get("buyer") && URH_DB.getBuyer(params.get("buyer"))) select.value = params.get("buyer");

      function paintBuyer() {
        var b = URH_DB.getBuyer(select.value);
        var bookings = URH_DB.bookingsForBuyer(b.buyerID);
        var count = function (s) { return bookings.filter(function (x) { return x.bookingStatus === s; }).length; };
        document.getElementById("pvBuyerCard").innerHTML =
          "<h4>Selected buyer</h4>" +
          "<div><small>Name</small><span>" + esc(name(b)) + "</span></div>" +
          "<div><small>Email</small><span>" + esc(b.buyerEmail) + "</span></div>" +
          "<div><small>Bookings</small><span>" + bookings.length + " total &middot; " + count("Pending") + " pending &middot; " + count("Approved") + " approved</span></div>" +
          "<div><small>Phone</small><span>" + esc(b.buyerPhoneNumber || "-") + "</span></div>";
      }

      document.getElementById("journey").innerHTML = URH.PREVIEW_STARTS.map(function (s) {
        return '<article class="adm-step">' +
          '<span class="adm-pick-icon"><i class="' + s.icon + '"></i></span>' +
          "<strong>" + esc(s.label) + "</strong>" +
          "<p>" + esc(s.desc) + ".</p>" +
          '<button type="button" class="urh-btn urh-btn--sm" data-start-key="' + s.key + '"><i class="fas fa-eye"></i> Open</button>' +
        "</article>";
      }).join("");

      document.getElementById("journey").addEventListener("click", function (e) {
        var btn = e.target.closest("[data-start-key]");
        if (btn) URH.startPreview(select.value, btn.getAttribute("data-start-key"));
      });
      select.addEventListener("change", paintBuyer);
      paintBuyer();

      /* ---------------- Designer preview ---------------- */
      var dSel = document.getElementById("pvDesignerSelect");
      var designers = db.DESIGNER.filter(function (d) { return d.designerStatus === "Verified"; });
      if (!designers.length) {
        dSel.disabled = true;
        document.getElementById("dJourney").innerHTML = '<div class="urh-empty" style="grid-column:1/-1"><i class="fas fa-user-check"></i><h3>No verified designers yet</h3>' +
          '<p>Verify a designer in Manage Users first.</p><a class="urh-btn" href="manage-users.php?tab=designers"><i class="fas fa-user-check"></i> Go to designers</a></div>';
      } else {
        dSel.innerHTML = designers.map(function (d) {
          return '<option value="' + esc(d.designerID) + '">' + esc(d.designerName + " (" + d.designerID + ")") + "</option>";
        }).join("");
        if (params.get("designer") && designers.some(function (d) { return d.designerID === params.get("designer"); })) dSel.value = params.get("designer");
        var paintDesigner = function () {
          var d = URH_DB.getDesigner(dSel.value);
          var reqs = URH_DB.customizationsForDesigner(d.designerID);
          var n = function (s) { return reqs.filter(function (c) { return c.status === s; }).length; };
          document.getElementById("pvDesignerCard").innerHTML =
            "<h4>Selected designer</h4>" +
            "<div><small>Name</small><span>" + esc(d.designerName) + "</span></div>" +
            "<div><small>Email</small><span>" + esc(d.designerEmail) + "</span></div>" +
            "<div><small>Requests</small><span>" + reqs.length + " total &middot; " + (n("Assigned") + n("In Review")) + " to review &middot; " + n("Approved") + " approved</span></div>" +
            "<div><small>Specialty</small><span>" + esc((d.designerSpecialty || []).join(", ")) + "</span></div>";
        };
        document.getElementById("dJourney").innerHTML = URH.DESIGNER_STARTS.map(function (s) {
          return '<article class="adm-step">' +
            '<span class="adm-pick-icon"><i class="' + s.icon + '"></i></span>' +
            "<strong>" + esc(s.label) + "</strong>" +
            "<p>" + esc(s.desc) + ".</p>" +
            '<button type="button" class="urh-btn urh-btn--sm" data-dstart-key="' + s.key + '"><i class="fas fa-eye"></i> Open</button>' +
          "</article>";
        }).join("");
        document.getElementById("dJourney").addEventListener("click", function (e) {
          var btn = e.target.closest("[data-dstart-key]");
          if (btn) URH.startDesignerPreview(dSel.value, btn.getAttribute("data-dstart-key"));
        });
        dSel.addEventListener("change", paintDesigner);
        paintDesigner();
      }
    });
  </script>
</body>
</html>

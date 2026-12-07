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
  <title>Manage Bookings | Admin | URHOME URFUTURE</title>
  <link rel="icon" type="image/png" href="../assets/logo/LOGO LATEST.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <link rel="stylesheet" href="../<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/urhome-ui.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/dashboard.css') ?>">
</head>
<body class="adm-page" data-role="admin" data-urh-require="admin" data-adm-page="bookings" data-adm-title="Manage Bookings">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Admin navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content">
        <div style="margin-bottom:20px">
          <div class="adm-tabs" role="tablist" aria-label="What to manage" id="viewTabs"></div>
        </div>

        <!-- ================= Bookings ================= -->
        <section class="adm-panel" id="bookingsView">
          <div class="adm-panel-head">
            <div>
              <h2>Booking Requests</h2>
              <p>Approve existing-home bookings. Customized bookings can be confirmed once the designer approves the design.</p>
            </div>
            <div class="adm-tabs" role="tablist" aria-label="Filter by status" id="statusTabs"></div>
          </div>

          <div class="adm-toolbar">
            <div class="adm-search">
              <i class="fas fa-magnifying-glass"></i>
              <input type="search" class="adm-input" id="bkSearch" placeholder="Search booking ID, buyer or property" aria-label="Search bookings">
            </div>
            <select class="adm-select" id="bkProperty" aria-label="Filter by property"></select>
            <select class="adm-select" id="bkSource" aria-label="Filter by booking type">
              <option value="all">All booking types</option>
              <option value="existing">Existing Home</option>
              <option value="customize">Customized Home</option>
            </select>
          </div>

          <div class="adm-table-wrap">
            <table class="adm-table">
              <thead>
                <tr>
                  <th>Booking</th>
                  <th>Buyer</th>
                  <th>Property</th>
                  <th>Type &amp; design</th>
                  <th>Status</th>
                  <th class="t-right">Actions</th>
                </tr>
              </thead>
              <tbody id="bkBody"></tbody>
            </table>
          </div>
          <div class="adm-table-foot"><span id="bkCount"></span><span><i class="fas fa-circle-info"></i> Confirming a booking takes one unit from the property. All prices include SST.</span></div>
        </section>

        <!-- ================= Customization requests ================= -->
        <section class="adm-panel" id="customView" hidden>
          <div class="adm-panel-head">
            <div>
              <h2>Customization Requests</h2>
              <p>Floorly designs from buyers who chose Customize Home. Assign each one to a verified designer for review.</p>
            </div>
            <div class="adm-tabs" role="tablist" aria-label="Filter by status" id="cuTabs"></div>
          </div>

          <div class="adm-table-wrap">
            <table class="adm-table">
              <thead>
                <tr>
                  <th>Design</th>
                  <th>Buyer</th>
                  <th>Type</th>
                  <th>Designer</th>
                  <th>Status</th>
                  <th class="t-right">Actions</th>
                </tr>
              </thead>
              <tbody id="cuBody"></tbody>
            </table>
          </div>
          <div class="adm-table-foot"><span id="cuCount"></span><span><i class="fas fa-circle-info"></i> Only verified designers can be assigned.</span></div>
        </section>
      </main>
    </div>
  </div>

  <script src="../<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="../<?= urh_v('assets/js/urhome-session.js') ?>"></script>
  <script src="../<?= urh_v('assets/js/dashboard-ui.js') ?>"></script>
  <script src="../<?= urh_v('assets/js/booking-docs.js') ?>"></script>
  <script>
    document.addEventListener("dash:ready", function () {
      "use strict";
      var esc = URH.escape;
      var STATUSES = ["Pending", "Action Required", "Approved", "Confirmed", "Rejected", "Cancelled"];
      var CU_FILTERS = [["all", "All"], ["unassigned", "Pending Assignment"], ["active", "In Progress"], ["Approved", "Approved"]];
      var params = new URLSearchParams(location.search);
      /* Admin role: Property Admins see only their properties' bookings; Customization Admins only design requests */
      var sc = URHDash.scope || URH_DB.adminScope(URHDash.admin);
      function mine(b) { return sc.ownsProperty(b.propertyID); }
      var view = !sc.canBookings ? "customizations" : (!sc.canCustomizations ? "bookings" : (params.get("view") === "customizations" ? "customizations" : "bookings"));
      var activeStatus = STATUSES.indexOf(params.get("status")) !== -1 ? params.get("status") : "all";
      var cuFilter = "all";

      var search = document.getElementById("bkSearch");
      var propFilter = document.getElementById("bkProperty");
      var sourceFilter = document.getElementById("bkSource");

      function db() { return URH_DB.get(); }
      function buyerName(b) { return b ? ((b.buyerFName || "") + " " + (b.buyerLName || "")).trim() : "Unknown buyer"; }
      function today() { return new Date().toISOString().slice(0, 10); }
      function designOf(b) { return b.uiSource === "customize" ? URH_DB.customizationForBooking(b.bookingID) : null; }
      /** A booking may be approved/confirmed only when its design (if any) is Approved. */
      function designReady(b) { if (b.uiSource !== "customize") return true; var c = designOf(b); return !!(c && c.status === "Approved"); }

      propFilter.innerHTML = '<option value="all">' + (sc.property ? "My properties" : "All properties") + "</option>" + db().PROPERTIES.filter(function (p) { return sc.ownsProperty(p.propertyID); }).map(function (p) {
        return '<option value="' + esc(p.propertyID) + '">' + esc(p.propertyName) + "</option>";
      }).join("");

      /* ------------------------------------------------------------ view switch */
      function renderViews() {
        var all = db();
        var nCu = all.CUSTOMIZATION.filter(function (c) { return !c.designerID; }).length;
        var nBk = all.BOOKINGS.filter(function (b) { return b.bookingStatus === "Pending" && mine(b); }).length;
        document.getElementById("viewTabs").innerHTML =
          (sc.canBookings ? '<button type="button" role="tab" class="adm-tab' + (view === "bookings" ? " is-active" : "") + '" aria-selected="' + (view === "bookings") + '" data-view="bookings"><i class="fas fa-calendar-check"></i> Bookings <b title="Pending">' + nBk + "</b></button>" : "") +
          (sc.canCustomizations ? '<button type="button" role="tab" class="adm-tab' + (view === "customizations" ? " is-active" : "") + '" aria-selected="' + (view === "customizations") + '" data-view="customizations"><i class="fas fa-pen-ruler"></i> Customization Requests <b title="Waiting for a designer">' + nCu + "</b></button>" : "");
        document.getElementById("bookingsView").hidden = view !== "bookings";
        document.getElementById("customView").hidden = view !== "customizations";
        URHDash.refreshShell();
      }
      function renderAll() { renderViews(); renderBookings(); renderCustom(); }

      /* ============================================================ BOOKINGS */
      function renderTabs() {
        var all = db().BOOKINGS.filter(mine);
        var tabs = [["all", "All", all.length]].concat(STATUSES.map(function (s) {
          return [s, s, all.filter(function (b) { return b.bookingStatus === s; }).length];
        }));
        document.getElementById("statusTabs").innerHTML = tabs.map(function (t) {
          var on = t[0] === activeStatus;
          return '<button type="button" role="tab" class="adm-tab' + (on ? " is-active" : "") + '" aria-selected="' + on + '" data-status="' + t[0] + '">' + t[1] + " <b>" + t[2] + "</b></button>";
        }).join("");
      }

      function renderBookings() {
        renderTabs();
        var rows = db().BOOKINGS.slice()
          .sort(function (a, b) { return b.bookingDate.localeCompare(a.bookingDate); })
          .filter(function (b) {
            if (!mine(b)) return false;
            var buyer = URH_DB.getBuyer(b.buyerID);
            var p = URH_DB.getProperty(b.propertyID) || {};
            return (activeStatus === "all" || b.bookingStatus === activeStatus) &&
                   (propFilter.value === "all" || b.propertyID === propFilter.value) &&
                   (sourceFilter.value === "all" || (b.uiSource || "existing") === sourceFilter.value) &&
                   URHDash.matches(search.value, [b.bookingID, buyerName(buyer), buyer ? buyer.buyerEmail : "", p.propertyName || ""]);
          });

        document.getElementById("bkBody").innerHTML = rows.length ? rows.map(function (b) {
          var buyer = URH_DB.getBuyer(b.buyerID);
          var p = URH_DB.getProperty(b.propertyID) || {};
          var name = buyerName(buyer);
          var c = designOf(b);
          var st = b.bookingStatus;
          var open = st === "Pending" || st === "Approved";
          var ready = designReady(b);
          var source = b.uiSource === "customize"
            ? '<span class="urh-tag"><i class="fas fa-pen-ruler"></i> Customized</span>'
            : '<span class="urh-tag"><i class="fas fa-house"></i> Existing Home</span>';
          var design = c ? '<br><span class="t-muted t-nowrap" title="Design status"><i class="fas fa-pen-ruler"></i> Design: ' + esc(c.status) + "</span>" : "";
          var unitHeld = st === "Confirmed" ? URH_DB.unitForBooking(b.bookingID) : null;
          var unitLine = unitHeld ? '<br><span class="t-strong t-nowrap" title="Unit given to this booking"><i class="fas fa-door-closed"></i> Unit ' + esc(unitHeld.unitID) + "</span>" : "";
          var keyLine = st === "Confirmed" ? '<br><span class="t-muted t-nowrap" title="Key handover"><i class="fas fa-key"></i> Keys: ' +
            esc(b.handover_status === "Ready for Key Collection" && b.key_appointment_date ? "Appointment requested" : (b.handover_status || "Not Ready")) + "</span>" : "";

          var actions = "";
          var docsOK = URH_DB.docsReady(b);
          if (st === "Pending" || st === "Action Required") {
            actions += '<button type="button" class="adm-icon-btn is-ok" data-review="' + esc(b.bookingID) + '" title="Check documents and approve" aria-label="Check documents for ' + esc(b.bookingID) + '"><i class="fas fa-file-shield"></i></button>';
          }
          if (open && ready && docsOK && (b.uiSource === "customize" || st === "Approved")) {
            actions += '<button type="button" class="adm-icon-btn is-ok" data-confirm="' + esc(b.bookingID) + '" title="Confirm booking" aria-label="Confirm ' + esc(b.bookingID) + '"><i class="fas fa-house-circle-check"></i></button>';
          }
          if (open && ready && !docsOK && st === "Approved") {
            actions += '<span class="adm-icon-btn" title="Documents are not all valid yet" aria-label="Waiting for valid documents" style="opacity:.5;cursor:help"><i class="fas fa-lock"></i></span>';
          }
          if (open && !ready) {
            actions += '<span class="adm-icon-btn" title="Waiting for the designer to approve the design" aria-label="Waiting for design approval" style="opacity:.5;cursor:help"><i class="fas fa-lock"></i></span>';
          }
          if (st === "Pending" || st === "Action Required") {
            actions += '<button type="button" class="adm-icon-btn is-danger" data-reject="' + esc(b.bookingID) + '" title="Reject" aria-label="Reject ' + esc(b.bookingID) + '"><i class="fas fa-xmark"></i></button>';
          }
          if (st === "Confirmed") {
            var keyAsk = b.handover_status === "Ready for Key Collection" && b.key_appointment_date;
            actions += '<button type="button" class="adm-icon-btn' + (keyAsk ? " is-ok" : "") + '" data-keys="' + esc(b.bookingID) + '" title="Key handover' + (keyAsk ? " (appointment to confirm)" : "") + '" aria-label="Key handover for ' + esc(b.bookingID) + '"><i class="fas fa-key"></i></button>';
          }
          actions += '<button type="button" class="adm-icon-btn" data-review="' + esc(b.bookingID) + '" title="Review" aria-label="Review ' + esc(b.bookingID) + '"><i class="fas fa-pen"></i></button>';

          return "<tr>" +
            '<td><span class="t-strong">' + esc(b.bookingID) + '</span><br><span class="t-muted t-nowrap">' + esc(URH.formatDate(b.bookingDate)) + "</span></td>" +
            '<td><div class="adm-cell-user">' + URHDash.avatar(name, buyer && buyer.uiPhoto) + "<span><strong>" + esc(name) + "</strong><small>" + esc(buyer ? buyer.buyerEmail : b.buyerID) + "</small></span></div></td>" +
            "<td><strong>" + esc(p.propertyName || b.propertyID) + '</strong><br><span class="t-muted t-nowrap">' + esc(p.propertyID ? URH_DB.unitsLeft(p, b.selectedLotSize) + " units left" + (URH_DB.pricing(p).perTypeUnits ? " (" + b.selectedLotSize + ")" : "") : "") + "</span></td>" +
            '<td style="max-width:230px"><span class="t-nowrap t-strong">' + esc(b.selectedLotSize) + "</span><br>" + esc(b.selectedDesign) + "<br>" + source + "</td>" +
            '<td><span class="' + URH.statusClass(st) + '">' + esc(st) + "</span>" + unitLine + docsLine(b) + design + keyLine + "</td>" +
            '<td><div class="adm-row-actions">' + actions + "</div></td>" +
          "</tr>";
        }).join("") : '<tr class="adm-empty-row"><td colspan="6"><i class="fas fa-inbox"></i>No bookings match these filters.</td></tr>';

        document.getElementById("bkCount").textContent = "Showing " + rows.length + " of " + db().BOOKINGS.filter(mine).length + " bookings" + (sc.property ? " on your properties" : "");
      }

      /* ------------------------------------------------------------ save helpers */
      /** Change booking status and keep the property's lot count in step with Confirmed bookings. */
      function setBooking(id, changes) {
        var all = db();
        var b = all.BOOKINGS.find(function (x) { return x.bookingID === id; });
        if (!b) return null;
        var was = b.bookingStatus, wasLot = b.selectedLotSize;
        Object.assign(b, changes);
        if (b.bookingStatus === "Confirmed" && was !== "Confirmed") b.uiConfirmedDate = new Date().toISOString().slice(0, 10);
        // First approval: record the date and send the buyer a "Congrats" alert with the completion estimate
        if ((b.bookingStatus === "Approved" || b.bookingStatus === "Confirmed") && was !== "Approved" && was !== "Confirmed") URH_DB.approveIn(all, b, "booking");
        var p = all.PROPERTIES.find(function (x) { return x.propertyID === b.propertyID; });
        if (p) {
          // Give back the unit held under the old lot / unit type, then take one under the new one
          var keep = was === "Confirmed" && b.bookingStatus === "Confirmed" && wasLot === b.selectedLotSize;   // same unit stays
          if (was === "Confirmed" && !keep) p = URH_DB.takeUnit(all, b.propertyID, wasLot, -1, b.bookingID);
          if (b.bookingStatus === "Confirmed" && !keep) p = URH_DB.takeUnit(all, b.propertyID, b.selectedLotSize, 1, b.bookingID);
        }
        URH_DB.save(all);
        return { booking: b, property: p };
      }

      function confirmBooking(id) {
        var b = db().BOOKINGS.find(function (x) { return x.bookingID === id; });
        var p = URH_DB.getProperty(b.propertyID) || {};
        if (!designReady(b)) return URHDash.toast("The design for " + id + " is not approved yet.", "error");
        if (!URH_DB.docsReady(b)) return URHDash.toast("All documents for " + id + " must be marked Valid first.", "error");
        var left = URH_DB.unitsLeft(p, b.selectedLotSize);
        var pool = URH_DB.pricing(p).perTypeUnits ? p.propertyName + " " + b.selectedLotSize : p.propertyName;
        if (left < 1) return URHDash.toast(pool + " has no units left.", "error");
        URHDash.confirm({
          tone: "info",
          title: "Confirm booking " + id + "?",
          message: "This gives the buyer unit " + ((URH_DB.nextFreeUnit(b) || {}).unitID || "-") + " (the next free unit of " + pool + ", " + left + " left) at " + URH.formatRM(URH_DB.priceFor(p, b.selectedLotSize).price) + " (incl. SST) and releases the official booking slip to the buyer.",
          confirmText: "Confirm booking"
        }).then(function (yes) {
          if (!yes) return;
          var r = setBooking(id, { bookingStatus: "Confirmed" });
          renderAll();
          var un = URH_DB.unitForBooking(id);
          URHDash.toast(id + " confirmed" + (un ? " with unit " + un.unitID : "") + ". " + r.property.propertyName + " now has " + r.property.propertyAvailableLots + " units left.");
        });
      }

      function quickReject(id) {
        URHDash.confirm({
          title: "Reject " + id + "?",
          message: "The buyer will see this booking as Rejected in their account.",
          confirmText: "Reject booking"
        }).then(function (yes) {
          if (!yes) return;
          setBooking(id, { bookingStatus: "Rejected" });
          renderAll();
          URHDash.toast(id + " rejected.");
        });
      }

      /* ------------------------------------------------------------ review + document verification modal */
      var DOC_ADMIN = { Valid: ["valid", "Valid"], Invalid: ["invalid", "Invalid"], Pending: ["pending", "Not checked"] };

      function docsLine(b) {
        var docs = b.documents || [];
        if (!docs.length) return "";
        var ok = docs.filter(function (d) { return d.doc_status === "Valid"; }).length;
        var bad = docs.filter(function (d) { return d.doc_status === "Invalid"; }).length;
        return '<br><span class="t-muted t-nowrap" title="Documents"><i class="fas fa-file-shield"></i> Docs: ' + ok + "/" + docs.length + " valid" + (bad ? " · " + bad + " invalid" : "") + "</span>";
      }

      function row(label, value) { return "<div><small>" + esc(label) + "</small><span>" + value + "</span></div>"; }

      function review(id) {
        var b = db().BOOKINGS.find(function (x) { return x.bookingID === id; });
        if (!b) return URHDash.toast("Booking " + id + " was not found.", "error");
        var buyer = URH_DB.getBuyer(b.buyerID) || {};
        var p = URH_DB.getProperty(b.propertyID) || {};
        var c = designOf(b);
        var d = c && c.designerID ? URH_DB.getDesigner(c.designerID) : null;
        var ready = designReady(b);
        var docs = (b.documents || []).slice();
        var st = b.bookingStatus;
        var canVerify = st === "Pending" || st === "Action Required";
        var joint = Number(b.is_joint_spouse) === 1;
        var lots = (p.propertyLotSizeOption || []).slice();
        if (b.selectedLotSize && lots.indexOf(b.selectedLotSize) === -1) lots.unshift(b.selectedLotSize);
        var pf = URH_DB.priceFor(p, b.selectedLotSize);
        var nValid = docs.filter(function (x) { return x.doc_status === "Valid"; }).length;

        var applicant = b.marital_status ? '<div class="adm-detail">' +
            "<h4>Applicant &amp; payment</h4>" +
            row("Marital status", esc(b.marital_status)) +
            row("Joint applicant", b.marital_status === "Married" ? (joint ? "Yes, spouse is a co-owner" : "No") : "-") +
            (joint ? row("Spouse name", esc(b.spouse_name)) + row("Spouse MyKad No.", esc(b.spouse_ic)) +
              row("Spouse phone", esc(b.spouse_phone)) + row("Spouse monthly income", esc(URH.formatRM(b.spouse_income))) : "") +
            row("Ownership share", esc(b.ownership_split || "100% Primary Buyer")) +
            row("Payment method", esc(b.payment_method || "-")) +
            (b.payment_method === "Bank Loan" ? row("Preferred bank", esc(b.preferred_bank || "-")) + row("Loan tenure", esc(b.loan_tenure ? b.loan_tenure + " years" : "-")) : "") +
          "</div>" : "";

        var docsHtml = docs.length ? '<div class="vf-docs">' + docs.map(function (x, i) {
          var s = DOC_ADMIN[x.doc_status] || DOC_ADMIN.Pending;
          var dis = canVerify ? "" : " disabled";
          return '<div class="vf-doc is-' + s[0] + '" data-i="' + i + '">' +
            '<div class="vf-doc-head">' +
              '<span class="dash-doc-icon"><i class="fas ' + URH_DOCS.iconFor(x.file_type || x.file_name) + '" aria-hidden="true"></i></span>' +
              '<span class="dash-doc-main"><strong>' + esc(x.doc_label || URH_DB.docType(x.doc_type).label) + "</strong>" +
                "<small>" + esc(x.file_name) + " &middot; " + esc(URH_DOCS.fmtSize(x.file_size)) + " &middot; " + esc(URH.formatDate(x.uploaded_at)) + (x.version > 1 ? " &middot; re-upload v" + x.version : "") + "</small></span>" +
              '<span class="vf-doc-tools">' +
                '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-preview="' + i + '" aria-expanded="false"><i class="fas fa-eye"></i> Preview</button>' +
                '<span class="vf-toggle" role="radiogroup" aria-label="Status of ' + esc(x.doc_label) + '">' +
                  '<label><input type="radio" name="vf' + i + '" value="Valid"' + (x.doc_status === "Valid" ? " checked" : "") + dis + '><span class="is-valid"><i class="fas fa-check"></i> Valid</span></label>' +
                  '<label><input type="radio" name="vf' + i + '" value="Invalid"' + (x.doc_status === "Invalid" ? " checked" : "") + dis + '><span class="is-invalid"><i class="fas fa-xmark"></i> Invalid</span></label>' +
                "</span>" +
              "</span>" +
            "</div>" +
            '<div class="vf-doc-remark"' + (x.doc_status === "Invalid" ? "" : " hidden") + '>' +
              '<input class="adm-input" id="vfr' + i + '" value="' + esc(x.doc_remark || "") + '" placeholder="What is wrong? e.g. The photo is blurry, please upload a clearer copy."' + dis + ' aria-label="Reason this document is invalid">' +
            "</div>" +
            '<div class="vf-preview" hidden></div>' +
          "</div>";
        }).join("") + "</div>"
          : '<div class="vf-legacy"><i class="fas fa-circle-info"></i> No documents were uploaded with this booking. It was made before document uploads were added.</div>';

        var body =
          URHDash.trackerHtml(b) +
          '<div class="vf-summary" style="margin-top:18px">' +
            '<span class="vf-chip"><span class="' + URH.statusClass(st) + '">' + esc(st) + "</span></span>" +
            '<span class="vf-chip"><i class="fas fa-wallet"></i> ' + esc(b.payment_method || "Payment not given") + (b.preferred_bank ? " · " + esc(b.preferred_bank) : "") + "</span>" +
            (docs.length ? '<span class="vf-chip ' + (nValid === docs.length ? "is-ok" : "") + '"><i class="fas fa-file-shield"></i> ' + nValid + " of " + docs.length + " documents valid</span>" : "") +
            (b.uiSource === "customize" ? '<span class="vf-chip ' + (ready ? "is-ok" : "is-bad") + '"><i class="fas fa-pen-ruler"></i> Design ' + esc(c ? c.status : "not linked") + "</span>" : "") +
          "</div>" +
          '<div class="adm-detail">' +
            "<h4>Buyer</h4>" +
            row("Name", esc(buyerName(buyer))) + row("Email", esc(buyer.buyerEmail || "-")) +
            row("MyKad No.", esc(buyer.buyerICNumber || "-")) + row("Phone", esc(buyer.buyerPhoneNumber || "-")) +
            row("Monthly salary", esc(buyer.buyerSalary ? URH.formatRM(buyer.buyerSalary) : "-")) + row("Booked on", esc(URH.formatDate(b.bookingDate))) +
          "</div>" +
          applicant +
          '<div class="adm-detail">' +
            "<h4>Property</h4>" +
            row("Name", esc(p.propertyName || b.propertyID)) + row("Location", esc(p.propertyLocation || "-")) +
            row("Type", esc(b.selectedLotSize)) + row("Price (incl. SST)", esc(URH.formatRM(pf.price)) + (pf.label ? " · " + esc(pf.label) : "")) +
            row("Units available", esc(URH_DB.pricing(p).available) + " of " + esc(URH_DB.pricing(p).total)) + row("Design", esc(b.selectedDesign)) +
            (b.approved_at ? row("Approved on", esc(URH.formatDate(b.approved_at))) : "") +
            URHDash.bookingEtaRow(b) +
            row("Site office", esc((p.site_office_name || "-") + (p.officer_in_charge ? " · " + p.officer_in_charge : ""))) +
            (st === "Confirmed" ? row("Key status", URHDash.keyBadge(b)) : "") +
          "</div>" +
          (b.uiSource === "customize" ? '<div class="adm-detail">' +
            "<h4>Customization</h4>" +
            row("Design", esc(c ? c.designName : "No design linked")) +
            row("Design status", '<span class="' + URH.statusClass(c ? c.status : "Pending Assignment") + '">' + esc(c ? c.status : "Pending Assignment") + "</span>") +
            row("Designer", esc(d ? d.designerName : "Not assigned")) +
            row("Cost estimate", esc(c && c.costEstimate ? URH.formatRM(c.costEstimate) : "-")) +
          "</div>" : "") +
          '<h4 class="vf-h">Documents</h4>' +
          (canVerify && docs.length ? '<p class="adm-hint" style="margin:-4px 0 12px">Open each document with Preview, then mark it Valid or Invalid. Add a short reason for anything Invalid.</p>' : "") +
          docsHtml +
          '<div class="adm-field is-full" style="margin-bottom:16px"><label for="vfRemark">Admin remark <span class="t-muted" style="font-weight:500">(the buyer sees this)</span></label>' +
            '<textarea class="adm-textarea" id="vfRemark" rows="3" placeholder="e.g. Thank you. Please upload your payslips again, all 3 months are needed."' + (canVerify ? "" : " disabled") + ">" + esc(b.admin_remarks || "") + "</textarea></div>" +
          (!canVerify ? '<div class="adm-note" style="margin-bottom:16px"><i class="fas fa-circle-info"></i><div>' +
            (st === "Approved" ? "This booking is approved. Confirm it from the bookings table when the buyer is ready." : "This booking is " + esc(st) + ", so its documents can no longer be changed.") + "</div></div>" : "") +
          (!ready && canVerify ? '<div class="adm-note" style="margin-bottom:16px"><i class="fas fa-lock"></i><div>You can check the documents now. Booking approval unlocks after the designer approves this design.' +
            (c && !c.designerID ? ' <a class="urh-link" href="?view=customizations&id=' + encodeURIComponent(c.customizationID) + '">Assign a designer</a>' : "") + "</div></div>" : "") +
          '<details class="vf-edit"><summary><i class="fas fa-pen"></i> Edit booking details (status, type, design)</summary>' +
          '<form id="reviewForm" novalidate><div class="adm-form-grid" style="margin-top:14px">' +
            '<div class="adm-field"><label for="rStatus">Booking status</label><select class="adm-select" id="rStatus">' +
              STATUSES.map(function (s) {
                var locked = (!ready || !URH_DB.docsReady(b)) && (s === "Approved" || s === "Confirmed") && s !== st;
                return "<option" + (s === st ? " selected" : "") + (locked ? " disabled" : "") + ">" + s + (locked ? " (documents or design not ready)" : "") + "</option>";
              }).join("") +
            "</select></div>" +
            '<div class="adm-field"><label for="rLot">Type</label><select class="adm-select" id="rLot">' +
              lots.map(function (s) { return "<option" + (s === b.selectedLotSize ? " selected" : "") + ">" + esc(s) + "</option>"; }).join("") +
            "</select></div>" +
            '<div class="adm-field is-full"><label for="rDesign">Design choice</label>' +
              '<input class="adm-input" id="rDesign" value="' + esc(b.selectedDesign) + '">' +
              '<span class="adm-hint">' + (b.uiSource === "customize" ? "Customized with Floorly by the buyer." : "Standard layout from the developer.") + "</span></div>" +
          '</div><div style="display:flex;justify-content:flex-end;margin-top:12px"><button type="submit" class="urh-btn urh-btn--ghost urh-btn--sm"><i class="fas fa-floppy-disk"></i> Save details</button></div></form></details>';

        var m = URHDash.openModal({
          size: "lg",
          title: "Review booking " + b.bookingID,
          subtitle: buyerName(buyer) + " · " + (p.propertyName || b.propertyID) + " · " + b.selectedLotSize,
          body: body,
          foot: (canVerify && docs.length
            ? '<span class="vf-actions-note" id="vfNote"></span>' +
              '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-close>Cancel</button>' +
              '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" id="vfReupload" style="color:#8a1f2a;border-color:rgba(179,38,47,.45)"><i class="fas fa-rotate-left"></i> Request Re-upload</button>' +
              '<button type="button" class="urh-btn urh-btn--sm" id="vfApprove"><i class="fas fa-circle-check"></i> Approve Booking</button>'
            : '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-close>Close</button>')
        });
        var el = m.el;
        var urls = [];
        var prevClose = m.close;

        /* previews */
        el.querySelectorAll("[data-preview]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var i = Number(btn.getAttribute("data-preview"));
            var box = el.querySelector('.vf-doc[data-i="' + i + '"] .vf-preview');
            var open = box.hidden;
            box.hidden = !open;
            btn.setAttribute("aria-expanded", String(open));
            btn.innerHTML = open ? '<i class="fas fa-eye-slash"></i> Hide' : '<i class="fas fa-eye"></i> Preview';
            if (!open || box.getAttribute("data-loaded")) return;
            box.setAttribute("data-loaded", "1");
            box.innerHTML = '<div class="dash-doc-view"><i class="fas fa-spinner fa-spin"></i></div>';
            URH_DOCS.fileUrl(b.bookingID, docs[i], "../").then(function (res) {
              if (res) urls.push(res);
              box.innerHTML = '<div class="dash-doc-view">' + URH_DOCS.previewHtml(res, docs[i]) + "</div>" +
                (res ? '<div style="padding:8px 14px;text-align:right"><a class="urh-link" href="' + esc(res.url) + '" target="_blank" rel="noopener">Open in a new tab <i class="fas fa-arrow-up-right-from-square"></i></a></div>' : "");
            });
          });
        });
        // free preview URLs when the modal closes
        var observer = new MutationObserver(function () {
          if (!document.body.contains(el)) { urls.forEach(function (r) { r.revoke(); }); observer.disconnect(); }
        });
        observer.observe(document.body, { childList: true });

        /* valid / invalid toggles */
        function marks() {
          return docs.map(function (x, i) {
            var r = el.querySelector('input[name="vf' + i + '"]:checked');
            return { status: r ? r.value : "Pending", remark: (el.querySelector("#vfr" + i) || {}).value || "" };
          });
        }
        function paintMarks() {
          var ms = marks();
          ms.forEach(function (mk, i) {
            var card = el.querySelector('.vf-doc[data-i="' + i + '"]');
            card.className = "vf-doc is-" + (mk.status === "Valid" ? "valid" : (mk.status === "Invalid" ? "invalid" : "pending"));
            card.querySelector(".vf-doc-remark").hidden = mk.status !== "Invalid";
          });
          var note = el.querySelector("#vfNote");
          if (note) {
            var v = ms.filter(function (x) { return x.status === "Valid"; }).length;
            var bad = ms.filter(function (x) { return x.status === "Invalid"; }).length;
            note.textContent = v + " valid · " + bad + " invalid · " + (ms.length - v - bad) + " not checked";
          }
        }
        el.addEventListener("change", function (e) { if (/^vf\d+$/.test(e.target.name || "")) paintMarks(); });
        paintMarks();

        function saveVerification(status, toast) {
          var ms = marks();
          var all = db();
          var row2 = all.BOOKINGS.find(function (x) { return x.bookingID === b.bookingID; });
          row2.documents = row2.documents.map(function (x, i) {
            return Object.assign({}, x, { doc_status: ms[i].status, doc_remark: ms[i].status === "Invalid" ? ms[i].remark.trim() : "" });
          });
          row2.admin_remarks = el.querySelector("#vfRemark").value.trim();
          URH_DB.save(all);
          setBooking(b.bookingID, { bookingStatus: status });
          prevClose();
          renderAll();
          URHDash.toast(toast);
        }

        var reBtn = el.querySelector("#vfReupload");
        if (reBtn) reBtn.addEventListener("click", function () {
          URHDash.clearErrors(el);
          var ms = marks();
          var bad = ms.filter(function (x) { return x.status === "Invalid"; });
          var remark = el.querySelector("#vfRemark");
          if (!bad.length) return URHDash.toast("Mark at least one document as Invalid before asking for a re-upload.", "error");
          if (!remark.value.trim() && bad.some(function (x) { return !x.remark.trim(); })) {
            return URHDash.fieldError(remark, "Tell the buyer what to fix: add a remark here or a reason on each Invalid document.");
          }
          saveVerification("Action Required", b.bookingID + ": re-upload requested for " + bad.length + " document" + (bad.length === 1 ? "" : "s") + ". The buyer sees Action Required.");
        });

        var okBtn = el.querySelector("#vfApprove");
        if (okBtn) okBtn.addEventListener("click", function () {
          var ms = marks();
          if (ms.some(function (x) { return x.status !== "Valid"; })) {
            return URHDash.toast("Mark every document as Valid before approving. Use Request Re-upload for anything wrong.", "error");
          }
          if (!ready) return saveVerification("Pending", b.bookingID + ": all documents marked Valid. Approval unlocks after the designer approves the design.");
          saveVerification("Approved", b.bookingID + " approved. Confirm it from the table to release the booking slip.");
        });

        /* advanced: edit status / type / design */
        var form = el.querySelector("#reviewForm");
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          URHDash.clearErrors(form);
          var design = form.querySelector("#rDesign");
          var status = form.querySelector("#rStatus").value;
          if (!design.value.trim()) return URHDash.fieldError(design, "Enter the design choice.");
          var newLot = form.querySelector("#rLot").value;
          if (status === "Confirmed" && (st !== "Confirmed" || newLot !== b.selectedLotSize) && URH_DB.unitsLeft(p, newLot) < 1) {
            return URHDash.fieldError(form.querySelector("#rStatus"), "No units left for " + p.propertyName + (URH_DB.pricing(p).perTypeUnits ? " " + newLot : "") + ".");
          }
          setBooking(b.bookingID, { bookingStatus: status, selectedLotSize: newLot, selectedDesign: design.value.trim() });
          prevClose();
          renderAll();
          URHDash.toast(b.bookingID + " saved as " + status + ".");
        });
      }

      /* ============================================================ CUSTOMIZATIONS */
      function cuIn(c, f) {
        if (f === "all") return true;
        if (f === "unassigned") return !c.designerID;
        if (f === "active") return !!c.designerID && c.status !== "Approved";
        return c.status === f;
      }

      function renderCustom() {
        var all = db().CUSTOMIZATION.slice().sort(function (a, b) { return b.submittedDate.localeCompare(a.submittedDate); });
        document.getElementById("cuTabs").innerHTML = CU_FILTERS.map(function (t) {
          var on = t[0] === cuFilter;
          var n = all.filter(function (c) { return cuIn(c, t[0]); }).length;
          return '<button type="button" role="tab" class="adm-tab' + (on ? " is-active" : "") + '" aria-selected="' + on + '" data-cu="' + t[0] + '">' + t[1] + " <b>" + n + "</b></button>";
        }).join("");

        var rows = all.filter(function (c) { return cuIn(c, cuFilter); });
        document.getElementById("cuBody").innerHTML = rows.length ? rows.map(function (c) {
          var buyer = URH_DB.getBuyer(c.buyerID);
          var p = URH_DB.getProperty(c.propertyID) || {};
          var d = c.designerID ? URH_DB.getDesigner(c.designerID) : null;
          return "<tr>" +
            '<td><div class="adm-cell-prop"><span class="adm-thumb">' + (URHDash.designCover(c) ? '<img src="' + esc(URHDash.asset(URHDash.designCover(c))) + '" alt="" style="object-fit:cover">' : '<i class="fas fa-vector-square"></i>') + "</span>" +
              "<span><strong>" + esc(c.designName) + "</strong><small>" + esc(c.customizationID) + " &middot; " + esc(URH.formatDate(c.submittedDate)) + "</small></span></div></td>" +
            '<td><div class="adm-cell-user">' + URHDash.avatar(buyerName(buyer), buyer && buyer.uiPhoto) + "<span><strong>" + esc(buyerName(buyer)) + "</strong><small>" + esc(buyer ? buyer.buyerEmail : c.buyerID) + "</small></span></div></td>" +
            "<td><strong>" + esc(URH_DB.designPlace(c)) + '</strong><br><span class="t-muted">' + esc((c.revisions || []).length + " version" + ((c.revisions || []).length === 1 ? "" : "s")) + "</span></td>" +
            "<td>" + (d ? '<div class="adm-cell-user">' + URHDash.avatar(d.designerName, d.uiPhoto) + "<span><strong>" + esc(d.designerName) + "</strong><small>" + esc((d.designerSpecialty || []).join(", ")) + "</small></span></div>"
                       : '<span class="t-muted"><i class="fas fa-user-clock"></i> Unassigned</span>') + "</td>" +
            '<td><span class="' + URH.statusClass(c.status) + '">' + esc(c.status) + "</span>" + (c.costEstimate ? '<br><span class="t-muted t-nowrap">' + esc(URH.formatRM(c.costEstimate)) + "</span>" : "") +
              '<br><span class="t-muted t-nowrap" title="Estimated build time"><i class="far fa-calendar"></i> ' + esc(URH_DB.customTimeline(c).months) + " months" + (c.estimated_completion_date ? " · done " + esc(URH.formatDate(c.estimated_completion_date)) : "") + "</span>" +
              "</td>" +
            '<td><div class="adm-row-actions">' +
              (c.status === "Approved" ? "" : (d
                ? '<button type="button" class="adm-icon-btn" data-assign="' + esc(c.customizationID) + '" title="Reassign designer" aria-label="Reassign ' + esc(c.designName) + '"><i class="fas fa-user-pen"></i></button>'
                : '<button type="button" class="urh-btn urh-btn--sm" data-assign="' + esc(c.customizationID) + '"><i class="fas fa-user-plus"></i> Assign</button>')) +
              '<button type="button" class="adm-icon-btn" data-view-cu="' + esc(c.customizationID) + '" title="View design" aria-label="View ' + esc(c.designName) + '"><i class="fas fa-eye"></i></button>' +
            "</div></td>" +
          "</tr>";
        }).join("") : '<tr class="adm-empty-row"><td colspan="6"><i class="fas fa-pen-ruler"></i>No customization requests here.</td></tr>';
        document.getElementById("cuCount").textContent = "Showing " + rows.length + " of " + all.length + " requests";
      }

      function designerLoad(id) {
        return db().CUSTOMIZATION.filter(function (c) { return c.designerID === id && c.status !== "Approved"; }).length;
      }

      /** Assign (or reassign) a verified designer: Pending Assignment -> Assigned. */
      function assign(id) {
        var c = URH_DB.getCustomization(id);
        if (!c) return URHDash.toast("Request " + id + " was not found.", "error");
        var buyer = URH_DB.getBuyer(c.buyerID);
        var p = URH_DB.getProperty(c.propertyID) || {};
        var designers = db().DESIGNER.filter(function (d) { return d.designerStatus === "Verified"; });
        if (!designers.length) return URHDash.toast("No verified designers yet. Verify one in Manage Users first.", "error");
        var sel = c.designerID || designers.slice().sort(function (a, b) { return designerLoad(a.designerID) - designerLoad(b.designerID); })[0].designerID;

        var body =
          '<div class="adm-grid-2" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px">' +
            URHDash.designGallery(c) +
            '<div class="adm-detail" style="margin:0">' +
              "<h4>Request</h4>" +
              "<div><small>Buyer</small><span>" + esc(buyerName(buyer)) + "</span></div>" +
              "<div><small>Type</small><span>" + esc(URH_DB.designPlace(c)) + "</span></div>" +
              "<div><small>Submitted</small><span>" + esc(URH.formatDate(c.submittedDate)) + "</span></div>" +
              "<div><small>Versions</small><span>" + esc((c.revisions || []).length) + "</span></div>" +
              URHDash.designFacts(c) +
              '<div style="grid-column:1/-1"><small>Buyer notes</small><span style="font-weight:500">' + esc(c.buyerNotes || "-") + "</span></div>" +
            "</div>" +
          "</div>" +
          '<div class="adm-field" style="margin-top:18px"><span class="adm-label">Choose a verified designer</span>' +
            '<div class="adm-pick-list" role="radiogroup" aria-label="Designer">' +
              designers.map(function (d) {
                var load = designerLoad(d.designerID);
                return '<label class="adm-pick"><input type="radio" name="asDesigner" value="' + esc(d.designerID) + '"' + (d.designerID === sel ? " checked" : "") + ">" +
                  URHDash.avatar(d.designerName, d.uiPhoto) +
                  "<span><strong>" + esc(d.designerName) + "</strong><small>" + esc((d.designerSpecialty || []).join(" · ")) + " &middot; " + load + " active</small></span></label>";
              }).join("") +
            "</div></div>";

        var m = URHDash.openModal({
          title: (c.designerID ? "Reassign " : "Assign ") + "“" + c.designName + "”",
          subtitle: "The designer will see this request in their Assigned Requests.",
          body: body,
          foot: '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-close>Cancel</button>' +
                '<button type="button" class="urh-btn urh-btn--sm" id="asSave"><i class="fas fa-user-check"></i> ' + (c.designerID ? "Reassign" : "Assign designer") + "</button>"
        });
        m.el.querySelector("#asSave").addEventListener("click", function () {
          var pick = m.el.querySelector('input[name="asDesigner"]:checked');
          if (!pick) return;
          var d = URH_DB.getDesigner(pick.value);
          if (pick.value === c.designerID) { m.close(); return; }
          var fresh = URH_DB.getCustomization(id);
          URH_DB.update("CUSTOMIZATION", "customizationID", id, {
            designerID: d.designerID,
            status: fresh.status === "Pending Assignment" ? "Assigned" : fresh.status,
            feedback: (fresh.feedback || []).concat([{ date: today(), author: "system", text: (fresh.designerID ? "Reassigned to " : "Assigned to ") + d.designerName + " by the admin team." }])
          });
          m.close();
          renderAll();
          URHDash.toast("“" + c.designName + "” assigned to " + d.designerName + ".");
        });
      }

      function viewDesign(id) {
        var c = URH_DB.getCustomization(id);
        if (!c) return;
        var d = c.designerID ? URH_DB.getDesigner(c.designerID) : null;
        URHDash.openModal({
          title: c.designName,
          subtitle: c.customizationID + " · " + c.status,
          body:
            URHDash.designGallery(c, "margin-bottom:16px") +
            '<div class="adm-detail">' +
              "<div><small>Designer</small><span>" + esc(d ? d.designerName : "Unassigned") + "</span></div>" +
              "<div><small>Cost estimate</small><span>" + esc(c.costEstimate ? URH.formatRM(c.costEstimate) : "-") + "</span></div>" +
              URHDash.designFacts(c) +
              '<div style="grid-column:1/-1"><small>Buyer notes</small><span style="font-weight:500">' + esc(c.buyerNotes || "-") + "</span></div>" +
            "</div>" +
            "<h4 style=\"font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;color:var(--urh-coral);margin:6px 0 10px\">Review thread</h4>" +
            '<div class="dash-thread">' + ((c.feedback || []).map(function (f) {
              if (f.author === "system") return '<div class="dash-msg dash-msg--system">' + esc(f.text) + " &middot; " + esc(URH.formatDate(f.date)) + "</div>";
              var isBuyer = f.author === "buyer";
              return '<div class="dash-msg' + (isBuyer ? "" : " dash-msg--me") + '"><header><i class="fas ' + (isBuyer ? "fa-user" : "fa-pen-ruler") + '"></i>' +
                esc(isBuyer ? "Buyer" : (d ? d.designerName : "Designer")) + " &middot; " + esc(URH.formatDate(f.date)) + "</header>" + esc(f.text) + "</div>";
            }).join("") || '<p class="t-muted">No messages yet.</p>') + "</div>",
          foot: '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-close>Close</button>'
        });
      }

      /* ------------------------------------------------------------ events */
      document.getElementById("viewTabs").addEventListener("click", function (e) {
        var t = e.target.closest("[data-view]");
        if (!t) return;
        view = t.getAttribute("data-view");
        history.replaceState(null, "", view === "customizations" ? "?view=customizations" : "?");
        renderViews();
      });
      document.getElementById("statusTabs").addEventListener("click", function (e) {
        var t = e.target.closest("[data-status]");
        if (!t) return;
        activeStatus = t.getAttribute("data-status");
        renderBookings();
      });
      document.getElementById("cuTabs").addEventListener("click", function (e) {
        var t = e.target.closest("[data-cu]");
        if (!t) return;
        cuFilter = t.getAttribute("data-cu");
        renderCustom();
      });
      document.getElementById("bkBody").addEventListener("click", function (e) {
        var x;
        if ((x = e.target.closest("[data-confirm]"))) confirmBooking(x.getAttribute("data-confirm"));
        else if ((x = e.target.closest("[data-reject]"))) quickReject(x.getAttribute("data-reject"));
        else if ((x = e.target.closest("[data-keys]"))) URHDash.openKeyAdmin("BOOKINGS", x.getAttribute("data-keys"), renderAll);
        else if ((x = e.target.closest("[data-review]"))) review(x.getAttribute("data-review"));
      });
      document.getElementById("cuBody").addEventListener("click", function (e) {
        var x;
        if ((x = e.target.closest("[data-assign]"))) assign(x.getAttribute("data-assign"));
        else if ((x = e.target.closest("[data-view-cu]"))) viewDesign(x.getAttribute("data-view-cu"));
      });
      [search, propFilter, sourceFilter].forEach(function (el) { el.addEventListener("input", renderBookings); });

      renderAll();
      if (params.get("review") && sc.canBookings && mine(URH_DB.getBooking(params.get("review")) || {})) review(params.get("review"));
      if (view === "customizations" && params.get("id")) {
        var c = URH_DB.getCustomization(params.get("id"));
        if (c && !c.designerID) assign(c.customizationID); else if (c) viewDesign(c.customizationID);
      }
    });
  </script>
</body>
</html>

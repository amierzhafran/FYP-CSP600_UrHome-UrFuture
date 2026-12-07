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
  <title>My Bookings | My Account | URHOME URFUTURE</title>
  <meta name="description" content="Your URHOME URFUTURE bookings: unit type, design, status, estimated price and booking slip.">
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
<body class="adm-page" data-role="buyer" data-urh-require="buyer" data-dash-page="bookings" data-dash-title="My Bookings">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Account navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content">
        <div class="adm-toolbar" style="margin-bottom:20px;display:flex;gap:12px;flex-wrap:wrap;align-items:center">
          <div class="adm-tabs" role="tablist" aria-label="Filter by status" id="statusTabs"></div>
          <button type="button" class="urh-btn urh-btn--sm" data-dash-action="make-booking" style="margin-left:auto"><i class="fas fa-plus"></i> New booking</button>
        </div>

        <div class="adm-grid-2 dash-grid-detail">
          <!-- Booking list -->
          <section class="adm-panel" aria-labelledby="listHead">
            <div class="adm-panel-head">
              <div><h2 id="listHead">Your Bookings</h2><p>Booking status is updated by the URHOME URFUTURE admin team.</p></div>
            </div>
            <div id="bookingList" role="listbox" aria-label="Bookings"></div>
          </section>

          <!-- Selected booking -->
          <div class="adm-stack" id="detail">
            <section class="adm-panel" aria-labelledby="dHead">
              <div class="adm-panel-head">
                <div><h2 id="dHead">Booking Details</h2><p id="dSub">Choose a booking to see its details.</p></div>
                <span id="dStatus"></span>
              </div>
              <div id="dTracker"></div>
              <div class="adm-detail" id="dInfo" style="margin-top:20px"></div>
            </section>

            <section class="adm-panel" aria-labelledby="docsHead" id="docsPanel">
              <div class="adm-panel-head">
                <div><h2 id="docsHead">Documents</h2><p id="docsSub">The documents you sent with this booking.</p></div>
              </div>
              <div id="docsBody"></div>
            </section>

            <section class="adm-panel" aria-labelledby="kHead" id="keys">
              <div class="adm-panel-head">
                <div><h2 id="kHead">Key Collection</h2><p id="kSub">Collect your keys once your home is ready.</p></div>
                <span id="kStatus"></span>
              </div>
              <div id="keyBody"></div>
            </section>

            <section class="adm-panel" aria-labelledby="pHead">
              <div class="adm-panel-head">
                <div><h2 id="pHead">Estimated Price</h2><p>A guide only. Final price is in your Sale &amp; Purchase Agreement.</p></div>
              </div>
              <table class="dash-price" id="priceTable"></table>
              <p class="dash-price-note" id="priceNote"></p>
            </section>

            <section class="adm-panel" aria-labelledby="payHead" id="payment">
              <div class="adm-panel-head">
                <div><h2 id="payHead">Payment Plan</h2><p>How your home is paid for, stage by stage. A guide only: no payment is taken here.</p></div>
              </div>
              <div id="payBody"></div>
            </section>

            <section class="adm-panel" aria-labelledby="sHead">
              <div class="adm-panel-head">
                <div><h2 id="sHead">Booking Slip</h2><p id="slipSub">Print or save as PDF.</p></div>
                <button type="button" class="urh-btn urh-btn--sm" id="printSlip"><i class="fas fa-print"></i> Print slip</button>
              </div>
              <div class="dash-slip" id="slip"></div>
            </section>
          </div>
        </div>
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
      var buyer = URH.currentBuyer();
      if (!buyer) return;
      var esc = URH.escape;
      var params = new URLSearchParams(location.search);

      var all = URH_DB.bookingsForBuyer(buyer.buyerID).slice().sort(function (a, b) { return a.bookingDate < b.bookingDate ? 1 : -1; });
      var FILTERS = [["all", "All"], ["Pending", "Pending Verification"], ["Action Required", "Action Required"], ["done", "Approved / Confirmed"], ["closed", "Closed"]];
      var filter = "all";
      var selected = params.get("id") && all.some(function (b) { return b.bookingID === params.get("id"); }) ? params.get("id") : (all[0] ? all[0].bookingID : "");

      function inFilter(b, f) {
        if (f === "all") return true;
        if (f === "closed") return b.bookingStatus === "Rejected" || b.bookingStatus === "Cancelled";
        if (f === "done") return b.bookingStatus === "Approved" || b.bookingStatus === "Confirmed";
        return b.bookingStatus === f;
      }
      function prop(b) { return URH_DB.getProperty(b.propertyID) || { propertyName: b.propertyID }; }

      /* ---------------------------------------------------------------- tabs + list */
      function drawTabs() {
        document.getElementById("statusTabs").innerHTML = FILTERS.map(function (t) {
          var n = all.filter(function (b) { return inFilter(b, t[0]); }).length;
          var on = t[0] === filter;
          return '<button type="button" role="tab" class="adm-tab' + (on ? " is-active" : "") + '" aria-selected="' + on + '" data-f="' + t[0] + '">' + t[1] + " <b>" + n + "</b></button>";
        }).join("");
      }

      function drawList() {
        var rows = all.filter(function (b) { return inFilter(b, filter); });
        var list = document.getElementById("bookingList");
        if (!all.length) {
          list.innerHTML = '<div class="dash-empty"><i class="fas fa-house-circle-check"></i><h3>No bookings yet</h3>' +
            "<p>Pick an existing home or customize your own design to make your first booking.</p>" +
            '<button type="button" class="urh-btn" data-dash-action="make-booking"><i class="fas fa-calendar-check"></i> Make a Booking</button></div>';
          return;
        }
        if (!rows.length) {
          list.innerHTML = '<div class="dash-empty"><i class="fas fa-filter"></i><h3>No bookings here</h3><p>Try another filter.</p></div>';
          return;
        }
        list.innerHTML = rows.map(function (b) {
          var p = prop(b);
          return '<button type="button" class="dash-booking' + (b.bookingID === selected ? " is-selected" : "") + '" role="option" aria-selected="' + (b.bookingID === selected) + '" data-id="' + esc(b.bookingID) + '">' +
            '<span class="dash-booking-logo">' + (p.uiLogo ? '<img src="' + esc(URHDash.asset(p.uiLogo)) + '" alt="">' : '<i class="fas fa-house"></i>') + "</span>" +
            "<span><span class=\"dash-booking-title\">" + esc(p.propertyName) + "</span>" +
              "<span class=\"dash-booking-loc\">" + esc(p.propertyType || "") + " &middot; " + esc(p.propertyLocation || "") + "</span>" +
              '<span class="dash-booking-meta"><span><i class="fas fa-ruler-combined"></i>' + esc(b.selectedLotSize) + "</span>" +
              '<span><i class="fas fa-swatchbook"></i>' + esc(b.selectedDesign) + "</span></span></span>" +
            '<span class="dash-booking-side">' + URHDash.buyerBadge(b) +
              '<span class="urh-tag">' + (b.uiSource === "customize" ? '<i class="fas fa-pen-ruler"></i> Customized' : '<i class="fas fa-house"></i> Existing Home') + "</span>" +
              "<small>" + esc(b.bookingID) + " &middot; " + esc(URH.formatDate(b.bookingDate)) + "</small></span>" +
          "</button>";
        }).join("");
      }

      document.getElementById("statusTabs").addEventListener("click", function (e) {
        var t = e.target.closest("[data-f]");
        if (!t) return;
        filter = t.getAttribute("data-f");
        var rows = all.filter(function (b) { return inFilter(b, filter); });
        if (rows.length && !rows.some(function (b) { return b.bookingID === selected; })) selected = rows[0].bookingID;
        drawTabs(); drawList(); drawDetail();
      });
      document.getElementById("bookingList").addEventListener("click", function (e) {
        var t = e.target.closest(".dash-booking");
        if (!t) return;
        selected = t.getAttribute("data-id");
        history.replaceState(null, "", "?id=" + encodeURIComponent(selected));
        drawList(); drawDetail();
      });

      /* ---------------------------------------------------------------- detail */
      function drawDetail() {
        var b = all.find(function (x) { return x.bookingID === selected; });
        document.getElementById("detail").hidden = !b;
        if (!b) return;
        var p = prop(b);
        var c = URH_DB.customizationForBooking(b.bookingID);
        var d = c && c.designerID ? URH_DB.getDesigner(c.designerID) : null;

        document.getElementById("dSub").textContent = p.propertyName + " · " + b.bookingID;
        document.getElementById("dStatus").innerHTML = URHDash.buyerBadge(b);
        document.getElementById("dTracker").innerHTML = URHDash.trackerHtml(b);
        var payBox = document.getElementById("payBody");
        payBox.innerHTML = URHDash.paymentPlanHtml(URH_DB.getBooking(b.bookingID) || b, "booking");
        URHDash.bindPaymentPlan(payBox);

        var info =
          "<h4>Your selection</h4>" +
          "<div><small>Property</small><span>" + esc(p.propertyName) + "</span></div>" +
          "<div><small>Location</small><span>" + esc(p.propertyLocation || "-") + "</span></div>" +
          "<div><small>Selected type</small><span>" + esc(b.selectedLotSize) + "</span></div>" +
          "<div><small>Unit number</small><span>" + (URH_DB.unitForBooking(b.bookingID) ? '<strong class="dash-eta">' + esc(URH_DB.unitForBooking(b.bookingID).unitID) + "</strong>"
            : (b.bookingStatus === "Rejected" || b.bookingStatus === "Cancelled" ? "-" : '<span class="t-muted">Given to you when the booking is confirmed</span>')) + "</span></div>" +
          "<div><small>Selected design</small><span>" + esc(b.selectedDesign) + "</span></div>" +
          "<div><small>Booking status</small><span>" + URHDash.buyerBadge(b) + "</span></div>" +
          "<div><small>Booked on</small><span>" + esc(URH.formatDate(b.bookingDate)) + "</span></div>" +
          (b.approved_at ? "<div><small>Approved on</small><span>" + esc(URH.formatDate(b.approved_at)) + "</span></div>" : "") +
          ((b.bookingStatus === "Approved" || b.bookingStatus === "Confirmed") ? URHDash.bookingEtaRow(b) : "");
        if (b.marital_status) {
          var joint = Number(b.is_joint_spouse) === 1;
          info += "<h4>Applicant</h4>" +
            "<div><small>Marital status</small><span>" + esc(b.marital_status) + "</span></div>" +
            "<div><small>Joint applicant</small><span>" + (b.marital_status === "Married" ? (joint ? "Yes, with spouse" : "No") : "-") + "</span></div>" +
            (joint ? "<div><small>Spouse</small><span>" + esc(b.spouse_name) + "</span></div>" +
              "<div><small>Spouse MyKad</small><span>" + esc(b.spouse_ic) + "</span></div>" +
              "<div><small>Spouse phone</small><span>" + esc(b.spouse_phone) + "</span></div>" +
              "<div><small>Spouse income</small><span>" + esc(URH.formatRM(b.spouse_income)) + " / month</span></div>" : "") +
            "<div><small>Ownership share</small><span>" + esc(b.ownership_split) + "</span></div>" +
            "<div><small>Payment</small><span>" + esc(b.payment_method) + "</span></div>" +
            (b.payment_method === "Bank Loan" ? "<div><small>Preferred bank</small><span>" + esc(b.preferred_bank) + "</span></div>" +
              "<div><small>Loan tenure</small><span>" + esc(b.loan_tenure) + " years</span></div>" : "");
        }
        if (c) {
          info += "<h4>Customization</h4>" +
            "<div><small>Design</small><span>" + esc(c.designName) + "</span></div>" +
            "<div><small>Design status</small><span><span class=\"" + URH.statusClass(c.status) + "\">" + esc(c.status) + "</span></span></div>" +
            "<div><small>Designer</small><span>" + esc(d ? d.designerName : "Not assigned yet") + "</span></div>" +
            '<div><small>Feedback</small><span><a class="urh-link" href="customization-status.php?id=' + encodeURIComponent(c.customizationID) + '">Open customization <i class="fas fa-arrow-right"></i></a></span></div>';
        }
        document.getElementById("dInfo").innerHTML = info;
        drawDocs(b);
        drawKeys(b);

        /* price */
        var pr = URH_DB.priceBreakdown(b);
        var rows = [
          ["Property price (incl. SST)", p.propertyName + " · " + b.selectedLotSize + (pr.baseLabel && pr.baseLabel !== b.selectedLotSize ? " · " + pr.baseLabel : ""), pr.base]
        ];
        if (c) rows.push(["Customization estimate", c.designName + " · " + c.status, pr.customization]);
        document.getElementById("priceTable").innerHTML = "<tbody>" + rows.map(function (r) {
          return "<tr><th>" + esc(r[0]) + "<small>" + esc(r[1]) + "</small></th><td>" + esc(URH.formatRM(r[2])) + "</td></tr>";
        }).join("") + '<tr class="is-total"><th>Estimated total</th><td>' + esc(URH.formatRM(pr.total)) + "</td></tr></tbody>";
        document.getElementById("priceNote").textContent = "All prices include SST. " + (c && c.status !== "Approved"
          ? "The customization estimate is set by your designer and may change until the design is approved."
          : "Legal fees, stamp duty and loan charges are not included.");

        /* slip */
        var official = b.bookingStatus === "Confirmed";
        document.getElementById("slipSub").textContent = official
          ? "Confirmed booking slip. Print or save as PDF."
          : "Provisional slip. It becomes official once the admin team confirms your booking.";
        var fullName = (buyer.buyerFName + " " + buyer.buyerLName).trim();
        var today = new Date();
        var issued = today.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
        var stamped = today.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
        var confirmedOn = URH.formatDate(b.uiConfirmedDate || b.bookingDate);
        var homeType = b.uiSource === "customize" ? "Customized home (Floorly design)" : "Existing home";
        var row = function (k, v) { return "<tr><th>" + esc(k) + "</th><td>" + esc(v) + "</td></tr>"; };
        var priceRows = '<tr><th>Property price (incl. SST)<small>' + esc(p.propertyName + " · " + b.selectedLotSize) + "</small></th><td>" + esc(URH.formatRM(pr.base)) + "</td></tr>";
        if (c) priceRows += '<tr><th>Customization estimate<small>' + esc(c.designName + " · " + c.status) + "</small></th><td>" + esc(URH.formatRM(pr.customization)) + "</td></tr>";
        priceRows += '<tr class="is-total"><th>' + (c ? "Estimated total" : "Total price") + "</th><td>" + esc(URH.formatRM(pr.total)) + "</td></tr>";

        document.getElementById("slip").innerHTML =
          (official ? "" : '<div class="dash-slip-watermark" aria-hidden="true">PROVISIONAL</div>') +
          '<header class="dash-slip-head">' +
            '<div class="dash-slip-brand"><img src="../assets/logo/LOGO LATEST TRANSPARENT.png" alt="URHOME URFUTURE logo">' +
              "<div><strong>URHOME URFUTURE</strong>" +
              "<small>UiTM Cawangan Kelantan, Kampus Machang, Bukit Ilmu, 18500 Machang, Kelantan</small>" +
              "<small>Tel: +609-976 2000</small></div></div>" +
          "</header>" +
          '<h3 class="dash-slip-title">' + (official ? "Booking Confirmation Slip" : "Provisional Booking Slip") + "</h3>" +
          '<div class="dash-slip-meta">' +
            "<div><small>Booking no.</small><strong>" + esc(b.bookingID) + "</strong></div>" +
            "<div><small>Date issued</small><strong>" + esc(issued) + "</strong></div>" +
            '<div><small>Status</small><strong class="' + (official ? "is-ok" : "is-wait") + '">' + esc(b.bookingStatus) + "</strong></div>" +
          "</div>" +
          '<p class="dash-slip-intro">Dear <strong>' + esc(fullName) + "</strong>,<br>" +
            (official
              ? "This slip confirms your booking of a unit at <strong>" + esc(p.propertyName) + "</strong> with URHOME URFUTURE. The details of your booking are shown below."
              : "This slip records your booking request for a unit at <strong>" + esc(p.propertyName) + "</strong>. It is not yet confirmed. Your official slip will be ready once our admin team confirms your booking.") +
          "</p>" +
          '<div class="dash-slip-cols">' +
            '<section><h4>Buyer details</h4><table class="dash-slip-table"><tbody>' +
              row("Name", fullName) + row("IC number", buyer.buyerICNumber || "-") +
              row("Phone", buyer.buyerPhoneNumber || "-") + row("Email", buyer.buyerEmail || "-") +
            "</tbody></table></section>" +
            '<section><h4>Property details</h4><table class="dash-slip-table"><tbody>' +
              row("Property", p.propertyName) + row("Unit type", b.selectedLotSize) +
              row("Unit number", URH_DB.unitForBooking(b.bookingID) ? URH_DB.unitForBooking(b.bookingID).unitID : "Given on confirmation") +
              row("Location", p.propertyLocation || "-") + row("Home type", homeType) +
              row("Design", b.selectedDesign) + row("Booking date", URH.formatDate(b.bookingDate)) +
            "</tbody></table></section>" +
          "</div>" +
          "<h4>Price</h4>" +
          '<table class="dash-slip-price"><tbody>' + priceRows + "</tbody></table>" +
          '<p class="dash-slip-note">All prices include SST. Legal fees, stamp duty and loan charges are not included.</p>' +
          "<h4>Terms</h4>" +
          '<ol class="dash-slip-terms">' +
            "<li>" + (official ? "This slip confirms your booking. Please keep it for your records." : "This slip is provisional and is not a confirmation of your booking.") + "</li>" +
            "<li>Please bring this slip and your IC when you visit our office.</li>" +
            "<li>The final price and payment terms will be set out in your Sale and Purchase Agreement.</li>" +
          "</ol>" +
          '<div class="dash-slip-signs">' +
            '<div class="dash-slip-sign">' +
              (official ? stampSvg(b.bookingID, confirmedOn) : "") +
              "<span class=\"dash-slip-line\"></span><strong>Approved by URHOME URFUTURE</strong>" +
              "<small>Date: " + (official ? esc(confirmedOn) : "Pending confirmation") + "</small>" +
            "</div>" +
            '<div class="dash-slip-sign">' +
              "<span class=\"dash-slip-line\"></span><strong>Buyer's signature</strong>" +
              "<small>Date:</small>" +
            "</div>" +
          "</div>" +
          '<footer class="dash-slip-foot">This slip was generated by URHOME URFUTURE on ' + esc(stamped) + ". Booking no. " + esc(b.bookingID) + ".</footer>";
      }

      /** Round "rubber stamp" shown on confirmed slips. */
      function stampSvg(id, dateText) {
        return '<svg class="dash-slip-stamp" viewBox="0 0 200 200" role="img" aria-label="Confirmed stamp, ' + esc(dateText) + '">' +
          "<defs>" +
            '<filter id="stampInk" x="-5%" y="-5%" width="110%" height="110%">' +
              '<feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" result="n"/>' +
              '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.7 0 0 0 1.85" result="m"/>' +
              '<feComposite in="SourceGraphic" in2="m" operator="in"/>' +
            "</filter>" +
            '<path id="stampTop" d="M 30 100 A 70 70 0 0 1 170 100"/>' +
            '<path id="stampBottom" d="M 36 100 A 64 64 0 0 0 164 100"/>' +
          "</defs>" +
          '<g filter="url(#stampInk)" fill="none" stroke="currentColor">' +
            '<circle cx="100" cy="100" r="94" stroke-width="5"/>' +
            '<circle cx="100" cy="100" r="86" stroke-width="1.6"/>' +
            '<circle cx="100" cy="100" r="54" stroke-width="1.6"/>' +
            '<g fill="currentColor" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700">' +
              '<text font-size="15" letter-spacing="2.4"><textPath href="#stampTop" startOffset="50%" text-anchor="middle">URHOME URFUTURE</textPath></text>' +
              '<text font-size="11" letter-spacing="2"><textPath href="#stampBottom" startOffset="50%" text-anchor="middle" dominant-baseline="hanging">OFFICIAL BOOKING</textPath></text>' +
              '<text x="12" y="105" font-size="12">&#9733;</text><text x="176" y="105" font-size="12">&#9733;</text>' +
              '<rect x="22" y="86" width="156" height="28" rx="3" fill="currentColor"/>' +
              '<text x="100" y="106.5" font-size="18" letter-spacing="3" text-anchor="middle" fill="#ffffff">CONFIRMED</text>' +
              '<text x="100" y="78" font-size="10.5" text-anchor="middle">' + esc(dateText) + "</text>" +
              '<text x="100" y="131" font-size="11" letter-spacing="1.5" text-anchor="middle">' + esc(id) + "</text>" +
            "</g>" +
          "</g></svg>";
      }

      /* ---------------------------------------------------------------- documents + re-upload */
      var DOC_STATE = {
        Valid: ["valid", "Valid", "fa-circle-check"],
        Invalid: ["invalid", "Needs re-upload", "fa-circle-exclamation"],
        Pending: ["pending", "Waiting for check", "fa-hourglass-half"]
      };
      function docBadge(d) {
        var s = DOC_STATE[d.doc_status] || DOC_STATE.Pending;
        return '<span class="urh-status urh-status--' + s[0] + '"><i class="fas ' + s[2] + '" aria-hidden="true"></i> ' + s[1] + "</span>";
      }
      function docRow(d, i) {
        return '<div class="dash-doc-row">' +
          '<span class="dash-doc-icon"><i class="fas ' + URH_DOCS.iconFor(d.file_type || d.file_name) + '" aria-hidden="true"></i></span>' +
          '<span class="dash-doc-main"><strong>' + esc(d.doc_label || URH_DB.docType(d.doc_type).label) + "</strong>" +
            "<small>" + esc(d.file_name) + " &middot; " + esc(URH_DOCS.fmtSize(d.file_size)) + " &middot; " + esc(URH.formatDate(d.uploaded_at)) + (d.version > 1 ? " &middot; version " + d.version : "") + "</small></span>" +
          '<span class="dash-doc-side">' + docBadge(d) +
            '<button type="button" class="adm-icon-btn" data-view-doc="' + i + '" title="View file" aria-label="View ' + esc(d.doc_label) + '"><i class="fas fa-eye"></i></button></span>' +
        "</div>";
      }

      function drawDocs(b) {
        var panel = document.getElementById("docsPanel"), body = document.getElementById("docsBody");
        var docs = b.documents || [];
        panel.hidden = !docs.length;
        if (!docs.length) return;
        var action = b.bookingStatus === "Action Required";
        var bad = docs.filter(function (d) { return d.doc_status === "Invalid"; });
        document.getElementById("docsSub").textContent = action
          ? "Please upload the flagged document" + (bad.length === 1 ? "" : "s") + " again. The others are fine."
          : (b.bookingStatus === "Pending" ? "Our admin team is checking these documents." : "The documents you sent with this booking.");

        var html = "";
        if (b.admin_remarks && (action || b.bookingStatus === "Rejected")) {
          html += '<div class="dash-remark' + (action ? " is-action" : "") + '"><i class="fas fa-comment-dots" aria-hidden="true"></i><div><strong>Note from the admin team</strong><p>' + esc(b.admin_remarks) + "</p></div></div>";
        }
        html += '<div class="dash-docs">' + docs.map(function (d, i) { return action && d.doc_status === "Invalid" ? "" : docRow(d, i); }).join("") + "</div>";
        if (action && bad.length) {
          html += '<form id="reuploadForm" novalidate class="dash-reupload">' +
            '<h3><i class="fas fa-rotate" aria-hidden="true"></i> Re-upload ' + (bad.length === 1 ? "this document" : "these documents") + "</h3>" +
            '<p class="urh-doc-rules"><i class="fas fa-circle-info" aria-hidden="true"></i> PDF, JPG or PNG, up to 5 MB each.</p>' +
            '<div class="urh-docs">' + bad.map(function (d) {
              return URH_DOCS.slotHtml(d.doc_type, { remark: d.doc_remark || "This document could not be accepted.", buttonText: "Upload new file", idPrefix: "re" });
            }).join("") + "</div>" +
            '<div class="dash-reupload-foot"><span class="t-muted">Your booking goes back to the admin team for checking after you resubmit.</span>' +
              '<button type="submit" class="urh-btn urh-btn--sm"><i class="fas fa-paper-plane"></i> Resubmit documents</button></div>' +
          "</form>";
        }
        body.innerHTML = html;

        body.querySelectorAll("[data-view-doc]").forEach(function (btn) {
          btn.addEventListener("click", function () { viewDoc(b, docs[Number(btn.getAttribute("data-view-doc"))]); });
        });

        var form = document.getElementById("reuploadForm");
        if (!form) return;
        var files = {};
        URH_DOCS.bind(form, files);
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          var keys = bad.map(function (d) { return d.doc_type; });
          if (!URH_DOCS.requireAll(form, files, keys)) return;
          if (URH.isPreview && URH.isPreview()) return URHDash.toast("Preview mode: re-uploads are not saved.", "error");
          var btn = form.querySelector('button[type="submit"]');
          btn.disabled = true;
          btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Uploading...';
          var today = new Date().toISOString().slice(0, 10);
          var db = URH_DB.get();
          var row = db.BOOKINGS.find(function (x) { return x.bookingID === b.bookingID; });
          var fresh = [];
          row.documents = row.documents.map(function (d) {
            if (keys.indexOf(d.doc_type) === -1) return d;
            var nd = URH_DOCS.makeDoc(row.bookingID, d.doc_type, files[d.doc_type], (d.version || 1) + 1, today);
            fresh.push(nd);
            return nd;
          });
          row.bookingStatus = "Pending";
          URH_DB.save(db);
          URH_DOCS.saveFiles(row.bookingID, fresh, files).then(function () {
            all = URH_DB.bookingsForBuyer(buyer.buyerID).slice().sort(function (a, b2) { return a.bookingDate < b2.bookingDate ? 1 : -1; });
            drawTabs(); drawList(); drawDetail();
            URHDash.refreshShell && URHDash.refreshShell();
            URHDash.toast("Thank you! Your documents were sent. " + row.bookingID + " is back to Pending Admin Verification.");
          });
        });
      }

      /* ---------------------------------------------------------------- key collection */
      function drawKeys(b) {
        var fresh = URH_DB.getBooking(b.bookingID) || b;
        var box = document.getElementById("keyBody");
        document.getElementById("kStatus").innerHTML = URHDash.keyBadge(fresh);
        document.getElementById("kSub").textContent = fresh.handover_status === "Not Ready"
          ? "Collect your keys once your home is ready."
          : (fresh.key_claim_code ? "Key Claim Code: " + fresh.key_claim_code : "");
        box.innerHTML = URHDash.keySectionHtml(fresh, "BOOKINGS");
        URHDash.bindKeySection(box, fresh, "BOOKINGS", function () { drawKeys(b); URHDash.refreshShell(); });
      }

      function viewDoc(b, d) {
        if (!d) return;
        URH_DOCS.fileUrl(b.bookingID, d, "../").then(function (res) {
          URHDash.openModal({
            size: "lg",
            onClose: function () { if (res) res.revoke(); },
            title: d.doc_label || URH_DB.docType(d.doc_type).label,
            subtitle: d.file_name + " · " + URH_DOCS.fmtSize(d.file_size),
            body: '<div class="dash-doc-view">' + URH_DOCS.previewHtml(res, d) + "</div>",
            foot: (res ? '<a class="urh-btn urh-btn--ghost urh-btn--sm" href="' + esc(res.url) + '" target="_blank" rel="noopener" download="' + esc(d.file_name) + '"><i class="fas fa-download"></i> Download</a>' : "") +
                  '<button type="button" class="urh-btn urh-btn--sm" data-adm-close>Close</button>'
          });
        });
      }

      document.getElementById("printSlip").addEventListener("click", function () {
        document.body.classList.add("dash-printing");
        window.print();
        setTimeout(function () { document.body.classList.remove("dash-printing"); }, 300);
      });
      window.addEventListener("afterprint", function () { document.body.classList.remove("dash-printing"); });

      drawTabs(); drawList(); drawDetail();
      if (location.hash === "#keys") setTimeout(function () { var k = document.getElementById("keys"); if (k) k.scrollIntoView({ behavior: "smooth", block: "start" }); }, 200);
    });
  </script>
</body>
</html>

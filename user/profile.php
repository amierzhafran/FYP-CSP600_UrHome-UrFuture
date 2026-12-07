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
  <title>Profile | My Account | URHOME URFUTURE</title>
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
<body class="adm-page" data-role="buyer" data-urh-require="buyer" data-dash-page="profile" data-dash-title="My Profile">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Account navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content">
        <div class="adm-profile-grid">

          <!-- Avatar / photo -->
          <aside class="adm-panel adm-avatar-card" aria-labelledby="pcName">
            <div class="adm-avatar-xl" id="pcAvatar">A</div>
            <h3 id="pcName">Buyer</h3>
            <p id="pcEmail"></p>

            <label class="adm-drop" id="photoDrop" for="photoInput">
              <i class="fas fa-camera"></i>
              <strong>Upload a profile photo</strong>
              <small>Click or drag an image here. JPG/JPEG, PNG or WEBP, up to 10 MB.</small>
            </label>
            <input type="file" id="photoInput" accept="image/png,image/jpeg,image/webp,.jpg,.jpeg,.jfif" hidden>

            <div class="dash-drop-preview" id="photoPending" hidden>
              <img id="photoPendingImg" alt="New photo preview">
              <div><strong>New photo</strong><small>Check the preview, then save.</small></div>
            </div>
            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px">
              <button type="button" class="urh-btn urh-btn--sm" id="savePhoto" hidden><i class="fas fa-floppy-disk"></i> Save photo</button>
              <button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" id="cancelPhoto" hidden>Cancel</button>
              <button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" id="removePhoto" hidden><i class="fas fa-trash"></i> Remove photo</button>
            </div>

            <dl class="adm-meta-list">
              <div><dt>Buyer ID</dt><dd id="pcId">-</dd></div>
              <div><dt>Account type</dt><dd>Buyer</dd></div>
              <div><dt>Bookings</dt><dd id="pcBookings">0</dd></div>
              <div><dt>Homes owned</dt><dd id="pcHomes">0</dd></div>
              <div><dt>Designs sent</dt><dd id="pcDesigns">0</dd></div>
            </dl>
          </aside>

          <div class="adm-stack">
            <section class="adm-panel" aria-labelledby="detailsHead">
              <div class="adm-panel-head">
                <div><h2 id="detailsHead">Personal Details</h2><p>Used on your bookings and booking slip.</p></div>
              </div>
              <form id="detailsForm" novalidate>
                <div class="adm-form-grid">
                  <div class="adm-field">
                    <label for="fFName">First name <span class="req">*</span></label>
                    <input class="adm-input" id="fFName" autocomplete="given-name">
                  </div>
                  <div class="adm-field">
                    <label for="fLName">Last name <span class="req">*</span></label>
                    <input class="adm-input" id="fLName" autocomplete="family-name">
                  </div>
                  <div class="adm-field">
                    <label for="fIC">IC number <span class="req">*</span></label>
                    <input class="adm-input" id="fIC" placeholder="e.g. 990214-03-5522" inputmode="numeric">
                  </div>
                  <div class="adm-field">
                    <label for="fGender">Gender</label>
                    <select class="adm-select" id="fGender">
                      <option value="">Choose</option>
                      <option>Female</option>
                      <option>Male</option>
                    </select>
                  </div>
                  <div class="adm-field">
                    <label for="fEmail">Email <span class="req">*</span></label>
                    <input class="adm-input" id="fEmail" type="email" autocomplete="email">
                    <span class="adm-hint">You use this email to log in.</span>
                  </div>
                  <div class="adm-field">
                    <label for="fPhone">Phone number <span class="req">*</span></label>
                    <input class="adm-input" id="fPhone" autocomplete="tel" placeholder="e.g. 011-2233 4455">
                  </div>
                  <div class="adm-field is-full">
                    <label for="fAddress">Address</label>
                    <textarea class="adm-textarea" id="fAddress" rows="2" autocomplete="street-address"></textarea>
                  </div>
                  <div class="adm-field">
                    <label for="fSalary">Monthly salary (RM)</label>
                    <input class="adm-input" id="fSalary" type="number" min="0" step="100" inputmode="numeric">
                    <span class="adm-hint">Helps us suggest homes within your budget.</span>
                  </div>
                </div>
                <div class="adm-form-actions">
                  <button type="reset" class="urh-btn urh-btn--ghost urh-btn--sm">Discard changes</button>
                  <button type="submit" class="urh-btn urh-btn--sm"><i class="fas fa-floppy-disk"></i> Save profile</button>
                </div>
              </form>
            </section>

            <section class="adm-panel" aria-labelledby="familyHead">
              <div class="adm-panel-head">
                <div><h2 id="familyHead">Family &amp; Joint Ownership</h2><p>From your latest booking or ownership record.</p></div>
              </div>
              <div id="familyBox"></div>
            </section>

            <section class="adm-panel" aria-labelledby="homesHead">
              <div class="adm-panel-head">
                <div><h2 id="homesHead">My Property Details</h2><p id="homesSub">Homes you own and homes you are booking.</p></div>
              </div>
              <div id="homesBox"></div>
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
      var start = URH.currentBuyer();
      if (!start) return;
      var id = start.buyerID;
      var esc = URH.escape;
      var pendingPhoto = "";

      function current() { return URH_DB.getBuyer(id); }
      function fullName(b) { return ((b.buyerFName || "") + " " + (b.buyerLName || "")).trim(); }
      function saveBuyer(changes) {
        if (URHDash.blockedInPreview()) return false;
        URH_DB.update("BUYER", "buyerID", id, changes);
        URHDash.refreshShell();
        paintCard();
        return true;
      }

      /* ------------------------------------------------------------ left card */
      function paintCard() {
        var b = current();
        var photo = pendingPhoto || b.uiPhoto;
        document.getElementById("pcAvatar").innerHTML = photo
          ? '<img src="' + esc(URHDash.asset(photo)) + '" alt="Profile photo of ' + esc(fullName(b)) + '">'
          : esc(URHDash.initials(fullName(b) || "Buyer"));
        document.getElementById("pcName").textContent = fullName(b) || "Buyer";
        document.getElementById("pcEmail").textContent = b.buyerEmail;
        document.getElementById("pcId").textContent = b.buyerID;
        document.getElementById("pcBookings").textContent = URH_DB.bookingsForBuyer(id).length;
        document.getElementById("pcDesigns").textContent = URH_DB.customizationsForBuyer(id).length;
        var hasPending = !!pendingPhoto;
        document.getElementById("photoPending").hidden = !hasPending;
        document.getElementById("savePhoto").hidden = !hasPending;
        document.getElementById("cancelPhoto").hidden = !hasPending;
        document.getElementById("removePhoto").hidden = hasPending || !b.uiPhoto;
      }

      /* ------------------------------------------------------------ photo: preview first, then save */
      URHDash.bindPhotoDrop(document.getElementById("photoDrop"), document.getElementById("photoInput"), function (dataUrl) {
        pendingPhoto = dataUrl;
        document.getElementById("photoPendingImg").src = dataUrl;
        paintCard();
      });
      document.getElementById("savePhoto").addEventListener("click", function () {
        var photo = pendingPhoto;
        pendingPhoto = "";
        if (saveBuyer({ uiPhoto: photo })) URHDash.toast("Profile photo updated.");
        else paintCard();
      });
      document.getElementById("cancelPhoto").addEventListener("click", function () { pendingPhoto = ""; paintCard(); });
      document.getElementById("removePhoto").addEventListener("click", function () {
        if (saveBuyer({ uiPhoto: "" })) URHDash.toast("Profile photo removed.");
      });

      /* ------------------------------------------------------------ details form */
      var form = document.getElementById("detailsForm");
      var F = {
        fname: form.querySelector("#fFName"), lname: form.querySelector("#fLName"), ic: form.querySelector("#fIC"),
        gender: form.querySelector("#fGender"), email: form.querySelector("#fEmail"), phone: form.querySelector("#fPhone"),
        address: form.querySelector("#fAddress"), salary: form.querySelector("#fSalary")
      };
      function fill() {
        var b = current();
        F.fname.value = b.buyerFName || "";
        F.lname.value = b.buyerLName || "";
        F.ic.value = b.buyerICNumber || "";
        F.gender.value = b.buyerGender || "";
        F.email.value = b.buyerEmail || "";
        F.phone.value = b.buyerPhoneNumber || "";
        F.address.value = b.buyerAddress || "";
        F.salary.value = b.buyerSalary || "";
      }
      form.addEventListener("reset", function (e) { e.preventDefault(); URHDash.clearErrors(form); fill(); });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        URHDash.clearErrors(form);
        var ok = true;
        if (!F.fname.value.trim()) ok = URHDash.fieldError(F.fname, "Enter your first name.");
        if (!F.lname.value.trim()) ok = URHDash.fieldError(F.lname, "Enter your last name.");
        if (!/^\d{6}-?\d{2}-?\d{4}$/.test(F.ic.value.trim())) ok = URHDash.fieldError(F.ic, "Enter a 12-digit IC number, e.g. 990214-03-5522.");
        if (!URHDash.isEmail(F.email.value)) ok = URHDash.fieldError(F.email, "Enter a valid email address.");
        else if (URHDash.emailTaken(F.email.value, "BUYER", id)) ok = URHDash.fieldError(F.email, "This email is already used by another account.");
        if (!/^[0-9+\-\s]{9,15}$/.test(F.phone.value.trim())) ok = URHDash.fieldError(F.phone, "Enter a valid phone number.");
        if (F.salary.value !== "" && Number(F.salary.value) < 0) ok = URHDash.fieldError(F.salary, "Salary cannot be negative.");
        if (!ok) return;
        var saved = saveBuyer({
          buyerFName: F.fname.value.trim(),
          buyerLName: F.lname.value.trim(),
          buyerICNumber: F.ic.value.trim(),
          buyerGender: F.gender.value,
          buyerEmail: F.email.value.trim(),
          buyerPhoneNumber: F.phone.value.trim(),
          buyerAddress: F.address.value.trim(),
          buyerSalary: F.salary.value === "" ? "" : Number(F.salary.value)
        });
        if (saved) URHDash.toast("Profile saved.");
      });


      /* ------------------------------------------------------------ family + property details (read only) */
      function propName(pid) { var p = URH_DB.getProperty(pid); return p ? p.propertyName : pid; }
      function row(k, v) { return "<div><small>" + esc(k) + "</small><span>" + (v === undefined || v === null || v === "" ? "-" : esc(v)) + "</span></div>"; }
      function statusTag(text, cls) { return '<span class="urh-status ' + cls + '">' + esc(text) + "</span>"; }

      function gather() {
        var all = URH_DB.get();
        var mine = (all.BOOKINGS || []).filter(function (b) { return b.buyerID === id; });
        var mineIds = {}; mine.forEach(function (b) { mineIds[b.bookingID] = b; });
        var units = (all.UNIT || []).filter(function (u) { return u.ownerBuyerID === id || (u.bookingID && mineIds[u.bookingID]); });
        var withUnit = {}; units.forEach(function (u) { if (u.bookingID) withUnit[u.bookingID] = 1; });
        var active = mine.filter(function (b) { return !withUnit[b.bookingID] && b.bookingStatus !== "Cancelled" && b.bookingStatus !== "Rejected"; });
        return { mine: mine, mineIds: mineIds, units: units, active: active };
      }

      function paintFamily(g) {
        var latest = g.mine.filter(function (b) { return b.bookingStatus !== "Cancelled" && b.bookingStatus !== "Rejected"; })
          .sort(function (a, b) { return a.bookingDate < b.bookingDate ? 1 : -1; })[0];
        var regUnit = g.units.filter(function (u) { return !u.bookingID; })[0];
        var box = document.getElementById("familyBox"), html;
        if (latest) {
          var married = latest.marital_status === "Married", joint = Number(latest.is_joint_spouse) === 1;
          html = '<div class="adm-detail pf-detail">' +
            row("Marital status", latest.marital_status) +
            row("Joint purchase with spouse", married ? (joint ? "Yes" : "No") : "Not applicable") +
            (married ? row("Spouse name", latest.spouse_name) + row("Spouse MyKad", latest.spouse_ic) +
              row("Spouse phone", latest.spouse_phone) + row("Spouse income", latest.spouse_income ? URH.formatRM(latest.spouse_income) + " / month" : "") : "") +
            row("Ownership share", latest.ownership_split) +
            row("Taken from", "Booking " + latest.bookingID) + "</div>";
        } else if (regUnit) {
          var j = !!regUnit.jointOwnerName;
          html = '<div class="adm-detail pf-detail">' +
            row("Marital status", j ? "Married" : "Single") +
            row("Joint owner", j ? "Yes, with spouse" : "No, sole owner") +
            (j ? row("Spouse name", regUnit.jointOwnerName) : "") +
            row("Ownership share", j ? "50% / 50% Equal Share" : "100% Primary Buyer") +
            row("Taken from", "Ownership record " + regUnit.unitID) + "</div>";
        } else {
          html = '<div class="dash-empty pf-empty"><i class="fas fa-people-roof"></i><h3>Not filled in yet</h3><p>Your marital status and spouse details are asked when you make a booking.</p></div>';
        }
        box.innerHTML = html + (latest || regUnit ? '<p class="adm-hint pf-note"><i class="fas fa-circle-info"></i> These details are part of your booking and ownership documents. To change them, please contact the URHOME URFUTURE admin team.</p>' : "");
      }

      function docsLinks(uid) {
        var docs = URH_DB.ownershipDocs(uid);
        if (!docs.length) return "";
        return '<div class="pf-docs"><small>Proof of ownership</small><div>' + docs.map(function (d) {
          return '<a href="../' + esc(d.file) + '" target="_blank" rel="noopener" title="' + esc(d.label) + '"><i class="fas fa-file-pdf"></i> ' + esc(d.label) + "</a>";
        }).join("") + "</div></div>";
      }
      function payText(b) {
        if (!b) return "";
        return b.payment_method === "Bank Loan" ? "Bank loan" + (b.preferred_bank ? " · " + b.preferred_bank : "") + (b.loan_tenure ? " · " + b.loan_tenure + " years" : "") : (b.payment_method || "");
      }

      function paintHomes(g) {
        var me = current(), myName = fullName(me);
        var cards = g.units.map(function (u) {
          var b = u.bookingID ? g.mineIds[u.bookingID] : null;
          var spouse = u.jointOwnerName || (b && Number(b.is_joint_spouse) === 1 ? b.spouse_name : "");
          return '<article class="pf-home">' +
            '<header><div><h3>' + esc(propName(u.propertyID)) + '</h3><small>Unit ' + esc(u.unitID) + " · " + esc(u.unitType || "") + "</small></div>" +
              statusTag("Owner", "urh-status--completed") + "</header>" +
            '<div class="adm-detail pf-detail">' +
              row("Unit ID", u.unitID) + row("Unit type", u.unitType) +
              row("Price (incl. SST)", u.unitPrice ? URH.formatRM(u.unitPrice) : (b ? URH.formatRM(URH_DB.priceBreakdown(b).base) : "")) +
              row(b ? "Booked on" : "Owned since", b ? URH.formatDate(b.bookingDate) : (u.purchaseYear || "2026")) +
              row("Registered owner", u.ownerName || myName) +
              row("Ownership", spouse ? "Joint, with spouse" : "Sole owner") +
              (spouse ? row("Joint owner (spouse)", spouse) : "") +
              row("Ownership share", b ? b.ownership_split : (spouse ? "50% / 50% Equal Share" : "100% Primary Buyer")) +
              (b ? row("Payment", payText(b)) + row("Key handover", b.handover_status) : "") +
            "</div>" + docsLinks(u.unitID) +
            (b ? '<div class="pf-actions"><a class="urh-btn urh-btn--ghost urh-btn--sm" href="my-bookings.php?id=' + encodeURIComponent(b.bookingID) + '">View booking ' + esc(b.bookingID) + ' <i class="fas fa-arrow-right"></i></a></div>' : "") +
          "</article>";
        }).concat(g.active.map(function (b) {
          var joint = Number(b.is_joint_spouse) === 1;
          return '<article class="pf-home is-progress">' +
            '<header><div><h3>' + esc(propName(b.propertyID)) + '</h3><small>Booking ' + esc(b.bookingID) + " · " + esc(b.selectedLotSize || "") + "</small></div>" +
              statusTag(b.bookingStatus, URH.statusClass(b.bookingStatus).replace(/^urh-status\s*/, "")) + "</header>" +
            '<div class="adm-detail pf-detail">' +
              row("Lot size / type", b.selectedLotSize) + row("Design", b.selectedDesign) +
              row("Price (incl. SST)", URH.formatRM(URH_DB.priceBreakdown(b).base)) + row("Booked on", URH.formatDate(b.bookingDate)) +
              row("Applicant", myName) + row("Ownership", joint ? "Joint, with spouse" : "Sole owner") +
              (joint ? row("Joint owner (spouse)", b.spouse_name) : "") +
              row("Ownership share", b.ownership_split) + row("Payment", payText(b)) +
              row("Unit", "Given when the booking is confirmed") +
            "</div>" +
            '<div class="pf-actions"><a class="urh-btn urh-btn--sm" href="my-bookings.php?id=' + encodeURIComponent(b.bookingID) + '">Follow this booking <i class="fas fa-arrow-right"></i></a></div>' +
          "</article>";
        }));
        document.getElementById("homesSub").textContent = g.units.length + " home" + (g.units.length === 1 ? "" : "s") + " owned · " + g.active.length + " booking" + (g.active.length === 1 ? "" : "s") + " in progress";
        document.getElementById("homesBox").innerHTML = cards.length ? cards.join("") :
          '<div class="dash-empty pf-empty"><i class="fas fa-house-circle-check"></i><h3>No home yet</h3><p>Once you book or own a home, its unit, owners and documents show here.</p><a class="urh-btn urh-btn--sm" href="../homes.php"><i class="fas fa-magnifying-glass"></i> Browse homes</a></div>';
        document.getElementById("pcHomes").textContent = g.units.length;
      }
      function paintProperty() { var g = gather(); paintFamily(g); paintHomes(g); }

      fill();
      paintCard();
      paintProperty();
      window.addEventListener("storage", function () { paintProperty(); });
    });
  </script>
</body>
</html>

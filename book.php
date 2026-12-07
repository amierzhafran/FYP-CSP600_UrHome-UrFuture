<?php
require_once __DIR__ . '/includes/session.php';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <?php urh_session_script(); ?>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Book Now | URHOME URFUTURE</title>
  <meta name="description" content="Log in or register, then confirm your URHOME URFUTURE booking.">
  <link rel="icon" type="image/png" href="assets/logo/LOGO LATEST.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <link rel="stylesheet" href="<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="<?= urh_v('assets/css/urhome-ui.css') ?>">
</head>
<body class="urhome-brand urh-app-page">

  <!-- Main Navigation Header (same as your existing pages) -->
  <header id="mainNav" class="nav">
    <div class="mobile-nav">
      <nav class="mobile-nav-bar">
        <div class="nav-logo">
          <a href="index.php" class="logo-link">
            <img src="assets/logo/LOGO LATEST.png" alt="URHOME URFUTURE logo">
            <span class="brand-title">URHOME URFUTURE</span>
          </a>
        </div>
        <button class="hamburger" id="hamburgerBtn" aria-label="Toggle navigation menu">
          <span class="line"></span><span class="line"></span><span class="line"></span>
        </button>
      </nav>
      <div class="nav-overlay" id="navOverlay"></div>
      <aside class="side-nav" id="sideNav" aria-hidden="true">
        <div class="side-nav-header">
          <div class="side-nav-logo"><a href="index.php"><img src="assets/logo/LOGO LATEST.png" alt="URHOME URFUTURE logo"><span class="brand-title">URHOME URFUTURE</span></a></div>
          <button class="side-nav-close" id="sideNavCloseBtn" aria-label="Close menu"><i class="fas fa-times"></i></button>
        </div>
        <div class="side-nav-content">
          <ul class="side-nav-menu">
            <li><a href="homes.php" class="side-link"><i class="fas fa-home"></i> <span>Our Homes</span></a></li>
            <li><a href="story.php" class="side-link"><i class="fas fa-heart"></i> <span>About Us</span></a></li>
          </ul>
          <div class="side-nav-footer">
            <p class="brand-subtext">URHOME URFUTURE</p>
          </div>
        </div>
      </aside>
    </div>
    <div class="desktop-nav">
      <div class="nav-wrapper" id="desktopNavWrapper">
        <a href="index.php" class="nav-brand">
          <div class="logo"><img src="assets/logo/LOGO LATEST.png" alt="URHOME URFUTURE logo"><span class="brand-title">URHOME URFUTURE</span></div>
        </a>
        <nav class="nav-content">
          <a href="homes.php" class="nav-button"><span>Our Homes</span></a>
          <a href="story.php" class="nav-button"><span>About Us</span></a>
          <div class="nav-auth-actions">
            <a href="login.php" class="nav-auth-btn nav-auth-login">Log in</a>
            <a href="signup.php" class="nav-auth-btn nav-auth-signup">Sign up</a>
          </div>
        </nav>
      </div>
    </div>
  </header>

    <main class="urh-main">
    <div class="urh-container">

      <nav class="urh-crumbs" aria-label="Breadcrumb">
        <a href="index.php">Home</a><i class="fas fa-chevron-right"></i>
        <a href="existing-homes.php">Existing Homes</a><i class="fas fa-chevron-right"></i>
        <a href="#" id="crumbProp">Property</a><i class="fas fa-chevron-right"></i>
        <span aria-current="page">Book Now</span>
      </nav>

      <span class="urh-eyebrow">Book Now</span>
      <h1 class="urh-title" id="bookHeading">Book your home</h1>

      <ol class="urh-steps" aria-label="Booking steps" id="steps" style="list-style:none;padding:0">
        <li class="urh-step" data-step="1"><b>1</b>Your account</li>
        <li class="urh-step" data-step="2"><b>2</b>Booking details</li>
        <li class="urh-step" data-step="3"><b>3</b>Confirmed</li>
      </ol>

      <div class="urh-book-layout">
        <section class="urh-card" id="stage" aria-live="polite"></section>

        <aside class="urh-card urh-summary" aria-labelledby="sumName">
          <div class="urh-summary-media" id="sumMedia"></div>
          <div class="urh-summary-body">
            <span id="sumStatus"></span>
            <h3 id="sumName" style="margin-top:8px">Property</h3>
            <p class="urh-prop-loc"><i class="fas fa-location-dot"></i><span id="sumLoc"></span></p>
            <div class="urh-summary-row"><span id="sumPriceLabel">Price</span><strong id="sumPrice"></strong></div>
            <div class="urh-summary-row"><span>Type</span><strong id="sumLot">-</strong></div>
            <div class="urh-summary-row"><span>Design</span><strong id="sumDesign">-</strong></div>
            <div class="urh-summary-row"><span>Booking date</span><strong id="sumDate"></strong></div>
            <p class="urh-sst-note" style="margin-top:10px"><i class="fas fa-receipt" aria-hidden="true"></i> All prices include SST.</p>
          </div>
        </aside>
      </div>

    </div>
  </main>

  <!-- Replaced by the shared footer in app.js -->
  <footer class="footer"></footer>

  <script src="<?= urh_v('assets/app.js') ?>"></script>
  <script src="<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="<?= urh_v('assets/js/property-content.js') ?>"></script>
  <script src="<?= urh_v('assets/js/booking-docs.js') ?>"></script>
  <script src="<?= urh_v('assets/js/urhome-session.js') ?>"></script>
  <script>
    document.addEventListener("urh:ready", function () {
      "use strict";
      var esc = URH.escape;
      var params = new URLSearchParams(location.search);
      var p = URH_DB.getProperty(params.get("id") || "");
      if (!p) { location.href = "existing-homes.php"; return; }
      var c = URH_PROPERTY.get(p);
      var stage = document.getElementById("stage");
      var today = new Date();
      var todayISO = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
      var EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      var openLots = (p.propertyLotSizeOption || []).filter(function (s) { return URH_DB.unitsLeft(p, s) > 0; });
      var chosen = { lot: openLots.indexOf(params.get("lot")) !== -1 ? params.get("lot") : (openLots[0] || ""), design: "" };
      chosen.design = "Standard Layout - " + chosen.lot;
      var pricing = URH_DB.pricing(p);
      var fromFloorly = false;   // existing homes keep the developer's design; Floorly designs are separate

      document.title = "Book " + p.propertyName + " | URHOME URFUTURE";
      document.getElementById("bookHeading").textContent = "Book " + p.propertyName;
      document.getElementById("crumbProp").textContent = p.propertyName;
      document.getElementById("crumbProp").href = "property.php?id=" + encodeURIComponent(p.propertyID);

      /* ------------------------------------------------ summary card */
      document.getElementById("sumName").textContent = p.propertyName;
      document.getElementById("sumLoc").textContent = p.propertyLocation;

      document.getElementById("sumDate").textContent = URH.formatDate(todayISO);
      document.getElementById("sumStatus").innerHTML = URH_PROPERTY.statusChips(p);
      document.getElementById("sumMedia").innerHTML = '<div class="urh-ph-tile urh-ph-tile--dark">' + (p.uiLogo ? '<img src="' + esc(URH_PROPERTY.tileLogo(p)) + '" alt="">' : "") + "</div>";
      URH_PROPERTY.resolveImages(p, "", 0).then(function (imgs) {
        if (imgs.cover) document.getElementById("sumMedia").innerHTML = '<img src="' + esc(imgs.cover) + '" alt="' + esc(p.propertyName) + '">';
      });
      function paintSummary() {
        document.getElementById("sumLot").textContent = chosen.lot || "-";
        var pf = URH_DB.priceFor(p, chosen.lot);
        document.getElementById("sumPriceLabel").textContent = pf.label ? pf.label + " price" : "Price";
        document.getElementById("sumPrice").textContent = URH.formatRM(pf.price);
        document.getElementById("sumDesign").textContent = chosen.design || "-";
      }
      paintSummary();

      function setStep(n) {
        document.querySelectorAll("#steps .urh-step").forEach(function (s) {
          var k = Number(s.getAttribute("data-step"));
          s.classList.toggle("is-active", k === n);
          s.classList.toggle("is-done", k < n);
          if (k === n) s.setAttribute("aria-current", "step"); else s.removeAttribute("aria-current");
        });
      }

      /* ------------------------------------------------ field helpers */
      function field(id, label, html, full, required) {
        return '<div class="urh-field' + (full ? " is-full" : "") + '"><label for="' + id + '">' + esc(label) + (required === false ? "" : ' <span class="req">*</span>') + "</label>" + html + "</div>";
      }
      function input(id, type, value, extra) {
        return '<input class="urh-input" id="' + id + '" type="' + (type || "text") + '" value="' + esc(value || "") + '"' + (extra || "") + ">";
      }
      function err(el, msg) {
        el.classList.add("is-invalid");
        var f = el.closest(".urh-field");
        if (f && !f.querySelector(".urh-ferror")) {
          var s = document.createElement("span");
          s.className = "urh-ferror";
          s.textContent = msg;
          f.appendChild(s);
        }
        return false;
      }
      function clearErr(root) {
        root.querySelectorAll(".is-invalid").forEach(function (e) { e.classList.remove("is-invalid"); });
        root.querySelectorAll(".urh-ferror").forEach(function (e) { e.remove(); });
        var m = root.querySelector(".urh-form-msg.is-error");
        if (m) m.remove();
      }
      function formMsg(root, text) {
        var m = document.createElement("div");
        m.className = "urh-form-msg is-error";
        m.setAttribute("role", "alert");
        m.textContent = text;
        root.insertBefore(m, root.firstChild);
      }
      function emailTaken(email) {
        return URH_API.emailTaken(email);   // any buyer, admin or designer already using this address
      }

      /* Shared validation for BUYER profile fields; returns data or null */
      function readBuyerFields(root, keys) {
        var ok = true, data = {};
        var v = function (id) { var el = root.querySelector("#" + id); return el ? el.value.trim() : null; };
        var el = function (id) { return root.querySelector("#" + id); };
        if (keys.indexOf("buyerFName") !== -1) { if (!v("bFName")) ok = err(el("bFName"), "Enter your first name."); data.buyerFName = v("bFName"); }
        if (keys.indexOf("buyerLName") !== -1) { if (!v("bLName")) ok = err(el("bLName"), "Enter your last name."); data.buyerLName = v("bLName"); }
        if (keys.indexOf("buyerICNumber") !== -1) {
          if (!/^\d{6}-\d{2}-\d{4}$/.test(v("bIC"))) ok = err(el("bIC"), "Use the MyKad format 000000-00-0000.");
          data.buyerICNumber = v("bIC");
        }
        if (keys.indexOf("buyerGender") !== -1) { if (!v("bGender")) ok = err(el("bGender"), "Select your gender."); data.buyerGender = v("bGender"); }
        if (keys.indexOf("buyerPhoneNumber") !== -1) {
          if (!/^[0-9+\-\s]{9,15}$/.test(v("bPhone"))) ok = err(el("bPhone"), "Enter a valid phone number.");
          data.buyerPhoneNumber = v("bPhone");
        }
        if (keys.indexOf("buyerAddress") !== -1) { if (v("bAddress").length < 10) ok = err(el("bAddress"), "Enter your full address."); data.buyerAddress = v("bAddress"); }
        if (keys.indexOf("buyerSalary") !== -1) {
          var sal = Number(v("bSalary"));
          if (!v("bSalary") || isNaN(sal) || sal <= 0) ok = err(el("bSalary"), "Enter your monthly salary in RM.");
          data.buyerSalary = sal;
        }
        return ok ? data : null;
      }

      function buyerFieldsHtml(keys, b) {
        b = b || {};
        var map = {
          buyerFName: field("bFName", "First name", input("bFName", "text", b.buyerFName, ' autocomplete="given-name"')),
          buyerLName: field("bLName", "Last name", input("bLName", "text", b.buyerLName, ' autocomplete="family-name"')),
          buyerICNumber: field("bIC", "IC number (MyKad)", input("bIC", "text", b.buyerICNumber, ' placeholder="000000-00-0000" inputmode="numeric"')),
          buyerGender: field("bGender", "Gender", '<select class="urh-select" id="bGender"><option value="">Select</option>' +
            ["Female", "Male"].map(function (g) { return "<option" + (b.buyerGender === g ? " selected" : "") + ">" + g + "</option>"; }).join("") + "</select>"),
          buyerPhoneNumber: field("bPhone", "Phone number", input("bPhone", "tel", b.buyerPhoneNumber, ' placeholder="012-345 6789" autocomplete="tel"')),
          buyerSalary: field("bSalary", "Monthly salary (RM)", input("bSalary", "number", b.buyerSalary || "", ' min="0" step="100" inputmode="numeric"')),
          buyerAddress: field("bAddress", "Home address", '<textarea class="urh-textarea" id="bAddress" rows="2" autocomplete="street-address">' + esc(b.buyerAddress || "") + "</textarea>", true)
        };
        return keys.map(function (k) { return map[k]; }).join("");
      }

      var PROFILE_KEYS = ["buyerFName", "buyerLName", "buyerICNumber", "buyerGender", "buyerPhoneNumber", "buyerSalary", "buyerAddress"];

      /* ================================================ STEP 1: login / register */
      function renderAuth(tab) {
        setStep(1);
        tab = tab || "login";
        stage.innerHTML =
          '<h2 class="urh-subtitle" style="margin-bottom:6px">Log in or create an account</h2>' +
          '<p style="color:var(--urh-muted);margin-bottom:18px">You need a buyer account to book. Your details are saved so you can follow your booking status.</p>' +
          '<div class="urh-auth-tabs" role="tablist">' +
            '<button type="button" role="tab" class="urh-auth-tab' + (tab === "login" ? " is-active" : "") + '" data-tab="login" aria-selected="' + (tab === "login") + '">Log in</button>' +
            '<button type="button" role="tab" class="urh-auth-tab' + (tab === "register" ? " is-active" : "") + '" data-tab="register" aria-selected="' + (tab === "register") + '">Register</button>' +
          "</div>" +
          '<div id="authBody"></div>';
        stage.querySelectorAll("[data-tab]").forEach(function (b) {
          b.addEventListener("click", function () { renderAuth(b.getAttribute("data-tab")); });
        });
        var body = document.getElementById("authBody");

        if (tab === "login") {
          body.innerHTML =
            '<form id="loginForm" novalidate><div class="urh-form-grid">' +
              field("lEmail", "Email", input("lEmail", "email", "", ' autocomplete="email"'), true) +
              field("lPass", "Password", input("lPass", "password", "", ' autocomplete="current-password"'), true) +
            "</div>" +
            '<div class="urh-form-actions"><button type="button" class="urh-btn urh-btn--ghost" data-go-register>New here? Register</button>' +
            '<button type="submit" class="urh-btn"><i class="fas fa-right-to-bracket"></i> Log in and continue</button></div></form>';
          body.querySelector("[data-go-register]").addEventListener("click", function () { renderAuth("register"); });
          var lf = document.getElementById("loginForm");
          lf.addEventListener("submit", function (e) {
            e.preventDefault();
            clearErr(lf);
            var em = lf.querySelector("#lEmail"), pw = lf.querySelector("#lPass");
            if (!EMAIL_RX.test(em.value.trim())) return err(em, "Enter a valid email address.");
            if (!pw.value) return err(pw, "Enter your password.");
            if (URH_DB.findAdminByEmail(em.value)) return formMsg(lf, "Admin accounts can't make bookings. Use View as Buyer in the Admin Dashboard to test this flow.");
            var b = URH_DB.findBuyerByEmail(em.value);
            if (!b) return formMsg(lf, "No account found for this email. Choose Register to create one.");
            if (!URH_API.login("buyer", b.buyerID, pw.value)) return err(pw, "Incorrect password.");
            URH.login("buyer", b.buyerID);
            refreshNav();
            renderBooking();
          });
        } else {
          body.innerHTML =
            '<form id="regForm" novalidate>' +
              '<p class="urh-section-title">Personal details</p>' +
              '<div class="urh-form-grid">' + buyerFieldsHtml(PROFILE_KEYS, {}) + "</div>" +
              '<p class="urh-section-title" style="margin-top:22px">Login details</p>' +
              '<div class="urh-form-grid">' +
                field("bEmail", "Email", input("bEmail", "email", "", ' autocomplete="email"'), true) +
                field("bPass", "Password", input("bPass", "password", "", ' autocomplete="new-password" placeholder="At least 8 characters"')) +
                field("bPass2", "Confirm password", input("bPass2", "password", "", ' autocomplete="new-password"')) +
              "</div>" +
              '<div class="urh-form-actions"><button type="button" class="urh-btn urh-btn--ghost" data-go-login>I have an account</button>' +
              '<button type="submit" class="urh-btn"><i class="fas fa-user-plus"></i> Create account and continue</button></div>' +
            "</form>";
          body.querySelector("[data-go-login]").addEventListener("click", function () { renderAuth("login"); });
          var rf = document.getElementById("regForm");
          rf.addEventListener("submit", function (e) {
            e.preventDefault();
            clearErr(rf);
            var data = readBuyerFields(rf, PROFILE_KEYS);
            var em = rf.querySelector("#bEmail"), p1 = rf.querySelector("#bPass"), p2 = rf.querySelector("#bPass2");
            var ok = !!data;
            if (!EMAIL_RX.test(em.value.trim())) ok = err(em, "Enter a valid email address.");
            else if (emailTaken(em.value)) ok = err(em, "This email has been taken. Choose Log in, or use a different email.");
            if (p1.value.length < 8 || !/[A-Za-z]/.test(p1.value) || !/\d/.test(p1.value)) ok = err(p1, "Use 8+ characters with letters and numbers.");
            if (p2.value !== p1.value) ok = err(p2, "The passwords don't match.");
            if (!ok) {
              var first = rf.querySelector(".is-invalid");
              if (first) first.focus();
              return;
            }
            data.buyerEmail = em.value.trim();
            data.buyerPassword = p1.value;
            var b = URH_DB.addBuyer(data);
            URH_API.login("buyer", b.buyerID, p1.value);   // start the PHP session
            URH.login("buyer", b.buyerID);
            refreshNav();
            renderBooking();
          });
        }
        var firstInput = stage.querySelector("input, select");
        if (firstInput) firstInput.focus();
      }

      function refreshNav() {
        // Re-draw the nav buttons now that the buyer is signed in
        document.querySelectorAll(".nav-auth-actions").forEach(function (box) {
          box.innerHTML =
            '<a href="make-booking.php" class="nav-auth-btn nav-auth-login"><i class="fas fa-calendar-check"></i>&nbsp; Make a Booking</a>' +
            '<a href="user/dashboard.php" class="nav-auth-btn nav-auth-signup"><i class="far fa-user"></i>&nbsp; My Account</a>';
        });
      }

      /* ================================================ STEP 2: booking form */
      function renderBooking() {
        setStep(2);
        var b = URH.currentBuyer();
        var preview = URH.isPreview();
        var missing = PROFILE_KEYS.filter(function (k) { return b[k] === "" || b[k] == null || b[k] === 0; });
        var existing = URH_DB.bookingsForBuyer(b.buyerID).filter(function (x) {
          return x.propertyID === p.propertyID && (x.bookingStatus === "Pending" || x.bookingStatus === "Action Required" || x.bookingStatus === "Approved");
        })[0];

        var floorlyName = "";
        try {
          var last = localStorage.getItem("floorly:last-project");
          var proj = last ? JSON.parse(localStorage.getItem("floorly:project:" + last) || "null") : null;
          floorlyName = proj && proj.name ? proj.name : "";
        } catch (e) { floorlyName = ""; }

        var show = [
          ["Name", ((b.buyerFName || "") + " " + (b.buyerLName || "")).trim()],
          ["Email", b.buyerEmail],
          ["IC number", b.buyerICNumber],
          ["Gender", b.buyerGender],
          ["Phone", b.buyerPhoneNumber],
          ["Monthly salary", b.buyerSalary ? URH.formatRM(b.buyerSalary) : ""],
          ["Address", b.buyerAddress]
        ];

        /* ---- applicant, payment and document sections ---- */
        var OPT = URH_DB.BOOKING_OPTIONS;
        function pills(name, options, labelId) {
          return '<div class="urh-pills" role="radiogroup" id="' + name + 'Group" aria-labelledby="' + labelId + '">' + options.map(function (o) {
            return '<label class="urh-pill"><input type="radio" name="' + name + '" value="' + esc(o) + '"><span>' + esc(o) + "</span></label>";
          }).join("") + "</div>";
        }
        function selectHtml(id, options, placeholder, fmt) {
          return '<select class="urh-select" id="' + id + '"><option value="">' + esc(placeholder) + "</option>" + options.map(function (o) {
            return '<option value="' + esc(o) + '">' + esc(fmt ? fmt(o) : o) + "</option>";
          }).join("") + "</select>";
        }
        var applicantHtml =
          '<p class="urh-section-title" style="margin-top:26px">Applicant details</p>' +
          '<div class="urh-form-grid">' +
            '<div class="urh-field is-full"><span class="urh-flabel" id="maritalLabel">Marital status <span class="req">*</span></span>' + pills("marital", OPT.marital, "maritalLabel") + "</div>" +
            '<div class="urh-subblock" id="jointBlock" hidden>' +
              '<div class="urh-field"><span class="urh-subblock-title" id="jointLabel"><i class="fas fa-people-roof" aria-hidden="true"></i> Include Spouse as Joint Applicant / Co-Owner? <span class="req">*</span></span>' +
                '<span class="urh-fhint">Choose Yes if your spouse will own this home with you or share the loan.</span>' +
                pills("joint", ["Yes", "No"], "jointLabel") + "</div>" +
              '<div class="urh-form-grid" id="spouseBlock" hidden>' +
                field("spName", "Spouse full name", input("spName", "text", "", ' autocomplete="off" placeholder="As shown on MyKad"')) +
                field("spIC", "Spouse MyKad No.", input("spIC", "text", "", ' placeholder="000000-00-0000" inputmode="numeric" maxlength="14"')) +
                field("spPhone", "Spouse phone", input("spPhone", "tel", "", ' placeholder="012-345 6789"')) +
                field("spIncome", "Spouse monthly income (RM)", input("spIncome", "number", "", ' min="0" step="100" inputmode="numeric" placeholder="e.g. 3500"')) +
                field("spSplit", "Ownership share split (you / spouse)", selectHtml("spSplit", OPT.splits, "Select a split"), true) +
              "</div>" +
            "</div>" +
          "</div>";
        var paymentHtml =
          '<p class="urh-section-title" style="margin-top:26px">Payment</p>' +
          '<div class="urh-form-grid">' +
            '<div class="urh-field is-full"><span class="urh-flabel" id="payLabel">Payment method <span class="req">*</span></span>' + pills("pay", OPT.payment, "payLabel") + "</div>" +
            '<div class="urh-subblock" id="loanBlock" hidden>' +
              '<span class="urh-subblock-title"><i class="fas fa-building-columns" aria-hidden="true"></i> Loan details</span>' +
              '<div class="urh-form-grid">' +
                field("loanBank", "Preferred bank", selectHtml("loanBank", OPT.banks, "Select a bank")) +
                field("loanTenure", "Loan tenure", selectHtml("loanTenure", OPT.tenures, "Select years", function (y) { return y + " years"; })) +
              "</div>" +
            "</div>" +
          "</div>";
        var docsHtml =
          '<p class="urh-section-title" style="margin-top:26px">Documents</p>' +
          '<p class="urh-doc-rules"><i class="fas fa-circle-info" aria-hidden="true"></i> PDF, JPG or PNG, up to 5 MB each. Only the documents you need are shown, based on your answers above.</p>' +
          '<div class="urh-docs" id="docSlots">' + URH_DB.DOC_TYPES.map(function (d) { return URH_DOCS.slotHtml(d.key); }).join("") + "</div>";

        stage.innerHTML =
          (preview ? '<div class="urh-form-msg is-info"><i class="fas fa-eye"></i> Admin preview: this form works, but the booking will not be saved.</div>' : "") +
          (existing ? '<div class="urh-form-msg is-info">You already have booking <strong>' + esc(existing.bookingID) + "</strong> for " + esc(p.propertyName) +
            " (" + esc(existing.bookingStatus) + '). You can follow it in <a href="user/my-bookings.php" style="text-decoration:underline">My Account</a>.</div>' : "") +
          '<h2 class="urh-subtitle" style="margin-bottom:16px">Booking details</h2>' +
          '<form id="bookingForm" novalidate>' +
            '<p class="urh-section-title">Your details</p>' +
            '<div class="urh-buyer-box"><dl class="urh-dl">' + show.map(function (s) {
              var empty = !s[1];
              return "<div><dt>" + esc(s[0]) + '</dt><dd class="' + (empty ? "is-empty" : "") + '">' + (empty ? "Not provided yet" : esc(s[1])) + "</dd></div>";
            }).join("") + "</dl>" +
            '<p class="urh-fhint" style="margin-top:10px">Signed in as ' + esc(b.buyerEmail) + ". Details come from your buyer account.</p></div>" +
            (missing.length ? '<p class="urh-section-title">Complete your details</p><div class="urh-form-grid" style="margin-bottom:22px">' + buyerFieldsHtml(missing, b) + "</div>" : "") +
            '<p class="urh-section-title">Your booking</p>' +
            '<div class="urh-form-grid">' +
              field("selLot", "Type", '<select class="urh-select" id="selLot">' + (p.propertyLotSizeOption || []).map(function (s) {
                var left = URH_DB.unitsLeft(p, s);
                var label = s + (left > 0 ? "" : " (sold out)");
                return '<option value="' + esc(s) + '"' + (s === chosen.lot ? " selected" : "") + (left > 0 ? "" : " disabled") + ">" + esc(label) + "</option>"; }).join("") + "</select>") +
              (fromFloorly
                ? field("customName", "House design", '<input type="hidden" id="selDesign" value="__custom">' +
                    '<span class="urh-status urh-status--in-review" style="align-self:flex-start;margin-top:12px">Your Floorly design</span>', false, false)
                : field("designShow", "House design", '<input type="hidden" id="selDesign" value="__standard">' +
                    '<input class="urh-input" id="designShow" type="text" value="Standard layout (developer design)" readonly aria-readonly="true">' +
                    '<span class="urh-fhint">Existing homes come with the developer\'s design. Want your own layout? <a href="#" data-urh-link="floorly" style="color:var(--urh-maroon);font-weight:700">Design it in Floorly</a>.</span>', false, false)) +
              '<div class="urh-field is-full" id="customWrap" hidden><label for="customName">Floorly design name <span class="req">*</span></label>' +
                input("customName", "text", floorlyName, ' placeholder="e.g. My first project"') +
                '<span class="urh-fhint">Name of the plan you made in <a href="#" data-urh-link="floorly" style="color:var(--urh-maroon);font-weight:700">Floorly</a>. Our team will review it with your booking.</span></div>' +
              field("bDate", "Booking date", input("bDate", "text", URH.formatDate(todayISO), " readonly"), false, false) +
              '<div class="urh-field"><span class="urh-flabel">Booking status</span><span class="urh-status urh-status--pending" style="align-self:flex-start;margin-top:12px">Pending Admin Verification after you submit</span></div>' +
            "</div>" +
            applicantHtml + paymentHtml + docsHtml +
            '<label class="urh-check" style="margin-top:22px"><input type="checkbox" id="agree"> <span>I confirm my details and documents are correct and understand the URHOME URFUTURE team will check them before this booking is approved.</span></label>' +
            '<div class="urh-form-actions">' +
              '<a class="urh-btn urh-btn--ghost" href="property.php?id=' + encodeURIComponent(p.propertyID) + '"><i class="fas fa-arrow-left"></i> Back to property</a>' +
              '<button type="submit" class="urh-btn"' + (existing ? " disabled" : "") + '><i class="fas fa-paper-plane"></i> Confirm booking</button>' +
            "</div>" +
          "</form>";

        stage.querySelectorAll('[data-urh-link="floorly"]').forEach(function (a) { a.href = URH.floorlyUrl("index.php"); });

        var form = document.getElementById("bookingForm");
        var lotSel = form.querySelector("#selLot"), dSel = form.querySelector("#selDesign");
        var customWrap = form.querySelector("#customWrap"), customName = form.querySelector("#customName");
        function syncDesign() {
          var custom = dSel.value === "__custom";
          customWrap.hidden = !custom;
          chosen.design = custom ? "Custom Floorly Plan" + (customName.value.trim() ? " - " + customName.value.trim() : "") : "Standard Layout - " + lotSel.value;
          chosen.lot = lotSel.value;
          paintSummary();
        }
        [lotSel, dSel, customName].forEach(function (el) { el.addEventListener("input", syncDesign); });
        syncDesign();

        /* ---- show only the questions and documents that apply ---- */
        var files = {};
        function radio(name) { var r = form.querySelector('input[name="' + name + '"]:checked'); return r ? r.value : ""; }
        function app() {
          var married = radio("marital") === "Married";
          var joint = married && radio("joint") === "Yes";
          return { marital_status: radio("marital"), is_joint_spouse: joint ? 1 : 0, payment_method: radio("pay") };
        }
        function syncApp() {
          var a = app();
          form.querySelector("#jointBlock").hidden = a.marital_status !== "Married";
          form.querySelector("#spouseBlock").hidden = !a.is_joint_spouse;
          form.querySelector("#loanBlock").hidden = a.payment_method !== "Bank Loan";
          var need = URH_DB.requiredDocs(a);
          form.querySelectorAll(".urh-doc").forEach(function (slot) { slot.hidden = need.indexOf(slot.getAttribute("data-doc")) === -1; });
        }
        form.addEventListener("change", function (e) {
          if (e.target.name === "marital" || e.target.name === "joint" || e.target.name === "pay") {
            var g = e.target.closest(".urh-pills");
            if (g) { g.classList.remove("is-invalid"); var fe = g.parentNode.querySelector(".urh-ferror"); if (fe) fe.remove(); }
            syncApp();
          }
        });
        var spIC = form.querySelector("#spIC");
        spIC.addEventListener("input", function () {
          var d = spIC.value.replace(/\D/g, "").slice(0, 12);
          spIC.value = d.length > 8 ? d.slice(0, 6) + "-" + d.slice(6, 8) + "-" + d.slice(8) : (d.length > 6 ? d.slice(0, 6) + "-" + d.slice(6) : d);
        });
        URH_DOCS.bind(form.querySelector("#docSlots"), files);
        syncApp();

        form.addEventListener("submit", function (e) {
          e.preventDefault();
          clearErr(form);
          var ok = true, profile = {};
          if (missing.length) {
            profile = readBuyerFields(form, missing);
            if (!profile) ok = false;
          }
          if (dSel.value === "__custom" && !customName.value.trim()) ok = err(customName, "Enter the name of your Floorly design.");

          var a = app();
          function pillErr(name, msg) { var g = form.querySelector("#" + name + "Group"); g.classList.add("is-invalid"); ok = err(g, msg); }
          if (!a.marital_status) pillErr("marital", "Choose your marital status.");
          if (a.marital_status === "Married" && !radio("joint")) pillErr("joint", "Choose Yes or No.");
          var sp = { name: form.querySelector("#spName"), ic: form.querySelector("#spIC"), phone: form.querySelector("#spPhone"), income: form.querySelector("#spIncome"), split: form.querySelector("#spSplit") };
          if (a.is_joint_spouse) {
            if (sp.name.value.trim().length < 3) ok = err(sp.name, "Enter your spouse's full name.");
            if (!/^\d{6}-\d{2}-\d{4}$/.test(sp.ic.value.trim())) ok = err(sp.ic, "Use the MyKad format 000000-00-0000.");
            if (!/^[0-9+\-\s]{9,15}$/.test(sp.phone.value.trim())) ok = err(sp.phone, "Enter a valid phone number.");
            if (!(Number(sp.income.value) > 0)) ok = err(sp.income, "Enter your spouse's monthly income in RM.");
            if (!sp.split.value) ok = err(sp.split, "Choose how the ownership is shared.");
          }
          if (!a.payment_method) pillErr("pay", "Choose Bank Loan or Cash.");
          var bank = form.querySelector("#loanBank"), tenure = form.querySelector("#loanTenure");
          if (a.payment_method === "Bank Loan") {
            if (!bank.value) ok = err(bank, "Choose your preferred bank.");
            if (!tenure.value) ok = err(tenure, "Choose the loan tenure.");
          }
          var needDocs = URH_DB.requiredDocs(a);
          if (!URH_DOCS.requireAll(form, files, needDocs)) ok = false;

          var agree = form.querySelector("#agree");
          if (!agree.checked) { ok = false; formMsg(form, "Please tick the confirmation box to continue."); }
          if (!ok) {
            var first = form.querySelector(".is-invalid");
            if (first) first.focus();
            return;
          }

          var booking = {
            bookingID: URH_DB.nextId("BOOKINGS", "bookingID", "BK"),
            bookingDate: todayISO,
            bookingStatus: "Pending",
            selectedLotSize: lotSel.value,
            selectedDesign: chosen.design,
            buyerID: b.buyerID,
            propertyID: p.propertyID,
            uiSource: dSel.value === "__custom" ? "customize" : "existing",
            marital_status: a.marital_status,
            is_joint_spouse: a.is_joint_spouse,
            spouse_name: a.is_joint_spouse ? sp.name.value.trim() : "",
            spouse_ic: a.is_joint_spouse ? sp.ic.value.trim() : "",
            spouse_phone: a.is_joint_spouse ? sp.phone.value.trim() : "",
            spouse_income: a.is_joint_spouse ? Number(sp.income.value) : 0,
            ownership_split: a.is_joint_spouse ? sp.split.value : "100% Primary Buyer",
            payment_method: a.payment_method,
            preferred_bank: a.payment_method === "Bank Loan" ? bank.value : "",
            loan_tenure: a.payment_method === "Bank Loan" ? Number(tenure.value) : 0,
            admin_remarks: ""
          };
          booking.documents = needDocs.map(function (k) { return URH_DOCS.makeDoc(booking.bookingID, k, files[k], 1, todayISO); });

          var submitBtn = form.querySelector('button[type="submit"]');
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Uploading documents...';
          if (preview) return renderDone(booking, preview);
          var db = URH_DB.get();
          if (missing.length) Object.assign(db.BUYER.find(function (x) { return x.buyerID === b.buyerID; }), profile);
          db.BOOKINGS.push(booking);
          URH_DB.save(db);
          URH_DOCS.saveFiles(booking.bookingID, booking.documents, files).then(function () { renderDone(booking, preview); });
        });
      }

      /* ================================================ STEP 3: confirmed */
      function renderDone(bk, preview) {
        setStep(3);
        stage.innerHTML =
          '<div class="urh-success">' +
            '<div class="urh-success-icon"><i class="fas fa-check"></i></div>' +
            "<h2>" + (preview ? "Preview complete" : "Booking submitted") + "</h2>" +
            "<p>" + (preview
              ? "In preview mode nothing is saved. A real buyer would now see this booking as Pending Admin Verification in their account."
              : "Thank you! Your booking for " + esc(p.propertyName) + " and your " + (bk.documents || []).length + " document" + ((bk.documents || []).length === 1 ? "" : "s") + " have been sent. Our admin team will check them and update the status in your account.") + "</p>" +
            '<div class="urh-booking-ref"><i class="fas fa-ticket"></i> ' + esc(preview ? "Preview (not saved)" : bk.bookingID) + "</div>" +
            '<div class="urh-summary-row" style="max-width:420px;margin:14px auto 0"><span>Type</span><strong>' + esc(bk.selectedLotSize) + "</strong></div>" +
            '<div class="urh-summary-row" style="max-width:420px;margin:0 auto"><span>Price (incl. SST)</span><strong>' + esc(URH.formatRM(URH_DB.priceFor(p, bk.selectedLotSize).price)) + "</strong></div>" +
            '<div class="urh-summary-row" style="max-width:420px;margin:0 auto"><span>Design</span><strong>' + esc(bk.selectedDesign) + "</strong></div>" +
            '<div class="urh-summary-row" style="max-width:420px;margin:0 auto"><span>Payment</span><strong>' + esc(bk.payment_method + (bk.preferred_bank ? " · " + bk.preferred_bank : "")) + "</strong></div>" +
            '<div class="urh-summary-row" style="max-width:420px;margin:0 auto"><span>Status</span><strong><span class="urh-status urh-status--pending">Pending Admin Verification</span></strong></div>' +
            '<div class="urh-success-actions">' +
              '<a class="urh-btn" href="user/my-bookings.php"><i class="fas fa-list-check"></i> View my bookings</a>' +
              '<a class="urh-btn urh-btn--ghost" href="existing-homes.php"><i class="fas fa-house"></i> Browse more homes</a>' +
            "</div>" +
          "</div>";
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      /* ================================================ start */
      var s = URH.session();
      if (pricing.soldOut) {
        setStep(1);
        stage.innerHTML = '<div class="urh-empty"><i class="fas fa-circle-info"></i><h3>' + esc(p.propertyName) + " is sold out</h3>" +
          "<p>All " + pricing.total + " units have been taken, so this property can no longer be booked. Have a look at our other homes.</p>" +
          '<a class="urh-btn" href="existing-homes.php"><i class="fas fa-house"></i> Browse homes</a></div>';
      } else if (s && s.role === "admin" && !URH.isPreview()) {
        setStep(1);
        stage.innerHTML = '<div class="urh-empty"><i class="fas fa-user-shield"></i><h3>You are signed in as an admin</h3>' +
          "<p>Admins don't make bookings. Use View as Buyer to test the booking flow as a buyer.</p>" +
          '<a class="urh-btn" href="admin/preview.php"><i class="fas fa-eye"></i> View as Buyer</a></div>';
      } else if (URH.currentBuyer()) {
        renderBooking();
      } else {
        renderAuth(params.get("tab") === "register" ? "register" : "login");
      }
    });
  </script>
</body>
</html>

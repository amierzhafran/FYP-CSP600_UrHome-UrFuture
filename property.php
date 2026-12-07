<?php
require_once __DIR__ . '/includes/session.php';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <?php urh_session_script(); ?>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Property Details | URHOME URFUTURE</title>
  <meta name="description" content="Photos, unit types, prices (incl. SST), floor plans and booking for a URHOME URFUTURE property.">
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
    <div class="urh-container" id="propRoot">

      <nav class="urh-crumbs" aria-label="Breadcrumb">
        <a href="index.php">Home</a><i class="fas fa-chevron-right"></i>
        <a href="make-booking.php">Make a Booking</a><i class="fas fa-chevron-right"></i>
        <a href="existing-homes.php">Existing Homes</a><i class="fas fa-chevron-right"></i>
        <span aria-current="page" id="crumbName">Property</span>
      </nav>

      <!-- Photo collage -->
      <section class="urh-collage" id="collage" aria-label="Photos"></section>

      <!-- Title -->
      <header class="urh-prop-head">
        <div>
          <span id="statusChip"></span>
          <h1 id="propName">Property</h1>
          <p class="urh-prop-loc"><i class="fas fa-location-dot"></i><span id="propLoc"></span></p>
          <div class="urh-prop-tags" id="propTags"></div>
        </div>
        <div class="urh-prop-logo" id="propLogo" aria-hidden="true"></div>
      </header>

      <div class="urh-prop-layout">
        <div class="urh-prop-main">

          <section class="urh-card" aria-labelledby="glanceHead">
            <h2 class="urh-subtitle" id="glanceHead">Project at a Glance</h2>
            <div class="urh-glance" id="glance"></div>
          </section>

          <section class="urh-card" aria-labelledby="plansHead">
            <h2 class="urh-subtitle" id="plansHead">Floor Plans &amp; Unit Types</h2>
            <div class="urh-plan-tabs" id="planTabs" role="tablist" aria-label="Floor plans"></div>
            <button type="button" class="urh-plan-frame" id="planFrame" aria-label="Enlarge floor plan"></button>
          </section>

          <section class="urh-card" aria-labelledby="mapHead">
            <h2 class="urh-subtitle" id="mapHead">Location</h2>
            <button type="button" class="urh-plan-frame urh-map-frame" id="mapFrame" aria-label="Enlarge location map"></button>
            <p class="urh-map-caption"><i class="fas fa-location-dot"></i><span id="mapCaption"></span></p>
          </section>

          <section class="urh-card urh-about" aria-labelledby="aboutHead">
            <h2 class="urh-subtitle" id="aboutHead">About this Property</h2>
            <div id="aboutText"></div>
            <div class="urh-features" id="features"></div>
          </section>

        </div>

        <!-- Booking Action Card (no agent contacts) -->
        <aside class="urh-book-card" aria-labelledby="bookTitle">
          <div class="urh-book-top">
            <small id="bookTitle">Price (incl. SST)</small>
            <strong id="bookPrice">RM 0</strong>
            <span id="bookSub"></span>
          </div>
          <form class="urh-book-body" id="bookForm" novalidate>
            <div id="priceList"></div>
            <div>
              <div class="urh-book-label" id="lotLabel" style="margin-bottom:10px">Choose your type</div>
              <div class="urh-lots" id="lots" role="radiogroup" aria-labelledby="lotLabel"></div>
            </div>
            <div class="urh-form-msg is-info" id="bookUnavailable" hidden></div>
            <button type="submit" class="urh-btn urh-btn--lg" id="bookNow"><i class="fas fa-calendar-check"></i> Book Now</button>
            <p class="urh-book-note"><i class="fas fa-shield-heart"></i><span>Booking online is free. Our team reviews your booking and updates its status in your account. No payment is taken here.</span></p>
            <div class="urh-book-divider"></div>
            <p class="urh-book-alt"><i class="fas fa-pen-ruler" style="color:var(--urh-coral)"></i><span>This home comes with the developer's design. Want your own layout? <a href="#" id="customizeLink" data-urh-link="floorly">Design it in Floorly</a></span></p>
          </form>
        </aside>
      </div>

    </div>
  </main>

  <!-- Photo viewer -->
  <div class="urh-lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" hidden>
    <button type="button" class="urh-lb-close" aria-label="Close"><i class="fas fa-xmark"></i></button>
    <button type="button" class="urh-lb-prev" aria-label="Previous photo"><i class="fas fa-chevron-left"></i></button>
    <figure><img id="lbImg" alt=""><figcaption id="lbCap"></figcaption></figure>
    <button type="button" class="urh-lb-next" aria-label="Next photo"><i class="fas fa-chevron-right"></i></button>
  </div>

  <!-- Replaced by the shared footer in app.js -->
  <footer class="footer"></footer>

  <script src="<?= urh_v('assets/app.js') ?>"></script>
  <script src="<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="<?= urh_v('assets/js/property-content.js') ?>"></script>
  <script src="<?= urh_v('assets/js/urhome-session.js') ?>"></script>
  <script>
    document.addEventListener("urh:ready", function () {
      "use strict";
      var esc = URH.escape;
      var params = new URLSearchParams(location.search);
      var p = URH_DB.getProperty(params.get("id") || "") || URH_DB.get().PROPERTIES[0];
      if (!p) { location.href = "existing-homes.php"; return; }
      var c = URH_PROPERTY.get(p);
      var admin = URH_DB.getAdmin(p.adminID);
      var pricing = URH_DB.pricing(p);
      var available = !pricing.soldOut;
      var stage = URH_PROPERTY.stageInfo(p);
      document.title = p.propertyName + " | URHOME URFUTURE";

      /* ---------- Title block ---------- */
      document.getElementById("crumbName").textContent = p.propertyName;
      document.getElementById("propName").textContent = p.propertyName;
      document.getElementById("propLoc").textContent = p.propertyLocation;
      document.getElementById("statusChip").innerHTML = URH_PROPERTY.statusChips(p);
      document.getElementById("propTags").innerHTML = [p.propertyType, c.tenure !== "-" ? c.tenure : "", c.highlight]
        .filter(Boolean).map(function (t) { return '<span class="urh-tag">' + esc(t) + "</span>"; }).join("");
      document.getElementById("propLogo").innerHTML = p.uiLogo ? '<img src="' + esc(p.uiLogo) + '" alt="">' : '<i class="fas fa-house" style="color:var(--urh-maroon);font-size:1.6rem"></i>';

      /* ---------- Project at a Glance ---------- */
      var lots = p.propertyLotSizeOption || [];
      var rooms = c.bedrooms ? c.bedrooms + " bedrooms · " + c.bathrooms + " bathrooms" : "Refer to the floor plans";
      var glance = [
        ["fas fa-house", "Property type", p.propertyType],
        ["fas fa-file-signature", "Tenure", c.tenure],
        ["fas fa-ruler-combined", "Unit types", lots.join(", ") || "-"],
        ["fas fa-helmet-safety", "Construction stage", stage.label + " (" + stage.sub.toLowerCase() + ")"],
        ["fas fa-circle-check", "Availability", URH_PROPERTY.unitsText(p)],
        ["fas fa-tags", "Price (incl. SST)", URH_PROPERTY.priceRows(p).map(function (r) {
          return (pricing.basis === "single" ? "" : r.label + ": ") + URH.formatRM(r.price);
        }).join(" · ")],
        ["fas fa-location-dot", "Location", p.propertyLocation],
        ["fas fa-bed", "Rooms", rooms],
        ["fas fa-swatchbook", "Design", "Standard layout (designed by the developer)"],
        ["fas fa-hashtag", "Listing ID", p.propertyID],
        ["fas fa-user-shield", "Listed by", "URHOME URFUTURE" + (admin ? " (" + admin.adminName + ")" : "")]
      ];
      document.getElementById("glance").innerHTML = glance.map(function (g) {
        return '<div class="urh-glance-item"><span class="urh-glance-icon"><i class="' + g[0] + '"></i></span>' +
          "<span><small>" + esc(g[1]) + "</small><strong>" + esc(g[2]) + "</strong></span></div>";
      }).join("");

      /* ---------- About ---------- */
      document.getElementById("aboutText").innerHTML = c.description.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
      document.getElementById("features").innerHTML = c.features.map(function (f) {
        return '<span class="urh-feature"><i class="fas fa-circle-check"></i>' + esc(f) + "</span>";
      }).join("");
      document.getElementById("mapCaption").textContent = p.propertyName + ", " + p.propertyLocation;

      /* ---------- Booking Action Card ---------- */
      document.getElementById("bookTitle").textContent = pricing.basis === "stage" ? pricing.currentLabel + " price (incl. SST)"
        : (pricing.basis === "type" ? "From (incl. SST)" : "Price (incl. SST)");
      document.getElementById("bookPrice").textContent = URH.formatRM(pricing.current);
      document.getElementById("bookSub").textContent = stage.label + " · " + URH_PROPERTY.unitsText(p);
      document.getElementById("priceList").innerHTML = pricing.basis === "type"
        ? '<div class="urh-pricebox"><div class="urh-pricebox-row is-current"><span>Price<small id="typePriceNote"></small></span><strong id="typePrice"></strong></div>' +
          '<p class="urh-sst-note"><i class="fas fa-receipt" aria-hidden="true"></i> ' + URH_PROPERTY.SST_NOTE + "</p></div>"
        : URH_PROPERTY.priceListHtml(p);
      var wantLot = params.get("lot");
      var openLots = lots.filter(function (s) { return URH_DB.unitsLeft(p, s) > 0; });
      document.getElementById("lots").innerHTML = lots.map(function (s) {
        var open = available && URH_DB.unitsLeft(p, s) > 0;
        var on = open && (wantLot && openLots.indexOf(wantLot) !== -1 ? s === wantLot : s === openLots[0]);
        return '<label class="urh-lot"><input type="radio" name="lot" value="' + esc(s) + '"' + (on ? " checked" : "") + (open ? "" : " disabled") + "><span>" + esc(s) + "</span></label>";
      }).join("");
      /* The big price and the floor plan follow the chosen type */
      var planForType = function () {};
      function onTypeChange() {
        var lot = document.querySelector('input[name="lot"]:checked');
        if (!lot) return;
        if (pricing.basis === "type") {
          document.getElementById("bookTitle").textContent = lot.value + " price (incl. SST)";
          document.getElementById("bookPrice").textContent = URH.formatRM(URH_DB.priceFor(p, lot.value).price);
          document.getElementById("typePrice").textContent = URH.formatRM(URH_DB.priceFor(p, lot.value).price);
          document.getElementById("typePriceNote").textContent = lot.value;
          if (pricing.perTypeUnits) {
            var o = pricing.options.find(function (x) { return x.label === lot.value; });
            if (o) document.getElementById("bookSub").textContent = stage.label + " · " + o.available + " of " + o.units + " " + o.label + " units left";
          }
        }
        planForType(lot.value);
      }
      document.getElementById("lots").addEventListener("change", onTypeChange);
      onTypeChange();
      if (!available) {
        var msg = document.getElementById("bookUnavailable");
        msg.hidden = false;
        msg.textContent = p.propertyName + " is sold out. All " + pricing.total + " units have been taken, so it can no longer be booked.";
        document.getElementById("bookNow").disabled = true;
      }
      document.getElementById("bookForm").addEventListener("submit", function (e) {
        e.preventDefault();
        if (!available) return;
        var lot = document.querySelector('input[name="lot"]:checked');
        location.href = "book.php?id=" + encodeURIComponent(p.propertyID) + (lot ? "&lot=" + encodeURIComponent(lot.value) : "");
      });

      /* ---------- Photos, floor plans, map (folder first, then brochure, then themed tile) ---------- */
      function tile(label, dark) {
        return '<div class="urh-ph-tile' + (dark ? " urh-ph-tile--dark" : "") + '">' +
          (p.uiLogo ? '<img src="' + esc(URH_PROPERTY.tileLogo(p)) + '" alt="">' : '<i class="fas fa-image"></i>') +
          "<span>" + esc(label) + "</span></div>";
      }
      var viewer = [];   // [url, caption] list for the lightbox

      URH_PROPERTY.resolveImages(p, "", 4).then(function (imgs) {
        var slots = [imgs.cover].concat(imgs.photos);
        var photos = slots.filter(Boolean);
        viewer = photos.map(function (u, i) { return [u, p.propertyName + " · photo " + (i + 1) + " of " + photos.length]; });

        document.getElementById("collage").innerHTML = slots.map(function (u, i) {
          if (!u) return '<div class="urh-ph" aria-hidden="true">' + tile(i === 0 ? "Cover photo coming soon" : "Photo coming soon", i === 0) + "</div>";
          var idx = photos.indexOf(u);
          return '<button type="button" class="urh-ph" data-photo="' + idx + '" aria-label="Open photo ' + (idx + 1) + '">' +
            '<img src="' + esc(u) + '" alt="' + esc(p.propertyName) + " photo " + (idx + 1) + '" loading="' + (i ? "lazy" : "eager") + '"></button>';
        }).join("") + (photos.length ? '<button type="button" class="urh-collage-btn" data-photo="0"><i class="far fa-images"></i> View all photos (' + photos.length + ")</button>" : "");

        // Floor plans
        var tabs = document.getElementById("planTabs");
        var frame = document.getElementById("planFrame");
        function showPlan(i) {
          var f = imgs.floorplans[i];
          tabs.querySelectorAll(".urh-plan-tab").forEach(function (t, k) {
            t.classList.toggle("is-active", k === i);
            t.setAttribute("aria-selected", String(k === i));
          });
          frame.innerHTML = '<img src="' + esc(f[0]) + '" alt="' + esc(p.propertyName + " " + f[1]) + '">';
          frame.onclick = function () { openViewer([[f[0], p.propertyName + " · " + f[1]]], 0); };
        }
        if (imgs.floorplans.length) {
          tabs.innerHTML = imgs.floorplans.map(function (f, i) {
            return '<button type="button" role="tab" class="urh-plan-tab" data-plan="' + i + '">' + esc(f[1]) + "</button>";
          }).join("");
          tabs.addEventListener("click", function (e) {
            var t = e.target.closest("[data-plan]");
            if (t) showPlan(Number(t.getAttribute("data-plan")));
          });
          planForType = function (type) {
            var i = imgs.floorplans.findIndex(function (f) { return f[1] === type || f[1].indexOf(type + " (") === 0; });
            if (i !== -1) showPlan(i);
          };
          showPlan(0);
          onTypeChange();
        } else {
          frame.innerHTML = tile("Floor plans coming soon");
          frame.style.cursor = "default";
        }

        // Map
        var mapFrame = document.getElementById("mapFrame");
        if (imgs.map) {
          mapFrame.innerHTML = '<img src="' + esc(imgs.map) + '" alt="Location map of ' + esc(p.propertyName) + '">';
          var mapFull = (URH_PROPERTY.get(p).fallback || {}).mapFull || imgs.map;
          mapFrame.onclick = function () { openViewer([[mapFull, p.propertyName + " · location map"]], 0); };
        } else {
          mapFrame.innerHTML = tile("Location map coming soon");
          mapFrame.style.cursor = "default";
        }
      });

      /* ---------- Lightbox ---------- */
      var lb = document.getElementById("lightbox");
      var list = [], at = 0;
      function paint() {
        document.getElementById("lbImg").src = list[at][0];
        document.getElementById("lbImg").alt = list[at][1];
        document.getElementById("lbCap").textContent = list[at][1];
        lb.querySelector(".urh-lb-prev").hidden = lb.querySelector(".urh-lb-next").hidden = list.length < 2;
      }
      function openViewer(items, i) {
        if (!items.length) return;
        list = items; at = i || 0; paint();
        lb.hidden = false;
        document.body.style.overflow = "hidden";
        lb.querySelector(".urh-lb-close").focus();
      }
      function closeViewer() { lb.hidden = true; document.body.style.overflow = ""; }
      document.getElementById("collage").addEventListener("click", function (e) {
        var t = e.target.closest("[data-photo]");
        if (t) openViewer(viewer, Number(t.getAttribute("data-photo")));
      });
      lb.querySelector(".urh-lb-close").addEventListener("click", closeViewer);
      lb.querySelector(".urh-lb-prev").addEventListener("click", function () { at = (at - 1 + list.length) % list.length; paint(); });
      lb.querySelector(".urh-lb-next").addEventListener("click", function () { at = (at + 1) % list.length; paint(); });
      lb.addEventListener("click", function (e) { if (e.target === lb) closeViewer(); });
      document.addEventListener("keydown", function (e) {
        if (lb.hidden) return;
        if (e.key === "Escape") closeViewer();
        if (e.key === "ArrowRight") lb.querySelector(".urh-lb-next").click();
        if (e.key === "ArrowLeft") lb.querySelector(".urh-lb-prev").click();
      });
    });
  </script>
</body>
</html>

<?php
require_once __DIR__ . '/includes/session.php';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <?php urh_session_script(); ?>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Existing Homes | URHOME URFUTURE</title>
  <meta name="description" content="Choose an existing home to book with URHOME URFUTURE.">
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

    <main class="urh-main urh-listing">
    <div class="urh-container">

      <nav class="urh-crumbs" aria-label="Breadcrumb">
        <a href="index.php">Home</a><i class="fas fa-chevron-right"></i>
        <a href="make-booking.php">Make a Booking</a><i class="fas fa-chevron-right"></i>
        <span aria-current="page">Existing Homes</span>
      </nav>

      <header class="urh-listing-head">
        <div>
          <span class="urh-eyebrow">Existing Home</span>
          <h1 class="urh-title">Choose your home</h1>
          <p class="urh-lead">Browse our developments, from homes still under construction to completed ones. Open a home to see its photos, prices, floor plans and units left, then book it online.</p>
        </div>
        <a href="make-booking.php" class="urh-btn urh-btn--ghost"><i class="fas fa-arrow-left"></i> Back to options</a>
      </header>

      <div class="home-filter-bar" aria-label="Filter homes">
        <div class="home-filter" data-filter-group="status">
          <button class="home-filter-toggle" type="button" aria-expanded="false" aria-haspopup="true">
            <span>Status</span><i class="fas fa-caret-down" aria-hidden="true"></i>
          </button>
          <div class="home-filter-menu" role="group" aria-label="Filter by status" hidden>
            <button type="button" class="home-filter-option is-selected" data-value="all">All</button>
            <button type="button" class="home-filter-option" data-value="development">In Development</button>
            <button type="button" class="home-filter-option" data-value="completed">Completed</button>
            <button type="button" class="home-filter-option" data-value="sold-out">Sold Out</button>
          </div>
        </div>
        <div class="home-filter" data-filter-group="location">
          <button class="home-filter-toggle" type="button" aria-expanded="false" aria-haspopup="true">
            <span>Location</span><i class="fas fa-caret-down" aria-hidden="true"></i>
          </button>
          <div class="home-filter-menu" role="group" aria-label="Filter by location" id="locationMenu" hidden>
            <button type="button" class="home-filter-option is-selected" data-value="all">All</button>
          </div>
        </div>
      </div>

      <p class="urh-sst-banner"><i class="fas fa-receipt" aria-hidden="true"></i> All prices include SST.</p>
      <div class="home-project-grid" id="existingGrid"></div>
      <p class="home-filter-empty" hidden>No homes match these filters.</p>

    </div>
  </main>

  <!-- Replaced by the shared footer in app.js -->
  <footer class="footer"></footer>

  <script src="<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="<?= urh_v('assets/js/property-content.js') ?>"></script>
  <script>
    /* Cards are drawn BEFORE app.js runs, so your existing Our Homes filter code works on them. */
    (function () {
      "use strict";
      var esc = function (v) {
        return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      };
      var slug = function (v) { return String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); };
      var rm = function (n) { return "RM " + Number(n || 0).toLocaleString("en-MY"); };
      var props = URH_DB.get().PROPERTIES;

      // Location filter options from the listings
      var seen = {};
      document.getElementById("locationMenu").insertAdjacentHTML("beforeend", props.map(function (p) {
        var key = slug(p.propertyLocation);
        if (seen[key]) return "";
        seen[key] = true;
        return '<button type="button" class="home-filter-option" data-value="' + key + '">' + esc(p.propertyLocation) + "</button>";
      }).join(""));

      document.getElementById("existingGrid").innerHTML = props.map(function (p) {
        var c = URH_PROPERTY.get(p);
        var logo = p.uiLogo ? '<div class="home-project-logo"><img src="' + esc(p.uiLogo) + '" alt="' + esc(p.propertyName) + '"></div>' : "";
        return '<article class="home-project-card" data-status="' + URH_PROPERTY.statusKey(p) + '" data-location="' + slug(p.propertyLocation) + '" data-id="' + esc(p.propertyID) + '">' +
          '<div class="home-project-media">' +
            '<div class="urh-ph-tile urh-ph-tile--dark home-project-image" data-cover="' + esc(p.propertyID) + '">' +
              (p.uiLogo ? '<img src="' + esc(URH_PROPERTY.tileLogo(p)) + '" alt="">' : '<i class="fas fa-house"></i>') + "</div>" +
            logo +
          "</div>" +
          '<div class="home-project-copy">' +
            '<div class="home-project-info">' +
              "<h2>" + esc(p.propertyName) + "</h2>" +
              '<p class="home-project-location">' + esc(p.propertyLocation) + "</p>" +
              '<p class="home-project-type">' + esc(p.propertyType) + "</p>" +
              '<p class="home-project-detail">Tenure: ' + esc(c.tenure) + "</p>" +
              URH_PROPERTY.cardPriceHtml(p) +
            "</div>" +
            '<a class="home-project-button" href="property.php?id=' + encodeURIComponent(p.propertyID) + '">View Details</a>' +
          "</div>" +
        "</article>";
      }).join("");

      // Swap in each cover photo (folder first, then your brochure image)
      props.forEach(function (p) {
        URH_PROPERTY.resolveImages(p, "", 0).then(function (imgs) {
          if (!imgs.cover) return;
          var slot = document.querySelector('[data-cover="' + p.propertyID + '"]');
          if (!slot) return;
          var img = document.createElement("img");
          img.className = "home-project-image";
          img.src = imgs.cover;
          img.alt = p.propertyName + " in " + p.propertyLocation;
          slot.replaceWith(img);
        });
      });
    })();
  </script>
  <script src="<?= urh_v('assets/app.js') ?>"></script>
  <script src="<?= urh_v('assets/js/urhome-session.js') ?>"></script>
</body>
</html>

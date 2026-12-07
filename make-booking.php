<?php
require_once __DIR__ . '/includes/session.php';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <?php urh_session_script(); ?>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Make a Booking | URHOME URFUTURE</title>
  <meta name="description" content="Choose how to book your future home: an existing home or a customized home.">
  <link rel="icon" type="image/png" href="assets/logo/LOGO LATEST.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <!-- Extra-wide heavy type used only on the two choice cards (matches the mockup) -->
  <link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,800;125,900&display=swap" rel="stylesheet">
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

  <main class="urh-main urh-choice-page">
    <div class="urh-container">

      <header class="urh-choice-head">
        <span class="urh-eyebrow">Make a Booking</span>
        <h1 class="urh-title" id="choiceTitle">How would you like to start?</h1>
        <p class="urh-lead">Book a finished home from our developments, or design your own home layout before you book.</p>
      </header>

      <div class="urh-choice-grid">
        <div class="urh-choice-item">
          <a href="existing-homes.php" class="urh-choice-card urh-choice-card--left" id="choiceExisting"
             aria-describedby="captionExisting">
            Existing<br>Home
          </a>
          <p class="urh-choice-caption" id="captionExisting">
            <strong><i class="fas fa-house"></i> Ready-built homes</strong>
            Browse our 8 developments, see photos and floor plans, choose your lot size and book.
          </p>
        </div>

        <div class="urh-choice-item">
          <!-- href is rebuilt by urhome-session.js (FLOORLY_PATH); the value below is the fallback -->
          <a href="floorly/index.php?from=urhome" class="urh-choice-card urh-choice-card--right" id="choiceCustomize"
             data-urh-link="floorly" data-urh-page="index.php"
             aria-describedby="captionCustomize">
            Customize<br>Home
          </a>
          <p class="urh-choice-caption" id="captionCustomize">
            <strong><i class="fas fa-pen-ruler"></i> Floorly by UrHome UrFuture</strong>
            Draw your own floor plan, furnish it and see your future home in 3D.
          </p>
        </div>
      </div>

      <div class="urh-choice-foot">
        <a href="index.php" class="urh-btn urh-btn--ghost" id="choiceBack"><i class="fas fa-arrow-left"></i> Back to Home</a>
      </div>

    </div>
  </main>

  <!-- Replaced by the shared footer in app.js -->
  <footer class="footer"></footer>

  <script src="<?= urh_v('assets/app.js') ?>"></script>
  <script src="<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="<?= urh_v('assets/js/urhome-session.js') ?>"></script>
  <script>
    document.addEventListener("urh:ready", function () {
      var buyer = URH.currentBuyer();
      if (buyer) {
        document.getElementById("choiceTitle").textContent =
          "How would you like to start, " + buyer.buyerFName + "?";
        var back = document.getElementById("choiceBack");
        back.href = "user/dashboard.php";
        back.innerHTML = '<i class="fas fa-arrow-left"></i> Back to My Account';
      }
    });
  </script>
</body>
</html>

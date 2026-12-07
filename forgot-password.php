<?php
require_once __DIR__ . '/includes/session.php';
?>
﻿<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <?php urh_session_script(); ?>
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Reset password | URHOME URFUTURE</title>
  <link rel="icon" type="image/png" href="assets/logo/LOGO LATEST.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400;0,500;0,700;1,400;1,500;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
  <link rel="stylesheet" href="<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="<?= urh_v('assets/css/auth.css') ?>">
</head>
<body class="urhome-brand">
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
            <div class="side-socials">
              <a href="https://wa.me/60108676714?text=Hi%21%20I%27d%20like%20to%20inquire%20about%20a%20property%20on%20UrHome%20UrFuture." target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
              <a href="https://www.facebook.com/amierzhafran" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
              <a href="https://x.com/amier_zhafran" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)"><i class="fab fa-x-twitter"></i></a>
              <a href="https://www.instagram.com/ame_zafre/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
              <a href="https://www.tiktok.com/@amierzhafran" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><i class="fab fa-tiktok"></i></a>
            </div>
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

  <main class="ua-page">
    <div class="ua-card">
        <aside class="ua-visual" style="background-image: url('assets/SEROJA%20PARK/main.jpg');">
          <a class="ua-brand" href="index.php"><img src="assets/logo/LOGO LATEST.png" alt=""><span>URHOME URFUTURE</span></a>
          <div>
            <span class="ua-eyebrow">Forgot password</span>
            <h2>Let&rsquo;s get you back in.</h2>
            <p>Type your account email, choose a new password, and you are ready to log in again.</p>
          <ul class="ua-points">
            <li><i class="fas fa-building" aria-hidden="true"></i> 8 residential developments to explore</li>
            <li><i class="fas fa-calendar-check" aria-hidden="true"></i> Book online, with prices that include SST</li>
            <li><i class="fas fa-pen-ruler" aria-hidden="true"></i> Design your own layout with Floorly</li>
          </ul>
          </div>
        </aside>
        <section class="modal-form" aria-labelledby="forgotTitle" id="forgotForm">
          <div class="ua-form-head">
            <h1 id="forgotTitle">Reset password</h1>
            <p id="forgotIntro">Enter your account email and choose a new password.</p>
          </div>
          <div class="field">
            <label for="forgotEmail">Email</label>
            <div class="ua-input"><i class="fas fa-envelope" aria-hidden="true"></i><input id="forgotEmail" type="email" placeholder="you@example.com" autocomplete="email"></div>
          </div>
          <div class="field">
            <label for="forgotNew">New password</label>
            <div class="ua-input"><i class="fas fa-lock" aria-hidden="true"></i><input id="forgotNew" type="password" placeholder="At least 6 characters" autocomplete="new-password"><button type="button" class="icon" aria-label="Show password"><i class="fa-regular fa-eye-slash" aria-hidden="true"></i></button></div>
          </div>
          <div class="field">
            <label for="forgotConfirm">Confirm new password</label>
            <div class="ua-input"><i class="fas fa-lock" aria-hidden="true"></i><input id="forgotConfirm" type="password" placeholder="Type it again" autocomplete="new-password"><button type="button" class="icon" aria-label="Show password"><i class="fa-regular fa-eye-slash" aria-hidden="true"></i></button></div>
          </div>
          <div class="ua-meta" data-msg-anchor>
            <span></span>
            <a class="helper-link" href="login.php">Back to log in</a>
          </div>
          <button class="primary-submit" type="button">Reset password <i class="fas fa-check" aria-hidden="true"></i></button>
          <p class="ua-switch">Don&rsquo;t have an account? <a href="signup.php">Sign up for free</a></p>
        </section>
      </div>
    </main>
  <footer class="footer home-footer" id="subscribe">
    <div class="footer-container">
      <div class="subscribe-wrapper" id="subscribesection">
        <div class="subscribe-box">
          <form class="subscribe-form" id="subscribeForm" novalidate>
            <div class="input-wrapper">
              <input id="contactEmail" class="email-input" name="email" type="email" placeholder="Your Email Here" required>
              <button type="submit" class="subscribe-submit-btn" aria-label="Subscribe to Newsletter">
                <i class="far fa-paper-plane"></i><span class="btn-text">Subscribe</span>
              </button>
            </div>
            <div class="form-feedback" id="formFeedback"></div>
          </form>
        </div>
      </div>
      <div class="footer-center">
        <div class="socmed-container">
          <a href="https://wa.me/60108676714?text=Hi%21%20I%27d%20like%20to%20inquire%20about%20a%20property%20on%20UrHome%20UrFuture." target="_blank" rel="noopener noreferrer" class="socmed-circle" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
          <a href="https://www.facebook.com/amierzhafran" target="_blank" rel="noopener noreferrer" class="socmed-circle" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
          <a href="https://x.com/amier_zhafran" target="_blank" rel="noopener noreferrer" class="socmed-circle" aria-label="X (Twitter)"><i class="fab fa-x-twitter"></i></a>
          <a href="https://www.instagram.com/ame_zafre/" target="_blank" rel="noopener noreferrer" class="socmed-circle" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
          <a href="https://www.tiktok.com/@amierzhafran" target="_blank" rel="noopener noreferrer" class="socmed-circle" aria-label="TikTok"><i class="fab fa-tiktok"></i></a>
        </div>
        <p class="corporate-brand-info">URHOME URFUTURE</p>
      </div>
      <div class="policy-container">
        <div class="policy-links">
          <a href="https://www.myra.com.my/myra-terms-of-use.pdf" target="_blank" rel="noopener noreferrer" class="policy-item">Terms of Use</a>
          <a href="https://www.myra.com.my/pdpa.html" target="_blank" rel="noopener noreferrer" class="policy-item">PDPA</a>
          <a href="https://www.myra.com.my/corporate.html" target="_blank" rel="noopener noreferrer" class="policy-item">Corporate Info</a>
        </div>
      </div>
    </div>
  </footer>
  <script src="<?= urh_v('assets/app.js') ?>"></script>
  <script src="<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="<?= urh_v('assets/js/urhome-session.js') ?>"></script>
</body>
</html>





<?php
require_once __DIR__ . '/includes/session.php';
?>
﻿<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <?php urh_session_script(); ?>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>About Us | URHOME URFUTURE</title>
  <meta name="description" content="Learn about URHOME URFUTURE and the idea behind helping you find a place to call home.">
  <link rel="icon" type="image/png" href="assets/logo/LOGO LATEST.png">

  <!-- Google Fonts: Alice, Alegreya & Modern Sans (Plus Jakarta Sans) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  
  <!-- FontAwesome Icons -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  
  <!-- Stylesheet -->
  <link rel="stylesheet" href="<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="<?= urh_v('assets/css/urhome-ui.css') ?>">
</head>
<body class="home-page homes-page urhome-brand">
  <!-- Main Navigation Header -->
  <header id="mainNav" class="nav">
    <!-- Mobile Navigation Bar -->
    <div class="mobile-nav">
      <nav class="mobile-nav-bar">
        <div class="nav-logo">
          <a href="index.php" class="logo-link">
            <img src="assets/logo/LOGO LATEST.png" alt="URHOME URFUTURE logo">
            <span class="brand-title">URHOME URFUTURE</span>
          </a>
        </div>
        <button class="hamburger" id="hamburgerBtn" aria-label="Toggle navigation menu">
          <span class="line"></span>
          <span class="line"></span>
          <span class="line"></span>
        </button>
      </nav>
      
      <!-- Backdrop Overlay -->
      <div class="nav-overlay" id="navOverlay"></div>
      
      <!-- Mobile Drawer Side Nav -->
      <aside class="side-nav" id="sideNav" aria-hidden="true">
        <div class="side-nav-header">
          <div class="side-nav-logo">
            <a href="index.php">
              <img src="assets/logo/LOGO LATEST.png" alt="URHOME URFUTURE logo">
              <span class="brand-title">URHOME URFUTURE</span>
            </a>
          </div>
          <button class="side-nav-close" id="sideNavCloseBtn" aria-label="Close menu">
            <i class="fas fa-times"></i>
          </button>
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

    <!-- Desktop Navigation Bar -->
    <div class="desktop-nav">
      <div class="nav-wrapper" id="desktopNavWrapper">
        <a href="index.php" class="nav-brand">
          <div class="logo">
            <img src="assets/logo/LOGO LATEST.png" alt="URHOME URFUTURE logo">
            <span class="brand-title">URHOME URFUTURE</span>
          </div>
        </a>
        <nav class="nav-content">
          <a href="homes.php" class="nav-button developer-menu"><span>Our Homes</span></a>
          <a href="story.php" class="nav-button about-menu"><span>About Us</span></a>
          <div class="nav-auth-actions">
            <a href="login.php" class="nav-auth-btn nav-auth-login">Log in</a>
            <a href="signup.php" class="nav-auth-btn nav-auth-signup">Sign up</a>
          </div>
        </nav>
      </div>
    </div>
  </header>
<main class="aboutmyra-page">
  <header class="image-top-header aboutmyraheader">
    <picture>
      <source media="(min-width: 1200px)" srcset="assets/site/top-header-bg-desktop-new.png">
      <source media="(min-width: 767px)" srcset="assets/site/top-header-bg-desktop-new.png">
      <img src="assets/site/top-header-bg-desktop-new.png" alt="Homes and community illustration" class="w-100">
    </picture>
  </header>

  <div class="about-full-container about-container urh-about">

    <!-- 1. Intro: heading + tagline (left), overview + highlights (right) -->
    <section class="urh-about-band" aria-labelledby="aboutTitle">
      <div class="urh-about-wrap urh-about-intro">
        <div class="urh-about-intro-left">
          <p class="urh-about-eyebrow">About us</p>
          <h1 id="aboutTitle">About URHOME URFUTURE</h1>
          <p class="urh-about-tagline">Find your home, book it online, and make it your own.</p>
        </div>
        <div class="urh-about-intro-right">
          <p>URHOME URFUTURE is a web-based system for booking and customizing residential homes. Instead of visiting sales galleries and collecting brochures, you can compare homes, check prices and book a unit online.</p>
          <p>Every price includes SST, and you can follow each booking from the day you submit it until it is confirmed.</p>
          <ul class="urh-about-badges" aria-label="Highlights">
            <li><i class="fas fa-building" aria-hidden="true"></i> 8 Residential Developments</li>
            <li><i class="fas fa-cube" aria-hidden="true"></i> 2D/3D Floor Plan Customizer</li>
            <li><i class="fas fa-calendar-check" aria-hidden="true"></i> End-to-End Online Booking</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 2. Features on a white band -->
    <section class="urh-about-band urh-about-band--white" aria-labelledby="whatHead">
      <div class="urh-about-wrap">
        <p class="urh-about-eyebrow urh-center">What you can do</p>
        <h2 id="whatHead" class="urh-about-title">Everything you need, in one place</h2>
        <div class="urh-about-grid">
          <article class="urh-about-card">
            <span class="urh-about-icon"><i class="fas fa-house" aria-hidden="true"></i></span>
            <h3>Explore homes</h3>
            <p>See photos, floor plans, locations and how many units are left in each development.</p>
          </article>
          <article class="urh-about-card">
            <span class="urh-about-icon"><i class="fas fa-calendar-check" aria-hidden="true"></i></span>
            <h3>Book online</h3>
            <p>Pick your unit type and book an existing home. Prices are clear and include SST.</p>
          </article>
          <article class="urh-about-card">
            <span class="urh-about-icon"><i class="fas fa-pen-ruler" aria-hidden="true"></i></span>
            <h3>Design with Floorly</h3>
            <p>Draw your own layout in 2D or 3D. A verified designer checks it and gives you a cost estimate.</p>
          </article>
          <article class="urh-about-card">
            <span class="urh-about-icon"><i class="fas fa-list-check" aria-hidden="true"></i></span>
            <h3>Track every step</h3>
            <p>Follow your booking, read designer feedback and print your booking slip from your account.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 3. How it works on the cream band -->
    <section class="urh-about-band" aria-labelledby="howHead">
      <div class="urh-about-wrap">
        <p class="urh-about-eyebrow urh-center">How it works</p>
        <h2 id="howHead" class="urh-about-title">From browsing to your booking slip</h2>
        <ol class="urh-about-steps">
          <li><span class="urh-step-no">1</span><h3>Find a home</h3><p>Compare homes that are finished or still being built.</p></li>
          <li><span class="urh-step-no">2</span><h3>Book or customize</h3><p>Book an existing home, or design your own layout in Floorly.</p></li>
          <li><span class="urh-step-no">3</span><h3>We review it</h3><p>Our admin team checks your booking, and a designer reviews any custom design.</p></li>
          <li><span class="urh-step-no">4</span><h3>Confirmed</h3><p>Once approved, your booking is confirmed and your slip is ready to print.</p></li>
        </ol>
      </div>
    </section>

    <!-- 4. Our team -->
    <section class="urh-about-band" aria-labelledby="teamHead">
      <div class="urh-about-wrap">
        <p class="urh-about-eyebrow urh-center">The person behind it</p>
        <h2 id="teamHead" class="urh-about-title">Meet the Developer</h2>
        <p class="urh-about-lead">URHOME URFUTURE was built as a Final Year Project (CSP600) at Universiti Teknologi MARA (UiTM) Cawangan Kelantan, Kampus Machang.</p>
        <div class="urh-team urh-team--solo">
          <figure class="urh-team-card">
            <figcaption>
              <strong>Amier Zhafran Bin Che Awang</strong>
              <span>Developer / Owner of UrHOME UrFUTURE</span>
              <small>Designed and built URHOME URFUTURE, from the property pages to the buyer, admin and designer dashboards.</small>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- 5. Visit us -->
    <section class="urh-about-band urh-about-band--visit" aria-labelledby="visitHead">
      <div class="urh-about-wrap">
        <div class="urh-visit-card">
          <div class="urh-visit-info">
            <p class="urh-about-eyebrow">Visit us</p>
            <h2 id="visitHead">Our Office</h2>
            <div class="urh-visit-item">
              <i class="fas fa-location-dot" aria-hidden="true"></i>
              <p><strong>URHOME URFUTURE</strong><br>Universiti Teknologi MARA (UiTM) Cawangan Kelantan, Kampus Machang<br>Bukit Ilmu, 18500 Machang, Kelantan Darul Naim, Malaysia</p>
            </div>
            <div class="urh-visit-item">
              <i class="fas fa-clock" aria-hidden="true"></i>
              <p><strong>Visiting hours</strong><br>Visits are by appointment. Please call before you come.</p>
            </div>
            <div class="urh-visit-item">
              <i class="fas fa-phone" aria-hidden="true"></i>
              <p><strong>Phone</strong><br><a href="tel:+60108676714">+6010-867 6714</a> (Amier Zhafran)</p>
            </div>
            <a class="urh-about-btn" href="https://maps.app.goo.gl/4sjFRbC94uCucsA47" target="_blank" rel="noopener noreferrer"><i class="fas fa-map-location-dot" aria-hidden="true"></i> Open in Google Maps</a>
          </div>
          <div class="urh-visit-map">
            <iframe title="Map of UiTM Cawangan Kelantan, Kampus Machang" src="https://www.google.com/maps?q=Universiti+Teknologi+MARA+Cawangan+Kelantan+Kampus+Machang&amp;z=15&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
          </div>
        </div>
      </div>
    </section>
  </div>
</main>
  <!-- Footer Section -->
  <footer class="footer home-footer" id="subscribe">
    <!-- Wave / Curved Float Transition -->
    <div class="footer-float-curve">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path fill="#272727" d="M0,32L60,42.7C120,53,240,75,360,69.3C480,64,600,32,720,26.7C840,21,960,43,1080,53.3C1200,64,1320,64,1380,64L1440,64L1440,80L1380,80C1320,80,1200,80,1080,80C960,80,840,80,720,80C600,80,480,80,360,80C240,80,120,80,60,80L0,80Z"></path>
      </svg>
    </div>

    <div class="footer-container">
      <!-- Newsletter Subscription Form -->
      <div class="subscribe-wrapper" id="subscribesection">
        <div class="subscribe-box">
          <div class="subscribe-copy">
            <h3>Get First Access to New Launches & Tips</h3>
            <p>Join over 35,000 future homeowners receiving our exclusive property insights, price alerts, and invitations.</p>
          </div>
          <form class="subscribe-form" id="subscribeForm" novalidate>
            <div class="input-wrapper">
              <input id="contactEmail" 
                     class="email-input" 
                     name="email" 
                     type="email" 
                     placeholder="Enter your email address" 
                     required>
              <button type="submit" class="subscribe-submit-btn" aria-label="Subscribe to Newsletter">
                <i class="far fa-paper-plane"></i>
                <span class="btn-text">Subscribe</span>
              </button>
            </div>
            <div class="form-feedback" id="formFeedback"></div>
          </form>
        </div>
      </div>

      <div class="footer-center">
        <div class="socmed-container">
          <a href="https://wa.me/60108676714?text=Hi%21%20I%27d%20like%20to%20inquire%20about%20a%20property%20on%20UrHome%20UrFuture." target="_blank" rel="noopener noreferrer" class="socmed-circle" aria-label="WhatsApp">
            <i class="fab fa-whatsapp"></i>
          </a>
          <a href="https://www.facebook.com/amierzhafran" target="_blank" rel="noopener noreferrer" class="socmed-circle" aria-label="Facebook">
            <i class="fab fa-facebook-f"></i>
          </a>
          <a href="https://x.com/amier_zhafran" target="_blank" rel="noopener noreferrer" class="socmed-circle" aria-label="X (Twitter)">
            <i class="fab fa-x-twitter"></i>
          </a>
          <a href="https://www.instagram.com/ame_zafre/" target="_blank" rel="noopener noreferrer" class="socmed-circle" aria-label="Instagram">
            <i class="fab fa-instagram"></i>
          </a>
          <a href="https://www.tiktok.com/@amierzhafran" target="_blank" rel="noopener noreferrer" class="socmed-circle" aria-label="TikTok">
            <i class="fab fa-tiktok"></i>
          </a>
        </div>
        <p class="corporate-brand-info">
          URHOME URFUTURE
        </p>
      </div>

      <div class="policy-container">
        <div class="policy-links">
          <a href="https://www.myra.com.my/myra-terms-of-use.pdf" target="_blank" class="policy-item">Terms of Use</a>
          <a href="https://www.myra.com.my/pdpa.html" target="_blank" class="policy-item">PDPA</a>
          <a href="https://www.myra.com.my/corporate.html" target="_blank" class="policy-item">Corporate Info</a>
        </div>
      </div>
    </div>
  </footer>
<script src="<?= urh_v('assets/app.js') ?>"></script>
  <script src="<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="<?= urh_v('assets/js/urhome-session.js') ?>"></script>
</body>
</html>
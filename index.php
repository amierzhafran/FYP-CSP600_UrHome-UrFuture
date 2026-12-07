<?php
require_once __DIR__ . '/includes/session.php';
?>
﻿<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <?php urh_session_script(); ?>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>URHOME URFUTURE | Find Your Future Home</title>
  <meta name="description" content="Explore homes and discover the place where your future begins with URHOME URFUTURE.">
  <link rel="icon" type="image/png" href="assets/logo/LOGO LATEST.png">

  <!-- Google Fonts: Alice, Alegreya & Modern Sans (Plus Jakarta Sans) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  
  <!-- FontAwesome Icons -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  
  <!-- Stylesheet -->
  <link rel="stylesheet" href="<?= urh_v('assets/style.css') ?>">
</head>
<body class="home-page urhome-brand">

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

  <!-- Hero Fullscreen Interactive Slider -->
  <main>
    <section class="slider-section" id="heroSliderSection" aria-label="Featured Developments">
      <div class="slider">
        <div class="slides-wrapper" id="slidesWrapper" data-autoplay="false">

          <div class="slide current" data-slide="0">
            <div class="image-wrapper">
              <img src="assets/ANGGERIK%20PARK/galeri1.jpg" alt="Anggerik Park homes in Dengkil">
              <div class="overlay-gradient"></div>
            </div>
            <div class="slide-content-container"><div class="content glass-card">
              <div class="brand-logo-wrap"><img src="assets/ANGGERIK PARK/ANGGERIK PARK LOGO TRANSPARENT.png" alt="Anggerik Park logo" class="property-logo-img"></div>
              <span class="location-tag"><i class="fas fa-map-marker-alt"></i> Dengkil, Selangor</span>
              <h1 class="slide-title">Anggerik Park</h1>
              <p class="slide-desc">A family-focused townhouse community in Dengkil, designed for comfortable everyday living.</p>
              <div class="action-wrap"><a href="anggerik-park.php" class="btn-primary">View Details <i class="fas fa-arrow-right"></i></a></div>
            </div></div>
          </div>

          <div class="slide" data-slide="1">
            <div class="image-wrapper">
              <img src="assets/ANGSANA%20PARK/myrapark.jpg" alt="Angsana Park homes in Nilai Impian">
              <div class="overlay-gradient"></div>
            </div>
            <div class="slide-content-container"><div class="content glass-card">
              <div class="brand-logo-wrap"><img src="assets/ANGSANA PARK/ANGSANA PARK LOGO TRANSPARENT.png" alt="Angsana Park logo" class="property-logo-img"></div>
              <span class="location-tag"><i class="fas fa-map-marker-alt"></i> Nilai Impian, Negeri Sembilan</span>
              <h1 class="slide-title">Angsana Park</h1>
              <p class="slide-desc">A freehold serviced apartment development in Nilai Impian.</p>
              <div class="action-wrap"><a href="angsana-park.php" class="btn-primary">View Details <i class="fas fa-arrow-right"></i></a></div>
            </div></div>
          </div>

          <div class="slide" data-slide="2">
            <div class="image-wrapper">
              <img src="assets/DAHLIA%20IDAMAN/main-hero.jpg" alt="Dahlia Idaman homes in Kundang, Rawang">
              <div class="overlay-gradient"></div>
            </div>
            <div class="slide-content-container"><div class="content glass-card">
              <div class="brand-logo-wrap"><img src="assets/DAHLIA IDAMAN/DAHLIA IDAMAN LOGO TRANSPARENT.png" alt="Dahlia Idaman logo" class="property-logo-img"></div>
              <span class="location-tag"><i class="fas fa-map-marker-alt"></i> Kundang, Rawang</span>
              <h1 class="slide-title">Dahlia Idaman</h1>
              <p class="slide-desc">A township residence surrounded by greenery in Kundang, Rawang.</p>
              <div class="action-wrap"><a href="dahlia-idaman.php" class="btn-primary">View Details <i class="fas fa-arrow-right"></i></a></div>
            </div></div>
          </div>

          <div class="slide" data-slide="3">
            <div class="image-wrapper">
              <img src="assets/MAWAR%20IDAMAN/myragardens.png" alt="Mawar Idaman homes in Kundang, Rawang">
              <div class="overlay-gradient"></div>
            </div>
            <div class="slide-content-container"><div class="content glass-card">
              <div class="brand-logo-wrap"><img src="assets/MAWAR IDAMAN/MAWAR IDAMAN LOGO TRANSPARENT.png" alt="Mawar Idaman logo" class="property-logo-img"></div>
              <span class="location-tag"><i class="fas fa-map-marker-alt"></i> Kundang, Rawang</span>
              <h1 class="slide-title">Mawar Idaman</h1>
              <p class="slide-desc">A township community with a resident clubhouse, scenic lake and landscaped surroundings.</p>
              <div class="action-wrap"><a href="mawar-idaman.php" class="btn-primary">View Details <i class="fas fa-arrow-right"></i></a></div>
            </div></div>
          </div>

          <div class="slide" data-slide="4">
            <div class="image-wrapper">
              <img src="assets/MELATI%20IDAMAN/myraputri.jpg" alt="Melati Idaman residences in Desa Pinggiran Putra">
              <div class="overlay-gradient"></div>
            </div>
            <div class="slide-content-container"><div class="content glass-card">
              <div class="brand-logo-wrap"><img src="assets/MELATI IDAMAN/MELATI IDAMAN LOGO TRANSPARENT.png" alt="Melati Idaman logo" class="property-logo-img"></div>
              <span class="location-tag"><i class="fas fa-map-marker-alt"></i> Desa Pinggiran Putra</span>
              <h1 class="slide-title">Melati Idaman</h1>
              <p class="slide-desc">A low-density apartment community near Putrajaya, with three bedrooms and two bathrooms.</p>
              <div class="action-wrap"><a href="melati-idaman.php" class="btn-primary">View Details <i class="fas fa-arrow-right"></i></a></div>
            </div></div>
          </div>

          <div class="slide" data-slide="5">
            <div class="image-wrapper">
              <img src="assets/MELUR%20IDAMAN/main.jpg" alt="Melur Idaman homes in Pulau Meranti, Puchong">
              <div class="overlay-gradient"></div>
            </div>
            <div class="slide-content-container"><div class="content glass-card">
              <div class="brand-logo-wrap"><img src="assets/MELUR IDAMAN/MELUR IDAMAN LOGO TRANSPARENT.png" alt="Melur Idaman logo" class="property-logo-img"></div>
              <span class="location-tag"><i class="fas fa-map-marker-alt"></i> Pulau Meranti, Puchong</span>
              <h1 class="slide-title">Melur Idaman</h1>
              <p class="slide-desc">Three-storey terrace homes in a welcoming community in Pulau Meranti, Puchong.</p>
              <div class="action-wrap"><a href="melur-idaman.php" class="btn-primary">View Details <i class="fas fa-arrow-right"></i></a></div>
            </div></div>
          </div>

          <div class="slide" data-slide="6">
            <div class="image-wrapper">
              <img src="assets/ORCHID%20PARK/putraidaman.jpg" alt="Orchid Park residences in Desa Pinggiran Putra">
              <div class="overlay-gradient"></div>
            </div>
            <div class="slide-content-container"><div class="content glass-card">
              <div class="brand-logo-wrap"><img src="assets/ORCHID PARK/ORCHID PARK LOGO TRANSPARENT.png" alt="Orchid Park logo" class="property-logo-img"></div>
              <span class="location-tag"><i class="fas fa-map-marker-alt"></i> Desa Pinggiran Putra</span>
              <h1 class="slide-title">Orchid Park</h1>
              <p class="slide-desc">Apartment homes in Desa Pinggiran Putra, close to Putrajaya and nearby amenities.</p>
              <div class="action-wrap"><a href="orchid-park.php" class="btn-primary">View Details <i class="fas fa-arrow-right"></i></a></div>
            </div></div>
          </div>

          <div class="slide" data-slide="7">
            <div class="image-wrapper">
              <img src="assets/SEROJA%20PARK/main.jpg" alt="Seroja Park homes in Desa Pinggiran Putra">
              <div class="overlay-gradient"></div>
            </div>
            <div class="slide-content-container"><div class="content glass-card">
              <div class="brand-logo-wrap"><img src="assets/SEROJA PARK/SEROJA PARK LOGO TRANSPARENT.png" alt="Seroja Park logo" class="property-logo-img"></div>
              <span class="location-tag"><i class="fas fa-map-marker-alt"></i> Desa Pinggiran Putra</span>
              <h1 class="slide-title">Seroja Park</h1>
              <p class="slide-desc">A limited collection of double-storey homes in Desa Pinggiran Putra.</p>
              <div class="action-wrap"><a href="seroja-park.php" class="btn-primary">View Details <i class="fas fa-arrow-right"></i></a></div>
            </div></div>
          </div>

        </div>

        <!-- Slider Arrow Controls -->
        <div class="slider-controls">
          <button id="prevBtn" class="slider-btn prev-btn" aria-label="Previous Slide">
            <i class="fas fa-arrow-left"></i>
          </button>
          <div class="slider-indicators" id="sliderDots">
            <button class="dot active" data-index="0" aria-label="Slide 1"></button>
            <button class="dot" data-index="1" aria-label="Slide 2"></button>
            <button class="dot" data-index="2" aria-label="Slide 3"></button>
            <button class="dot" data-index="3" aria-label="Slide 4"></button>
            <button class="dot" data-index="4" aria-label="Slide 5"></button>
            <button class="dot" data-index="5" aria-label="Slide 6"></button>
            <button class="dot" data-index="6" aria-label="Slide 7"></button>
            <button class="dot" data-index="7" aria-label="Slide 8"></button>
          </div>
          <button id="nextBtn" class="slider-btn next-btn" aria-label="Next Slide">
            <i class="fas fa-arrow-right"></i>
          </button>
        </div>

        <!-- Scroll Indicator Down -->
        <a href="homes.php" class="scroll-down-hint" aria-label="Scroll down to explore homes">
          <span class="mouse-icon"><span class="wheel"></span></span>
          <span class="scroll-text">Explore Homes</span>
        </a>
      </div>
    </section>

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
          <form class="subscribe-form" id="subscribeForm" novalidate>
            <div class="input-wrapper">
              <input id="contactEmail" 
                     class="email-input" 
                     name="email" 
                     type="email" 
                     placeholder="Your Email Here" 
                     required>
              <button type="submit" class="subscribe-submit-btn" aria-label="Subscribe to Newsletter">
                <i class="far fa-paper-plane"></i>
                <span class="btn-text">Subscribe</span>
              </button>
            </div>
            <!-- Live Form Feedback Toast -->
            <div class="form-feedback" id="formFeedback"></div>
          </form>
        </div>
      </div>

      <!-- Social Media & Brand Disclaimer -->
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

      <!-- Policy & Legal Links -->
      <div class="policy-container">
        <div class="policy-links">
          <a href="https://www.myra.com.my/myra-terms-of-use.pdf" target="_blank" class="policy-item">Terms of Use</a>
          <a href="https://www.myra.com.my/pdpa.html" target="_blank" class="policy-item">PDPA</a>
          <a href="https://www.myra.com.my/corporate.html" target="_blank" class="policy-item">Corporate Info</a>
        </div>
      </div>
    </div>
  </footer>

  <!-- Script -->
  <script src="<?= urh_v('assets/app.js') ?>"></script>
  <script src="<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="<?= urh_v('assets/js/urhome-session.js') ?>"></script>
</body>
</html>





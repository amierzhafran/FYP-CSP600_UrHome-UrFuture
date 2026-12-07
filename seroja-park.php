<?php
require_once __DIR__ . '/includes/session.php';
?>
﻿<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
  <?php urh_session_script(); ?>
    <title>Seroja Park | URHOME URFUTURE</title>
    <link rel="icon" type="image/png" href="assets/logo/LOGO LATEST.png">
    <meta name="description"
        content="18 Rumah Idaman homes for 18 lucky families. With green landscaping designed for harmonious living, Seroja Park promises peace and privacy.">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- start web metatag -->
    <meta name="title" content="Seroja Park" />
    <meta name="description"
        content="18 Rumah Idaman homes for 18 lucky families. With green landscaping designed for harmonious living, Seroja Park promises peace and privacy." />
    <meta name="keywords"
        content="idaman, idaman selangor, rumah idaman selangor, kediaman idaman, projek idaman, rumah, idaman, rsku, rumah selangorku, sepang, desa pinggiran putra, putrajaya, pangsapuri, apartment, apartmen, putra idaman, property, idaman property, idaman home, idaman house" />
    <!-- end web metatag -->

    <!-- start fb metatag -->
    <meta property="og:url" content="seroja-park.php" />
    <meta property="og:locale" content="en_MY" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Seroja Park" />
    <meta property="og:description"
        content="18 Rumah Idaman homes for 18 lucky families. With green landscaping designed for harmonious living, Seroja Park promises peace and privacy." />
    <meta property="og:site_name" content="Seroja Park" />
    <meta property="og:image"
        content="assets/SEROJA%20PARK/main.jpg" />
    <!-- end fb metatag -->

    <!-- Bootstrap CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"
        crossorigin="anonymous">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.9.1/font/bootstrap-icons.min.css"
        rel="stylesheet">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
        rel="stylesheet">
    <link
        href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=Nunito:ital,wght@0,200..1000;1,200..1000&display=swap"
        rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

    <!-- FONT-AWESOME -->
    <script src="https://kit.fontawesome.com/61656bb6dd.js" crossorigin="anonymous"></script>

    <link rel="stylesheet" href="<?= urh_v('assets/style.css') ?>">

    
    
</head>
<body class="property-detail-page dpp-18-page urhome-brand">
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
                <span class="line"></span>
                <span class="line"></span>
                <span class="line"></span>
            </button>
        </nav>
        <div class="nav-overlay" id="navOverlay"></div>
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
  <main class="dpp18-showcase">
    <section class="dpp18-hero" aria-label="Seroja Park">
      <img class="dpp18-hero-image" src="assets/SEROJA%20PARK/main.jpg" alt="Seroja Park landscape">
      <div class="dpp18-hero-copy">
        <img class="dpp18-logo" src="assets/SEROJA PARK/SEROJA PARK LOGO.png" alt="Seroja Park">
        <p>18 Rumah Idaman Homes for 18 Lucky Families.</p>
        <p>With green landscaping designed for harmonious living, Seroja Park is a leasehold Malay Reserve Land property that promises peace and privacy.</p>
      </div>
    </section>

    <section class="dpp18-floor" id="dpp18-floor">
      <h2>Floor Plan</h2>
      <span class="dpp18-divider"></span>
      <div class="dpp18-floor-content">
        <div class="dpp18-house">
          <img src="assets/SEROJA%20PARK/dpp18-frontview.jpg" alt="Front view of a Seroja Park double-storey semi-detached house">
          <h3>Double-Storey Semi-Detached House</h3>
          <p>Built-up area: 2,376 sq ft<br>Land size: 40' x 90'<br>4 Bedrooms | 5 Bathrooms</p>
        </div>
        <div class="dpp18-floorplans" aria-label="House floor plan">
          <figure>
            <img src="assets/SEROJA%20PARK/dpp18-ground-floor.png" alt="Ground floor plan">
            <figcaption>Ground Floor</figcaption>
          </figure>
          <figure>
            <img src="assets/SEROJA%20PARK/dpp18-first-floor.png" alt="First floor plan">
            <figcaption>First Floor</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="dpp18-benefits">
      <h2>Why Seroja Park</h2>
      <span class="dpp18-divider dpp18-divider-light"></span>
      <div class="dpp18-benefit-list">
        <div><img src="assets/SEROJA%20PARK/village.png" alt=""><h3>Low-Density<br>Neighbourhood</h3></div>
        <div><img src="assets/SEROJA%20PARK/route.png" alt=""><h3>Strategic<br>Location</h3></div>
        <div><img src="assets/SEROJA%20PARK/garden.png" alt=""><h3>Spacious Garden</h3></div>
        <div><img src="assets/SEROJA%20PARK/park.png" alt=""><h3>Recreational Park</h3></div>
        <div><img src="assets/SEROJA%20PARK/ecology.png" alt=""><h3>Planter Boxes</h3></div>
      </div>
    </section>

    <section class="dpp18-gallery">
      <h2>Gallery</h2>
      <span class="dpp18-divider dpp18-divider-light"></span>
      <div class="dpp18-gallery-carousel">
        <button type="button" class="dpp18-gallery-arrow" data-gallery-step="-1" aria-label="Previous image">&#10094;</button>
        <img class="dpp18-gallery-image" src="assets/SEROJA%20PARK/dpp18-front-view.jpg" alt="Seroja Park gallery">
        <button type="button" class="dpp18-gallery-arrow" data-gallery-step="1" aria-label="Next image">&#10095;</button>
      </div>
      <div class="dpp18-gallery-dots" aria-label="Choose a gallery image"></div>
    </section>

    <section class="dpp18-masterplan">
      <h2>Site Plan</h2>
      <span class="dpp18-divider"></span>
      <picture>
        <source media="(max-width: 767px)" srcset="assets/SEROJA%20PARK/masterplan-m.png">
        <img src="assets/SEROJA%20PARK/masterplan.png" alt="Seroja Park site plan">
      </picture>
    </section>

    <section class="dpp18-location">
      <h2>Location</h2>
      <span class="dpp18-divider"></span>
      <img src="assets/SEROJA%20PARK/map.png" alt="Seroja Park location map">
    </section>
  </main>

  <script>
    (() => {
      const galleryImages = [
        ["dpp18-front-view.jpg", "Seroja Park front view"],
        ["dpp18-side-view.jpg", "Seroja Park side view"],
        ["dpp18-garden-view.jpg", "Laman Seroja Park"],
        ["dpp18-aerial-view.jpg", "Seroja Park aerial view"],
        ["main.jpg", "Seroja Park aerial view"],
        ["dpp18-road-view.jpg", "Seroja Park residential street"],
        ["dpp18-playground.jpg", "Seroja Park playground"]
      ];
      const galleryRoot = document.querySelector(".dpp18-showcase");
      const galleryImage = galleryRoot.querySelector(".dpp18-gallery-image");
      const dotsRoot = galleryRoot.querySelector(".dpp18-gallery-dots");
      const imageBase = "assets/SEROJA%20PARK/";
      let activeImage = 0;

      function showGalleryImage(index) {
        activeImage = (index + galleryImages.length) % galleryImages.length;
        galleryImage.src = imageBase + galleryImages[activeImage][0];
        galleryImage.alt = galleryImages[activeImage][1];
        dotsRoot.querySelectorAll("button").forEach((dot, dotIndex) => {
          dot.classList.toggle("is-active", dotIndex === activeImage);
          dot.setAttribute("aria-current", dotIndex === activeImage ? "true" : "false");
        });
      }

      galleryImages.forEach((image, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", `Show image ${index + 1}`);
        dot.addEventListener("click", () => showGalleryImage(index));
        dotsRoot.append(dot);
      });

      galleryRoot.querySelectorAll("[data-gallery-step]").forEach((button) => {
        button.addEventListener("click", () => {
          showGalleryImage(activeImage + Number(button.dataset.galleryStep));
        });
      });
      showGalleryImage(0);
    })();
  </script>

  <!-- Footer Section -->
  <footer class="footer home-footer" id="putraHomeFooter">
    <div class="footer-float-curve">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path fill="#272727" d="M0,32L60,42.7C120,53,240,75,360,69.3C480,64,600,32,720,26.7C840,21,960,43,1080,53.3C1200,64,1320,64,1380,64L1440,64L1440,80L1380,80C1320,80,1200,80,1080,80C960,80,840,80,720,80C600,80,480,80,360,80C240,80,120,80,60,80L0,80Z"></path>
      </svg>
    </div>
    <div class="footer-container">
      <div class="subscribe-wrapper" id="subscribesection">
        <div class="subscribe-box">
          <form class="subscribe-form" id="subscribeForm" novalidate>
            <div class="input-wrapper">
              <input id="contactEmail" class="email-input" name="email" type="email" placeholder="Your Email Here" required>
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
          <a href="https://www.myra.com.my/myra-terms-of-use.pdf" target="_blank" class="policy-item">Terms of Use</a>
          <a href="https://www.myra.com.my/pdpa.html" target="_blank" class="policy-item">PDPA</a>
          <a href="https://www.myra.com.my/corporate.html" target="_blank" class="policy-item">Corporate Info</a>
        </div>
      </div>
    </div>
  </footer>
    <!-- jQuery -->
<script src="https://code.jquery.com/jquery-3.6.0.min.js" crossorigin="anonymous"></script>
<!-- <script type="text/javascript" src="//code.jquery.com/jquery-1.11.0.min.js"></script>
<script type="text/javascript" src="//code.jquery.com/jquery-migrate-1.2.1.min.js"></script> -->
<script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.6/dist/umd/popper.min.js"
    crossorigin="anonymous"></script>

<!-- Bootstrap JS -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.min.js" crossorigin="anonymous"></script>

<!-- FANCYBOX -->



<!-- Custom JS -->


<script src="<?= urh_v('assets/app.js') ?>"></script>
  <script src="<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="<?= urh_v('assets/js/urhome-session.js') ?>"></script>
</body>

</html>





<?php
require_once __DIR__ . '/includes/session.php';
?>
﻿<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
  <?php urh_session_script(); ?>
    <title>Melur Idaman | URHOME URFUTURE</title>
    <link rel="icon" type="image/png" href="assets/logo/LOGO LATEST.png">
    <meta name="description"
        content="Melur Idaman features three-storey homes with 5 bedrooms, landscaped gardens and a welcoming community.">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- start web metatag -->
    <meta name="title" content="Melur Idaman" />
    <meta name="description"
        content="Melur Idaman features three-storey homes with 5 bedrooms, landscaped gardens and a welcoming community." />
    <meta name="keywords"
        content="Melur Idaman, three storey terrace, Type M+, interior design, homes, Selangor" />
    <!-- end web metatag -->

    <!-- start fb metatag -->
    <meta property="og:url" content="melur-idaman.php" />
    <meta property="og:locale" content="en_MY" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Melur Idaman" />
    <meta property="og:description"
        content="Melur Idaman features three-storey homes with 5 bedrooms, landscaped gardens and a welcoming community." />
    <meta property="og:site_name" content="Melur Idaman" />
    <meta property="og:image"
        content="assets/MELUR%20IDAMAN/main.jpg" />
    <!-- end fb metatag -->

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
<body class="property-detail-page myra-meranti-page urhome-brand">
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
<main class="meranti-showcase">
  <section class="meranti-hero" aria-label="Melur Idaman">
    <img class="meranti-hero-image" src="assets/MELUR%20IDAMAN/main.jpg" alt="Melur Idaman landscape">
    <div class="meranti-hero-copy">
      <img class="meranti-logo" src="assets/MELUR IDAMAN/MELUR IDAMAN LOGO.png" alt="Melur Idaman">
      <p>Crafted with the needs of the modern family in mind, Melur Idaman features up to 2,921 sqft of space spread across 3 storeys, 5 bedrooms and 5 bathrooms to build a home and truly let roots grow.</p>
      <p>Beyond that, Melur Idaman is more than just four walls, it is a home with landscaped gardens, round the clock security, a communal square, a decorative pond and more. It's a place where life can truly bloom.</p>
      <span class="meranti-status">Sold Out</span>
    </div>
  </section>

  <section class="meranti-property" id="property">
    <h2>Property</h2>
    <span class="meranti-divider"></span>
    <div class="meranti-property-tabs" aria-label="Property types">
      <span>3 Storey Terrace-D</span>
      <span>Interior Design</span>
    </div>
    <div class="meranti-property-grid">
      <article class="meranti-property-card">
        <img src="assets/MELUR%20IDAMAN/meranti_frontview.jpg" alt="Melur Idaman three-storey terrace home exterior">
        <h3>3 Storey Terrace-D (Type M+)</h3>
        <p>Built-Up Area: 2,921 sq ft&nbsp; | &nbsp;Land Size: 20' x 70'</p>
        <p>5 Bedrooms&nbsp; | &nbsp;5 Bathrooms</p>
      </article>
      <article class="meranti-property-card">
        <a href="assets/meranti-interior-design-type-m-plus.png" target="_blank" rel="noopener" aria-label="Open the Type M+ floor plan full size"><img src="assets/meranti-interior-design-type-m-plus.png" alt="Melur Idaman Type M+ floor plan with interior design"></a>
        <h3>Interior Design</h3>
        <p>Floor Plan | Type M+</p>
      </article>
    </div>
  </section>

  <section class="meranti-gallery" id="gallery">
    <h2>Gallery</h2>
    <span class="meranti-divider meranti-divider-light"></span>
    <div class="meranti-gallery-viewer">
      <button type="button" class="meranti-gallery-arrow" data-gallery-step="-1" aria-label="Previous gallery image">&#10094;</button>
      <img class="meranti-gallery-image" src="assets/MELUR%20IDAMAN/meranti-masterbedroom.jpg" alt="Melur Idaman master bedroom">
      <button type="button" class="meranti-gallery-arrow" data-gallery-step="1" aria-label="Next gallery image">&#10095;</button>
    </div>
    <div class="meranti-gallery-dots" aria-label="Choose a gallery image"></div>
  </section>

  <section class="meranti-location" id="location">
    <h2>Location</h2>
    <span class="meranti-divider"></span>
    <img src="assets/MELUR%20IDAMAN/map.png" alt="Melur Idaman location map">
  </section>
</main>

<script>
  (() => {
    const images = [
      ["meranti-masterbedroom.jpg", "Melur Idaman master bedroom"],
      ["meranti-livingroom.jpg", "Melur Idaman living room"],
      ["meranti-kitchen.jpg", "Melur Idaman kitchen"],
      ["meranti-room.jpg", "Melur Idaman bedroom"],
      ["meranti_communalsquare.jpg", "Melur Idaman communal square"],
      ["meranti-joggingtrack.jpg", "Melur Idaman jogging track"],
      ["meranti-playground2.jpg", "Melur Idaman playground"]
    ];
    const root = document.querySelector(".meranti-showcase");
    const image = root.querySelector(".meranti-gallery-image");
    const dots = root.querySelector(".meranti-gallery-dots");
    const base = "assets/MELUR%20IDAMAN/";
    let index = 0;

    function showImage(nextIndex) {
      index = (nextIndex + images.length) % images.length;
      image.src = base + images[index][0];
      image.alt = images[index][1];
      dots.querySelectorAll("button").forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === index);
        dot.setAttribute("aria-current", dotIndex === index ? "true" : "false");
      });
    }

    images.forEach((item, dotIndex) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Show gallery image ${dotIndex + 1}`);
      dot.addEventListener("click", () => showImage(dotIndex));
      dots.append(dot);
    });

    root.querySelectorAll("[data-gallery-step]").forEach((button) => {
      button.addEventListener("click", () => showImage(index + Number(button.dataset.galleryStep)));
    });
    showImage(0);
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
<script src="<?= urh_v('assets/app.js') ?>"></script>
  <script src="<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="<?= urh_v('assets/js/urhome-session.js') ?>"></script>
</body>

</html>





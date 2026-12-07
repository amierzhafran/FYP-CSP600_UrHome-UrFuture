<?php
require_once __DIR__ . '/includes/session.php';
?>
﻿<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
  <?php urh_session_script(); ?>
    <title>Melati Idaman | URHOME URFUTURE</title>
    <link rel="icon" type="image/png" href="assets/logo/LOGO LATEST.png">
    <meta name="description"
        content="Melati Idaman is a family favourite, with low-density apartments, eco-friendly facilities and a strategic location near Putrajaya.">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- start web metatag -->
    <meta name="title" content="Melati Idaman" />
    <meta name="description"
        content="Melati Idaman is a family favourite, with low-density apartments, eco-friendly facilities and a strategic location near Putrajaya." />
    <meta name="keywords"
        content="Melati Idaman, Desa Pinggiran Putra, Dengkil, Selangor, pangsapuri, kediaman, rumah pertama, 904 kps" />
    <!-- end web metatag -->

    <!-- start fb metatag -->
    <meta property="og:url" content="melati-idaman.php" />
    <meta property="og:locale" content="en_MY" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Melati Idaman" />
    <meta property="og:description"
        content="Melati Idaman is a family favourite, with low-density apartments, eco-friendly facilities and a strategic location near Putrajaya." />
    <meta property="og:site_name" content="Melati Idaman" />
    <meta property="og:image"
        content="assets/MELATI%20IDAMAN/MP-landing-tablet.jpg" />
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
<body class="property-detail-page myra-putri-page urhome-brand">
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
<main class="myra-putri-showcase">
  <section class="myra-putri-hero" id="home" aria-label="Melati Idaman">
    <img class="myra-putri-hero-image" src="assets/myra-putri-hero.png" alt="Artist&#x27;s impression of Melati Idaman">
    <div class="myra-putri-hero-copy">
      <p class="myra-putri-eyebrow">Now Open</p>
      <a class="myra-putri-cta" href="book.php?id=P005">Book Now</a>
    </div>
  </section>
  <p class="myra-putri-land-tag">Malay Reserve Land</p>

  <section class="myra-putri-concept" id="concept">
    <div class="myra-putri-content">
      <h1>The Home Your Family Will Love</h1>
      <p>Melati Idaman is designed for young families. Set in a strategic location next to Putrajaya, these low-rise apartments come with full security and eco-friendly outdoor facilities, making them an ideal first home for everyone!</p>
      <div class="myra-putri-features">
        <div><img src="assets/MELATI%20IDAMAN/gated-guarded.png" alt=""><span>Gated &amp;<br>Guarded</span></div>
        <div><img src="assets/MELATI%20IDAMAN/low-density.png" alt=""><span>Low<br>Density</span></div>
        <div><img src="assets/MELATI%20IDAMAN/location.png" alt=""><span>Strategic Location<br>(5 km to Putrajaya)</span></div>
        <div><img src="assets/MELATI%20IDAMAN/layout.png" alt=""><span>3 Bedrooms,<br>2 Bathrooms</span></div>
      </div>
    </div>
  </section>

  <section class="myra-putri-masterplan myra-putri-section" id="masterplan">
    <div class="myra-putri-content">
      <h2>Site Plan</h2>
      <img class="myra-putri-masterplan-image" src="assets/MELATI%20IDAMAN/masterplan.png" alt="Melati Idaman site plan">
      <div class="myra-putri-legend">
        <h3>Legend</h3>
        <ol>
          <li>Kastili Putri</li><li>BBQ &amp; Grill</li><li>The Laman</li><li>Pavillion Putri</li>
          <li>Kidstopia</li><li>Multipurpose Hall</li><li>Management Office</li><li>Surau</li>
          <li>Futsal Court</li><li>Trampoline Park</li><li>Wellness Zone</li><li>Hammock Garden</li>
          <li>Reflexology</li><li>Gunung Putri</li>
        </ol>
      </div>
    </div>
  </section>

  <section class="myra-putri-floorplan" id="floorplan">
    <div class="myra-putri-floorplan-layout">
      <a class="myra-putri-floorplan-image" href="assets/MELATI%20IDAMAN/floor-plan.png" target="_blank" rel="noopener noreferrer" aria-label="View Melati Idaman floor plan">
        <img src="assets/MELATI%20IDAMAN/floor-plan.png" alt="Melati Idaman floor plan">
      </a>
      <div class="myra-putri-floorplan-copy">
        <a href="assets/MELATI%20IDAMAN/floor-plan-3D.png" target="_blank" rel="noopener noreferrer">3D Floor Plan</a>
        <h2>Floor Plan</h2>
        <p>Built-up Area</p>
        <strong>904 SQ FT</strong>
        <span>3 Bedrooms, 2 Bathrooms</span>
        <p>Price</p>
        <strong>RM820,000</strong>
        <span>Includes SST</span>
      </div>
    </div>
  </section>

  <section class="myra-putri-gallery myra-putri-section" id="gallery">
    <div class="myra-putri-content">
      <h2>Gallery</h2>
      <div class="myra-putri-gallery-viewer">
        <button type="button" class="myra-putri-gallery-arrow" data-gallery-step="-1" aria-label="Previous image">&#10094;</button>
        <img class="myra-putri-gallery-image" src="assets/MELATI%20IDAMAN/11.jpg" alt="Melati Idaman gallery">
        <button type="button" class="myra-putri-gallery-arrow" data-gallery-step="1" aria-label="Next image">&#10095;</button>
      </div>
      <div class="myra-putri-gallery-dots" aria-label="Choose a gallery image"></div>
    </div>
  </section>

  <section class="myra-putri-location myra-putri-section" id="location">
    <div class="myra-putri-content">
      <h2>Location</h2>
      <p class="myra-putri-address" style="margin:-6px auto 24px;max-width:720px;text-align:center;line-height:1.6;color:#5b5b5b"><strong>Melati Idaman</strong>, Persiaran Desa Pinggiran Putra, Desa Pinggiran Putra, 43000 Dengkil, Selangor</p>
      <img class="myra-putri-map" src="assets/MELATI%20IDAMAN/location-map-melati.png" alt="Melati Idaman location map in Desa Pinggiran Putra, Dengkil, Selangor, near Persiaran Selatan">
      <img class="myra-putri-distances" src="assets/MELATI%20IDAMAN/location-distance-melati.png" alt="Distances from Melati Idaman: Dengkil 10 km, Putrajaya 5 km, Cyberjaya 11 km, Bangi 12 km, Kajang 17 km and Kuala Lumpur 35 km">
    </div>
  </section>

</main>

<script>
  (() => {
    const images = ["11.jpg", "01.jpg", "02.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "10.jpg"];
    const root = document.querySelector(".myra-putri-showcase");
    const image = root.querySelector(".myra-putri-gallery-image");
    const dots = root.querySelector(".myra-putri-gallery-dots");
    const base = "assets/MELATI%20IDAMAN/";
    let index = 0;

    function showImage(nextIndex) {
      index = (nextIndex + images.length) % images.length;
      image.src = base + images[index];
      image.alt = `Melati Idaman gallery ${index + 1}`;
      dots.querySelectorAll("button").forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === index);
        dot.setAttribute("aria-current", dotIndex === index ? "true" : "false");
      });
    }

    images.forEach((file, dotIndex) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Show image ${dotIndex + 1}`);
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
<script src="https://code.jquery.com/jquery-3.6.0.min.js" crossorigin="anonymous"></script>
<!-- <script type="text/javascript" src="//code.jquery.com/jquery-1.11.0.min.js"></script>
<script type="text/javascript" src="//code.jquery.com/jquery-migrate-1.2.1.min.js"></script> -->
<script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.6/dist/umd/popper.min.js"
    crossorigin="anonymous"></script>

<!-- Bootstrap JS -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.min.js" crossorigin="anonymous"></script>

<script src="<?= urh_v('assets/app.js') ?>"></script>
  <script src="<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="<?= urh_v('assets/js/urhome-session.js') ?>"></script>
</body>

</html>





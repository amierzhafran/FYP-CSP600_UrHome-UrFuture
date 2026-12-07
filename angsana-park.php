<?php
require_once __DIR__ . '/includes/session.php';
?>
﻿<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
  <?php urh_session_script(); ?>
    <title>Ara Residence at Angsana Park | URHOME URFUTURE</title>
    <link rel="icon" type="image/png" href="assets/logo/LOGO LATEST.png">
    <meta name="description"
        content="Explore Ara Residence at Angsana Park, Nilai Impian: freehold homes, floor plans, facilities, gallery, and location information.">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- start web metatag -->
    <meta name="title" content="Ara Residence at Angsana Park" />
    <meta name="description"
        content="Explore Ara Residence at Angsana Park, Nilai Impian: freehold homes, floor plans, facilities, gallery, and location information." />
    <meta name="keywords"
        content="Ara Residence, Angsana Park, Nilai Impian, freehold apartment, serviced apartment, Nilai homes, floor plans, facilities" />
    <!-- end web metatag -->

    <!-- start fb metatag -->
    <meta property="og:url" content="angsana-park.php" />
    <meta property="og:locale" content="en_MY" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Ara Residence at Angsana Park" />
    <meta property="og:description"
        content="Explore Ara Residence at Angsana Park, Nilai Impian: freehold homes, floor plans, facilities, gallery, and location information." />
    <meta property="og:site_name" content="Ara Residence at Angsana Park" />
    <meta property="og:image" content="ara-residence-hero.png" />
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
    <link href="https://cdnjs.cloudflare.com/ajax/libs/lightbox2/2.11.3/css/lightbox.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

    <!-- FONT-AWESOME -->
    <script src="https://kit.fontawesome.com/61656bb6dd.js" crossorigin="anonymous"></script>

    <link rel="stylesheet" href="<?= urh_v('assets/property-theme/css/styles.css') ?>">
    <link rel="stylesheet" href="<?= urh_v('assets/property-theme/css/footer.css') ?>">
    <link rel="stylesheet" href="<?= urh_v('assets/property-theme/css/slider.css') ?>">
    <link rel="stylesheet" href="<?= urh_v('assets/property-theme/css/menu.css') ?>">
    <link rel="stylesheet" href="<?= urh_v('assets/property-theme/css/mac.css') ?>">
    <link rel="stylesheet" href="<?= urh_v('assets/property-theme/css/loader.css') ?>">
    <link rel="stylesheet" href="<?= urh_v('assets/property-theme/css/popup.css') ?>">
    <link rel="stylesheet" href="<?= urh_v('assets/style.css') ?>">

    
    
</head>
<body class="property-detail-page myra-park-page urhome-brand">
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
<main class="ara-residence">
    <section class="ara-hero" aria-label="Ara Residence, Nilai Impian">
        <img class="ara-hero-image"
            src="assets/ANGSANA%20PARK/ara-residence-hero.png"
            alt="Artist's impression of Ara Residence at Angsana Park, Nilai Impian">
        <div class="ara-hero-copy">
            <p>Epitome of</p>
            <h1>Convenience Living</h1>
        </div>
    </section>

    <section class="ara-intro">
        <h2>Your Dream Home Awaits at Nilai Impian</h2>
        <p class="ara-kicker"><span>Freehold Residence</span><span>753 – 1,884 sqft</span></p>
        <div class="ara-highlights">
            <div><img src="assets/ANGSANA%20PARK/highway.png" alt=""><p>Direct access to PLUS, ELITE &amp; LEKAS Highway</p></div>
            <div><img src="assets/ANGSANA%20PARK/guard.png" alt=""><p>Guarded community</p></div>
            <div><img src="assets/ANGSANA%20PARK/toll.png" alt=""><p>1 km to Nilai Toll</p></div>
        </div>
    </section>

    <section class="ara-plans" id="ara-floor-plan" aria-label="Floor plans and loan calculator">
        <div class="ara-floor-plan">
            <h2>Floor Plan</h2>
            <div class="ara-plan-tabs">
                <button type="button" data-plan-mode-toggle aria-pressed="false">3D Floor Plan</button>
            </div>
            <div class="ara-plan-viewer">
                <button class="ara-plan-arrow" type="button" data-plan-step="-1" aria-label="Previous floor plan">‹</button>
                <a id="araPlanImageLink" href="assets/ANGSANA%20PARK/floorplan_typeA_mbg.png" target="_blank" rel="noopener">
                    <img id="araPlanImage" src="assets/ANGSANA%20PARK/floorplan_typeA_mbg.png" alt="Ara Residence Type A floor plan">
                </a>
                <button class="ara-plan-arrow" type="button" data-plan-step="1" aria-label="Next floor plan">›</button>
            </div>
            <div class="ara-plan-caption">
                <strong id="araPlanName">Type A</strong>
                <span id="araPlanDetails">3 bedrooms  ·  2 bathrooms  ·  1,055 sqft</span>
            </div>
        </div>

        <div class="ara-calculator">
            <h2>Calculator</h2>
            <p class="ara-calculator-label">What's the price?</p>
            <p class="ara-price">Starting Price <span id="araStartingPrice">RM434,500</span></p>
            <p class="ara-monthly-label">All prices include SST.</p>
            <output class="ara-monthly" id="araMonthly" aria-live="polite">RM1,696.46</output>
            <p class="ara-monthly-label">Monthly instalment</p>
            <label class="ara-field ara-select-label" for="araType">Unit type
                <select id="araType">
                    <option value="A">Type A</option><option value="B">Type B</option><option value="B1">Type B1</option>
                    <option value="B2">Type B2</option><option value="B3">Type B3</option><option value="C">Type C</option>
                    <option value="D">Type D</option><option value="E">Type E</option><option value="F">Type F</option>
                </select>
            </label>
            <dl class="ara-calculator-details">
                <div><dt>Built-up area</dt><dd><span id="araArea">1,055</span> sqft</dd></div>
                <div><dt>Down payment</dt><dd><input id="araDownPayment" type="number" value="10" min="0" max="100" step="1" aria-label="Down payment percentage">%</dd></div>
                <div><dt>Loan amount</dt><dd id="araLoanAmount">RM391,050</dd></div>
                <div><dt>Loan tenure</dt><dd><input id="araLoanYears" type="number" value="35" min="1" max="50" step="1" aria-label="Loan tenure in years"> years</dd></div>
                <div><dt>Interest rate</dt><dd><input id="araInterest" type="number" value="3.85" min="0" max="100" step="0.01" aria-label="Annual interest rate">%<button type="button" class="ara-reset" id="araReset">Reset</button></dd></div>
            </dl>
        </div>
    </section>

    <section class="ara-facilities" id="ara-facilities-plan">
        <h2>Facilities Plan</h2>
        <a href="assets/ANGSANA%20PARK/facilitiesplan-popup.png" target="_blank" rel="noopener" aria-label="Open enlarged Ara Residence facilities plan">
            <img class="ara-facilities-map" src="assets/ANGSANA%20PARK/facilitiesplan.png" alt="Ara Residence facilities plan">
        </a>
        <img class="ara-facilities-key" src="assets/ANGSANA%20PARK/facilitiesplanlist.png" alt="Facilities include swimming pool, wading pool, common lounge, assembly hall, surau, knowledge pod, gaming chamber, alcoves room, restroom, fitness hub, grizzle deck, garden lawn, atrium, kidsdom and pavilion">
    </section>

    <section class="ara-gallery" id="ara-gallery">
        <h2>Gallery</h2>
        <div class="ara-gallery-viewer">
            <button type="button" class="ara-gallery-arrow" data-gallery-step="-1" aria-label="Previous gallery image">‹</button>
            <img id="araGalleryImage" src="assets/ANGSANA%20PARK/overallfacilities.jpg" alt="Ara Residence at Angsana Park: overall facilities">
            <button type="button" class="ara-gallery-arrow" data-gallery-step="1" aria-label="Next gallery image">›</button>
        </div>
        <p id="araGalleryCaption">Overall facilities</p>
    </section>

    <section class="ara-location" id="ara-location">
        <h2>Location</h2>
        <p>In Nilai Impian, Negeri Sembilan: about 1 km from Nilai Toll Plaza, with schools, malls, clinics and KTM stations close by.</p>
        <a class="ara-location-map" href="assets/ANGSANA%20PARK/location-map.png" target="_blank" rel="noopener" aria-label="Open the full-size Angsana Park location map">
            <img src="assets/ANGSANA%20PARK/location-map.png" alt="Angsana Park location map: nearby malls, schools, clinics, leisure spots, KTM stations and mosques within 6 km" loading="lazy">
        </a>
        <p class="ara-location-note">Click the map to open it full size.</p>
    </section>

    <script>
        const araBase = "assets/ANGSANA%20PARK/";
        const araUnits = [
            { type: "A", price: 434500, area: 1055, rooms: "3 bedrooms  ·  2 bathrooms", plan: "floorplan_typeA_mbg.png", image3d: "TYPEA_fb.png" },
            { type: "B", price: 387100, area: 915, rooms: "3 bedrooms  ·  2 bathrooms", plan: "floorplan_typeB_mbg.png", image3d: "TYPEB_fb.png" },
            { type: "B1", price: 387100, area: 915, rooms: "3 bedrooms  ·  2 bathrooms", plan: "floorplan_typeB1_mbg.png" },
            { type: "B2", price: 372400, area: 872, rooms: "3 bedrooms  ·  2 bathrooms", plan: "floorplan_typeB2_mbg.jpg" },
            { type: "B3", price: 398500, area: 915, rooms: "3 bedrooms  ·  2 bathrooms", plan: "floorplan_typeB3_mbg.jpg" },
            { type: "C", price: 394500, area: 893, rooms: "3 bedrooms  ·  2 bathrooms", plan: "floorplan_typeC_mbg.png", image3d: "TYPEC_fb.png" },
            { type: "D", price: 368300, area: 753, rooms: "2 bedrooms  ·  2 bathrooms", plan: "floorplan_typeD_mbg.png", image3d: "TYPED_fb.png" },
            { type: "E", price: 703100, area: 1884, rooms: "4 bedrooms  ·  3 bathrooms", plan: "floorplan_typeE_mbg.png", image3d: "TYPEE_fb.png" },
            { type: "F", price: 421800, area: 1044, rooms: "3 bedrooms  ·  2 bathrooms", plan: "floorplan_typeF_mbg.jpg" }
        ];
        const araPlanImage = document.getElementById("araPlanImage");
        const araPlanLink = document.getElementById("araPlanImageLink");
        const araPlanName = document.getElementById("araPlanName");
        const araPlanDetails = document.getElementById("araPlanDetails");
        const araType = document.getElementById("araType");
        const araPlanTabs = document.querySelector(".ara-plan-tabs");
        const araPlanButton = document.querySelector("[data-plan-mode-toggle]");
        let araPlanMode = "2d";
        let araWant3d = false; /* remembers the visitor's 2D/3D choice */
        let araUnitIndex = 0;

        function updateAraCalculator() {
            const unit = araUnits.find((item) => item.type === araType.value) || araUnits[0];
            const downPayment = Number(document.getElementById("araDownPayment").value);
            const years = Number(document.getElementById("araLoanYears").value);
            const interest = Number(document.getElementById("araInterest").value);
            const loan = unit.price * (1 - downPayment / 100);
            const monthlyRate = interest / 1200;
            const months = years * 12;
            const payment = monthlyRate === 0
                ? loan / months
                : loan * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));

            document.getElementById("araStartingPrice").textContent = `RM${unit.price.toLocaleString("en-MY")}`;
            document.getElementById("araArea").textContent = unit.area.toLocaleString("en-MY");
            document.getElementById("araLoanAmount").textContent = `RM${Math.round(loan).toLocaleString("en-MY")}`;
            document.getElementById("araMonthly").textContent = Number.isFinite(payment)
                ? `RM${payment.toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                : "—";
        }

        function updateAraPlan() {
            const unit = araUnits[araUnitIndex];
            const supports3d = Boolean(unit.image3d);
            araPlanMode = supports3d && araWant3d ? "3d" : "2d";
            /* keep the button's space (a gap) when there is no 3D plan, so the picture never moves */
            araPlanTabs.style.visibility = supports3d ? "" : "hidden";
            araPlanTabs.setAttribute("aria-hidden", String(!supports3d));
            araPlanButton.tabIndex = supports3d ? 0 : -1;
            const is3d = araPlanMode === "3d";
            araPlanButton.textContent = is3d ? "2D Floor Plan" : "3D Floor Plan";
            araPlanButton.classList.toggle("is-active", is3d);
            araPlanButton.setAttribute("aria-pressed", String(is3d));
            const imagePath = araPlanMode === "3d"
                ? unit.image3d
                : unit.plan;
            araPlanImage.src = araBase + imagePath;
            araPlanLink.href = araPlanImage.src;
            araPlanImage.alt = `Ara Residence Type ${unit.type} ${araPlanMode.toUpperCase()} floor plan`;
            araPlanName.textContent = `Type ${unit.type}`;
            araPlanDetails.textContent = `${unit.rooms.replace("  ·  ", ", ")}\nBuilt-up: ${unit.area.toLocaleString("en-MY")} sqft`;
            araType.value = unit.type;
            updateAraCalculator();
        }

        araPlanButton.addEventListener("click", () => {
            araWant3d = araPlanMode === "2d";
            araPlanMode = araWant3d ? "3d" : "2d";
            const is3d = araPlanMode === "3d";
            araPlanButton.textContent = is3d ? "2D Floor Plan" : "3D Floor Plan";
            araPlanButton.classList.toggle("is-active", is3d);
            araPlanButton.setAttribute("aria-pressed", String(is3d));
            updateAraPlan();
        });

        document.querySelectorAll("[data-plan-step]").forEach((button) => {
            button.addEventListener("click", () => {
                araUnitIndex = (araUnitIndex + Number(button.dataset.planStep) + araUnits.length) % araUnits.length;
                updateAraPlan();
            });
        });

        araType.addEventListener("change", () => {
            araUnitIndex = araUnits.findIndex((unit) => unit.type === araType.value);
            updateAraPlan();
        });

        ["araDownPayment", "araLoanYears", "araInterest"].forEach((id) => {
            document.getElementById(id).addEventListener("input", updateAraCalculator);
        });

        document.getElementById("araReset").addEventListener("click", () => {
            document.getElementById("araDownPayment").value = "10";
            document.getElementById("araLoanYears").value = "35";
            document.getElementById("araInterest").value = "3.85";
            araUnitIndex = 0;
            araPlanMode = "2d";
            araWant3d = false;
            araPlanButton.textContent = "3D Floor Plan";
            araPlanButton.classList.remove("is-active");
            araPlanButton.setAttribute("aria-pressed", "false");
            updateAraPlan();
        });

        const araGalleryItems = [
            ["overallfacilities.jpg", "Overall facilities"],
            ["facade2.jpg", "Residence facade"],
            ["facade_top.jpg", "Top view of the facade"],
            ["facade.jpg", "Ara Residence facade"],
            ["open_lawn.jpg", "Open lawn"],
            ["retail.jpg", "Retail spaces"],
            ["pool.jpg", "Swimming pool"],
            ["aerielview.jpg", "Aerial view"]
        ];
        let araGalleryIndex = 0;
        document.querySelectorAll("[data-gallery-step]").forEach((button) => {
            button.addEventListener("click", () => {
                araGalleryIndex = (araGalleryIndex + Number(button.dataset.galleryStep) + araGalleryItems.length) % araGalleryItems.length;
                const [file, caption] = araGalleryItems[araGalleryIndex];
                const image = document.getElementById("araGalleryImage");
                image.src = `assets/ANGSANA%20PARK/${file}`;
                image.alt = `Ara Residence at Angsana Park: ${caption.toLowerCase()}`;
                document.getElementById("araGalleryCaption").textContent = caption;
            });
        });

        updateAraPlan();
    </script>
</main>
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
<script src="https://cdnjs.cloudflare.com/ajax/libs/lightbox2/2.11.3/js/lightbox.min.js"></script>

<!-- Custom JS -->

<script src="<?= urh_v('assets/app.js') ?>"></script>
  <script src="<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="<?= urh_v('assets/js/urhome-session.js') ?>"></script>
</body>

</html>





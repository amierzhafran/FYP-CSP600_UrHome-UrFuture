<?php
require_once __DIR__ . '/includes/session.php';
?>
﻿<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
  <?php urh_session_script(); ?>
    <title>Mawar Idaman | URHOME URFUTURE</title>
    <link rel="icon" type="image/png" href="assets/logo/LOGO LATEST.png">
    <meta name="description"
        content="Mawar Idaman is the perfect choice for individuals and families who want an urban lifestyle away from the hustle and bustle of the city.">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- start web metatag -->
    <meta name="title" content="Mawar Idaman" />
    <meta name="description"
        content="Mawar Idaman is the perfect choice for individuals and families who want an urban lifestyle away from the hustle and bustle of the city." />
    <meta name="keywords"
        content="idaman, idaman selangor, rumah idaman selangor, kediaman idaman, projek idaman, rumah, idaman, rsku, rumah selangorku, sepang, desa pinggiran putra, putrajaya, pangsapuri, apartment, apartmen, putra idaman, property, idaman property, idaman home, idaman house" />
    <!-- end web metatag -->

    <!-- start fb metatag -->
    <meta property="og:url" content="mawar-idaman.php" />
    <meta property="og:locale" content="en_MY" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Mawar Idaman" />
    <meta property="og:description"
        content="Mawar Idaman is the perfect choice for individuals and families who want an urban lifestyle away from the hustle and bustle of the city." />
    <meta property="og:site_name" content="Mawar Idaman" />
    <meta property="og:image"
        content="assets/ANGGERIK%20PARK/putra_idaman_metatag_image.jpg" />
    <!-- end fb metatag -->

    <!-- Slick Slider CSS -->
    <link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css" />
    <link rel="stylesheet" type="text/css"
        href="https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick-theme.css" />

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

    <!-- fancybox cdn -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fancyapps/ui@5.0/dist/fancybox/fancybox.css" />
   

    <link rel="stylesheet" href="<?= urh_v('assets/property-theme/css/styles.css') ?>">
    <link rel="stylesheet" href="<?= urh_v('assets/property-theme/css/footer.css') ?>">
    <link rel="stylesheet" href="<?= urh_v('assets/property-theme/css/slider.css') ?>">
    <link rel="stylesheet" href="<?= urh_v('assets/property-theme/css/menu.css') ?>">
    <link rel="stylesheet" href="<?= urh_v('assets/property-theme/css/mac.css') ?>">
    <link rel="stylesheet" href="<?= urh_v('assets/property-theme/css/loader.css') ?>">
    <link rel="stylesheet" href="<?= urh_v('assets/property-theme/css/popup.css') ?>">
    <link rel="stylesheet" href="<?= urh_v('assets/style.css') ?>">

    
    
</head>
<body class="property-detail-page myra-garden-page urhome-brand">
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
<main class="myra-gardens-phase2">
    <section class="mgp-hero" aria-label="Mawar Idaman Phase 2">
        <img src="assets/MAWAR%20IDAMAN/1.grandis-front.jpg"
            alt="Artist's impression of homes at Mawar Idaman Phase 2">
    </section>

    <section class="mgp-intro">
        <div class="mgp-content">
            <h1>Discover Comfort Amidst<br>Harmonious Living</h1>
            <p>Unveiling the newest addition to Mawar Idaman—a warm and inviting terrace that embodies all your dreams. Nestled in a prime location with seamless connectivity, this tranquil, secure, and green community offers the sanctuary you've been seeking, where picturesque views seamlessly intertwine with a deeply enriching lifestyle.</p>
            <div class="mgp-features">
                <img src="assets/MAWAR%20IDAMAN/backlane.png" alt="Back lane garden">
                <img src="assets/MAWAR%20IDAMAN/gated-guarded.png" alt="Gated and guarded community">
                <img src="assets/MAWAR%20IDAMAN/exclusive-clubhouse.png" alt="Exclusive clubhouse">
                <img src="assets/MAWAR%20IDAMAN/unique-layout.png" alt="Unique home layout">
                <img src="assets/MAWAR%20IDAMAN/access.png" alt="Convenient accessibility">
            </div>
        </div>
    </section>

    <section class="mgp-homes" id="unit-plan">
        <div class="mgp-content">
            <h2>Select Your Desired Home</h2>
            <div class="mgp-home-options" role="group" aria-label="Select a home type">
                <button class="mgp-home-option" type="button" data-home="venosa" aria-pressed="false">
                    <img src="assets/MAWAR%20IDAMAN/venosa.png" alt="Venosa homes">
                    <span>VENOSA</span>
                </button>
                <button class="mgp-home-option is-active" type="button" data-home="grandis" aria-pressed="true">
                    <img src="assets/MAWAR%20IDAMAN/grandis.png" alt="Grandis homes">
                    <span>GRANDIS</span>
                </button>
            </div>

            <div class="mgp-plans">
                <div class="mgp-plan-view">
                    <h3>Floor Plan</h3>
                    <div class="mgp-plan-pictures">
                        <figure>
                            <figcaption>GROUND FLOOR</figcaption>
                            <img data-plan="venosa-2d" src="assets/MAWAR%20IDAMAN/venosa_whole.png" alt="Venosa ground and first floor plan" hidden>
                            <img data-plan="grandis-2d" src="assets/MAWAR%20IDAMAN/grandis_whole.png" alt="Grandis ground and first floor plan">
                            <img data-plan="venosa-3d" src="assets/MAWAR%20IDAMAN/dummy3d_venosa.png" alt="Venosa 3D floor plan" hidden>
                            <img data-plan="grandis-3d" src="assets/MAWAR%20IDAMAN/dummy3d_grandis.png" alt="Grandis 3D floor plan" hidden>
                        </figure>
                    </div>
                    <div class="mgp-plan-tabs" role="group" aria-label="Floor plan view">
                        <button class="is-active" type="button" data-view="2d">2D Floor Plan</button>
                        <button type="button" data-view="3d">3D Floor Plan</button>
                    </div>
                    <p class="mgp-home-facts" data-home-facts>LAND SIZE: 20' X 70'<br>BUILT-UP SIZE: 2,157 SQFT<br>4 BEDROOMS, 3 BATHROOMS</p>
                </div>

                <div class="mgp-calculator">
                    <h3>Calculator</h3>
                    <p>Calculate the required amount to own this property.</p>
                    <p class="mgp-price-label">Starting Selling Price RM845,400</p>
                    <span class="mgp-monthly-label" style="display:block;margin:2px 0 12px">All prices include SST</span>
                    <strong class="mgp-monthly" data-calc-monthly>RM 3,343.81</strong>
                    <span class="mgp-monthly-label">MONTHLY INSTALMENT</span>
                    <label class="mgp-select-label" for="mgp-home-type">Home type</label>
                    <select id="mgp-home-type">
                        <option value="grandis">Grandis</option>
                        <option value="venosa">Venosa</option>
                    </select>
                    <div class="mgp-calculator-values">
                        <label>Built-up Area <span data-calc-area>2,157 sqft</span></label>
                        <label>Down Payment <span>10%</span></label>
                        <label>Loan Amount <span data-calc-loan>RM760,860.00</span></label>
                        <label>Loan Tenure (Years) <span>35</span></label>
                        <label>Interest <span>3.5%</span></label>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="mgp-siteplan">
        <div class="mgp-content">
            <h2>Site Plan</h2>
            <div class="mgp-siteplan-layout">
                <a href="assets/MAWAR%20IDAMAN/siteplan.png" target="_blank" rel="noopener">
                    <img src="assets/MAWAR%20IDAMAN/siteplan.png" alt="Mawar Idaman Phase 2 site plan">
                </a>
                <aside class="mgp-legend">
                    <h3>LEGEND</h3>
                    <p><span></span> Venosa</p>
                    <p><span></span> Grandis</p>
                </aside>
            </div>
        </div>
    </section>

    <section class="mgp-reference-section">
        <div class="mgp-content">
            <h2>Master Plan</h2>
            <div class="mgp-map-layout">
                <a class="mgp-map-art" href="assets/MAWAR%20IDAMAN/masterplan-pop.jpg" target="_blank" rel="noopener">
                    <img src="assets/MAWAR%20IDAMAN/masterplan.png" alt="Mawar Idaman township master plan">
                </a>
                <aside class="mgp-map-legend">
                    <h3>LEGEND</h3>
                    <p><i class="mgp-swatch mgp-swatch-clubhouse"></i> Clubhouse</p>
                    <p><i class="mgp-swatch mgp-swatch-phase-one"></i> Phase 1 (Fully sold)</p>
                    <p><i class="mgp-swatch mgp-swatch-phase-three"></i> Phase 3</p>
                    <p><i class="mgp-swatch mgp-swatch-phase-one-b"></i> Phase 1B (Fully sold)</p>
                    <p><i class="mgp-swatch mgp-swatch-phase-four"></i> Phase 4</p>
                    <p><i class="mgp-swatch mgp-swatch-phase-two"></i> Phase 2 (Available now)</p>
                    <p><i class="mgp-swatch mgp-swatch-phase-five"></i> Phase 5</p>
                </aside>
            </div>
        </div>
    </section>

    <section class="mgp-reference-section">
        <div class="mgp-content">
            <h2>The Clubhouse</h2>
            <div class="mgp-map-layout mgp-clubhouse-layout">
                <aside class="mgp-map-legend mgp-clubhouse-legend">
                    <h3>LEGEND</h3>
                    <ol>
                        <li>Clubhouse Entrance</li>
                        <li>Garden Walk / Gym Garden</li>
                        <li>Kemboja Cafe &amp; Terrace</li>
                        <li>Teratai Viewing Deck</li>
                        <li>Chempaka Relax Cove</li>
                        <li>Myra's Mini Orchards</li>
                        <li>Edible Garden</li>
                        <li>Bungor Grove</li>
                        <li>Rimba Campsite</li>
                        <li>Garden Rest Area</li>
                        <li>Surau</li>
                        <li>Education Area</li>
                        <li>Multifunctional Hall</li>
                        <li>Gym, pool and changing room</li>
                        <li>Outdoor facilities</li>
                    </ol>
                </aside>
                <a class="mgp-map-art" href="assets/MAWAR%20IDAMAN/clubhouseplan-full-2024.png" target="_blank" rel="noopener">
                    <img src="assets/MAWAR%20IDAMAN/clubhouseplan2024-.png" alt="Mawar Idaman clubhouse plan and facilities">
                </a>
            </div>
        </div>
    </section>

    <section class="mgp-reference-section mgp-location-section" id="location">
        <div class="mgp-content">
            <h2>The Location</h2>
            <p class="mgp-location-intro">A well-connected community with great accessibility to major highways such as LATAR, Guthrie, and North-South Expressway that will lead you to the major city centers. Your daily commute just got a lot more convenient!</p>
            <div class="mgp-map-layout mgp-location-layout">
                <aside class="mgp-map-legend mgp-road-legend">
                    <p><img src="assets/MAWAR%20IDAMAN/icons/road1.png" alt=""> LATAR / North-South / Guthrie Corridor Expressway</p>
                    <p><img src="assets/MAWAR%20IDAMAN/icons/road2.png" alt=""> KTM Line: Tanjung Malim – Subang Jaya, Klang</p>
                    <p><img src="assets/MAWAR%20IDAMAN/icons/road3.png" alt=""> MRT SBK Line: Sungai Buloh – Bintang, Maluri, Kajang</p>
                    <p><img src="assets/MAWAR%20IDAMAN/icons/road4.png" alt=""> MRT SPP Line: Sungai Buloh – KLCC, Bandar Malaysia, Serdang, Putrajaya Sentral</p>
                    <p><img src="assets/MAWAR%20IDAMAN/icons/road5.png" alt=""> Main road</p>
                </aside>
                <a class="mgp-map-art" href="assets/MAWAR%20IDAMAN/mg-maps-2024.jpg" target="_blank" rel="noopener">
                    <img src="assets/MAWAR%20IDAMAN/mg-maps-2024-transparent.png" alt="Mawar Idaman location and transport map">
                </a>
            </div>
            <div class="mgp-connectivity">
                <h3>Excellent Connectivity</h3>
                <div class="mgp-connectivity-list">
                    <div><strong>SUNGAI BULOH</strong><span>Mawar Idaman</span></div>
                    <div><strong>17KM</strong><span>Rawang</span></div>
                    <div><strong>25KM</strong><span>Damansara</span></div>
                    <div><strong>35KM</strong><span>Subang</span></div>
                    <div><strong>37KM</strong><span>Bangsar</span></div>
                    <div><strong>39KM</strong><span>KL</span></div>
                </div>
            </div>
        </div>
    </section>

    <section class="mgp-gallery" id="gallery">
        <div class="mgp-content">
            <h2>Gallery</h2>
            <div class="mgp-gallery-feature">
                <button type="button" aria-label="Previous image" data-gallery-step="-1">&#10094;</button>
                <img data-gallery-main src="assets/MAWAR%20IDAMAN/1.grandis-front.jpg" alt="Mawar Idaman homes">
                <button type="button" aria-label="Next image" data-gallery-step="1">&#10095;</button>
            </div>
            <div class="mgp-gallery-thumbnails">
                <button type="button" aria-label="Show Grandis homes"><img src="assets/MAWAR%20IDAMAN/1.grandis-front.jpg" alt=""></button>
                <button type="button" aria-label="Show Grandis site"><img src="assets/MAWAR%20IDAMAN/2.grandis-site.jpg" alt=""></button>
                <button type="button" aria-label="Show Venosa homes"><img src="assets/MAWAR%20IDAMAN/3.venosa-front.jpg" alt=""></button>
                <button type="button" aria-label="Show Venosa side view"><img src="assets/MAWAR%20IDAMAN/4.venosa-side.jpg" alt=""></button>
                <button type="button" aria-label="Show community playground"><img src="assets/MAWAR%20IDAMAN/5.playground-day.jpg" alt=""></button>
            </div>
        </div>
    </section>


</main>
<script>
    document.addEventListener("DOMContentLoaded", function () {
        const homeButtons = document.querySelectorAll(".mgp-home-option");
        const floorImages = document.querySelectorAll("[data-plan]");
        const planTabs = document.querySelectorAll(".mgp-plan-tabs button");
        const facts = document.querySelector("[data-home-facts]");
        const homeSelect = document.getElementById("mgp-home-type");
        let selectedHome = "grandis";
        let selectedView = "2d";

        function updateFloorplan() {
            floorImages.forEach(function (image) {
                image.hidden = image.dataset.plan === selectedHome + "-" + selectedView ? false : true;
            });
        }

        function selectHome(home) {
            selectedHome = home;
            homeButtons.forEach(function (button) {
                const active = button.dataset.home === home;
                button.classList.toggle("is-active", active);
                button.setAttribute("aria-pressed", String(active));
            });
            facts.innerHTML = home === "grandis"
                ? "LAND SIZE: 20' X 70'<br>BUILT-UP SIZE: 2,157 SQFT<br>4 BEDROOMS, 3 BATHROOMS"
                : "LAND SIZE: 20' X 70'<br>BUILT-UP SIZE: 1,854 - 2,121 SQFT<br>4 BEDROOMS, 3 BATHROOMS";
            homeSelect.value = home;
            document.querySelector("[data-calc-area]").textContent = home === "grandis" ? "2,157 sqft" : "1,854 - 2,121 sqft";
            document.querySelector("[data-calc-monthly]").textContent = home === "grandis" ? "RM 3,343.81" : "RM 2,810.54";
            document.querySelector("[data-calc-loan]").textContent = home === "grandis" ? "RM760,860.00" : "RM666,630.00";
            document.querySelector(".mgp-price-label").textContent = home === "grandis"
                ? "Starting Selling Price RM845,400"
                : "Starting Selling Price RM740,700";
            updateFloorplan();
        }

        homeButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                selectHome(button.dataset.home);
            });
        });
        homeSelect.addEventListener("change", function () {
            selectHome(homeSelect.value);
        });
        planTabs.forEach(function (button) {
            button.addEventListener("click", function () {
                selectedView = button.dataset.view;
                planTabs.forEach(function (tab) {
                    tab.classList.toggle("is-active", tab === button);
                });
                updateFloorplan();
            });
        });

        const galleryItems = Array.from(document.querySelectorAll(".mgp-gallery-thumbnails img"));
        const galleryMain = document.querySelector("[data-gallery-main]");
        let galleryIndex = 0;
        function showGalleryImage(index) {
            galleryIndex = (index + galleryItems.length) % galleryItems.length;
            galleryMain.src = galleryItems[galleryIndex].src;
        }
        document.querySelectorAll("[data-gallery-step]").forEach(function (button) {
            button.addEventListener("click", function () {
                showGalleryImage(galleryIndex + Number(button.dataset.galleryStep));
            });
        });
        galleryItems.forEach(function (image, index) {
            image.parentElement.addEventListener("click", function () {
                showGalleryImage(index);
            });
        });

        selectHome("grandis");
        updateFloorplan();
        if (window.location.hash === "#3d-v1") {
            selectedView = "3d";
            planTabs.forEach(function (tab) {
                tab.classList.toggle("is-active", tab.dataset.view === "3d");
            });
            updateFloorplan();
        }
    });
</script>
<header class="header01 d-flex flex-column  justify-content-between">

    <div class="container-fluid ez_container h01 d-flex flex-column justify-content-around pb-0 pb-md-5">
        <div class="row h-100 justify-content-center align-items-middle ">
            <div
                class="col-12 col-md-12 d-flex flex-column pt-3 pt-md-2 ps-3 ps-md-5 justify-content-center align-items-start">
                <h1 class="title_01 ps-0 ps-md-5">Kediaman Idaman untuk</h1>
                <h1 class="title_01 ps-0 ps-md-5">Kehidupan Ideal Anda</h1>
                <span class="ps-0 ps-md-5"><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>
                <p class="ps-0 ps-md-5 pt-3 slider_text_size ">Dilindungi bukit menghijau, Mawar Idaman menawarkan aman
                    permai yang anda mahukan. Dengan lokasi strategik bersebelahan Putrajaya dan kemudahan sekitar,
                    kehidupan serba lengkap adalah milik anda!</p>
            </div>
        </div>
    </div>
    <div
        class="container-fluid ez_container h02 header02  pt-1 pt-md-0 pb-1 pb-md-0 d-flex flex-row   justify-content-end align-items-end">
        <div class="row">
            <div class="col-12 col-md-12 pb-3 ">
                <span class="title_07 white">*Lakaran Artis</span>
            </div>
        </div>
    </div>



</header>
    <!-- Loader -->
    <span id="loader">
        <div id="modal" class="modal-loader">
    <div class="modal-loader-content">
        <div class="img-wrapper">
            <img class="logo " src="assets/MAWAR IDAMAN/MAWAR IDAMAN LOGO.png" alt="Mawar Idaman" />
        </div>
        <div class="loading"></div>

    </div>
</div>    </span>


    <!-- Intro 01 plan -->
    <span id="intro">
        <div class="container-fluid ">
    <div class="row">
        <div class="col-12 col-md-6 ez_container_left d-flex flex-column flex-md-row justify-content-center align-items-center py-5">

            <img class="p-1" height="123px" src="assets/MAWAR IDAMAN/MAWAR IDAMAN LOGO.png" alt="Mawar Idaman" />

            <div class="justify-content-center align-items-center px-3 pb-2">
                <h2 class="title_02 desktop_only">Rumah Idaman,</h2>
                <h2 class="title_02 desktop_only">Milik Setiap Keluarga</h2>
                <h2 class="title_02 mobile_only text-center align-items-center pt-2">Rumah Idaman, Milik Setiap Keluarga</h2>
                <a class="nav-link-deskop_btn desktop_only " href="#syarat">Semak Kelayakan</a>
            </div>
        </div>
        <div class="col-12 col-md-6 blue_bg  ez_container_right px-5 py-5 ">
            <p class="white">Rumah Idaman adalah sebuah inisiatif kerajaan Selangor, khusus untuk membantu rakyat Selangor memiliki rumah pertama mereka. Rumah Idaman dilengkapi dengan;</p>
            <div class="row d-flex flex-row pt-4 pt-md-5 pb-3 pe-0 pe-md-5 ">
                <div class="col-4 py-3 py-md-0 col-md-2 d-flex justify-content-center align-items-center">
                    <img style="height:100px" src="assets/ANGGERIK%20PARK/icons/tv.png" />
                </div>
                <div class="col-4 py-3 py-md-0 col-md-2 d-flex justify-content-center align-items-center">
                    <img style="height:100px" src="assets/ANGGERIK%20PARK/icons/kabinet.png" />
                </div>
                <div class="col-4 py-3 py-md-0 col-md-2 d-flex justify-content-center align-items-center">
                    <img style="height:100px" src="assets/ANGGERIK%20PARK/icons/peti_sejuk.png" />
                </div>
                <div class="col-4 py-3 py-md-0 col-md-2 d-flex justify-content-center align-items-center">
                    <img style="height:100px" src="assets/ANGGERIK%20PARK/icons/pemanas.png" />
                </div>
                <div class="col-4 py-3 py-md-0 col-md-2 d-flex justify-content-center align-items-center">
                    <img style="height:100px" src="assets/ANGGERIK%20PARK/icons/almari.png" />
                </div>
                <div class="col-4 py-3 py-md-0 col-md-2 d-flex justify-content-center align-items-center">
                    <img style="height:100px" src="assets/ANGGERIK%20PARK/icons/penyaman_udara.png" />
                </div>
            </div>
            <a class="nav-link-deskop_btn mobile_only justify-content-center align-items-center" href="#syarat">Semak Kelayakan</a>
        </div>
    </div>
</div>    </span>

    <!-- Intro 02 plan -->
    <span id="intro2">
        <!-- desktop -->

<div class="container-fluid row_01_a desktop_only">
    <div class="row d-flex flex-column justify-content-between h-100">

        <div class="col-12 col-md-12 d-flex flex-row   justify-content-end align-items-end ez_container_right py-5">
            <span class="title_07 ">*Lakaran Artis</span>
        </div>

        <div class="col-12 col-md-12 ez_container_right d-flex flex-row justify-content-end align-items-center py-5  ">

            <div class="row d-flex w-100">
                <div class="col-6 col-md-7"></div>
                <div class="col-6 col-md-5 ps-4">
                    <div class="justify-content-center align-items-center  pb-2 ">
                        <h2 class="title_02 white">Istimewa Mawar Idaman</h2>
                        <span class=""><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>
                        <div class="row pt-4">
                            <div class="col-3 col-md-3 d-flex flex-column align-items-center text-center">
                                <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%201.png" />
                                <p class="white pt-2">Malay Reserve Land</p>
                            </div>
                            <div class="col-3 col-md-3 d-flex flex-column align-items-center text-center">
                                <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%202.png" />
                                <p class="white pt-2">Berperabot Separa</p>
                            </div>
                            <div class="col-3 col-md-3 d-flex flex-column align-items-center text-center">
                                <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%203.png" />
                                <p class="white pt-2">Berpagar & Berpengawal</p>
                            </div>
                            <div class="col-3 col-md-3 d-flex flex-column align-items-center text-center">
                                <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%204.png" />
                                <p class="white pt-2">5 km daripada Putrajaya</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </div>


    </div>
</div>

<!-- mobile -->

<div class="container-fluid row_01_a mobile_only">
    <div class="row d-flex flex-column justify-content-between h-100">

        <div class="col-12 col-md-12 ez_container d-flex flex-column justify-content-end align-items-center py-5 ">

            <div class="justify-content-center align-items-start pb-2 w-100 px-2">
                <h2 class="title_02 ps-4">Istimewa Mawar Idaman</h2>
                <span class="ps-4"><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>
                <div class="row pt-3">
                    <div class="col-6  py-3 d-flex flex-column align-items-center text-center">
                        <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%201.png" />
                        <p class="pt-2">Malay Reserve Land</p>
                    </div>
                    <div class="col-6  py-3 d-flex flex-column align-items-center text-center">
                        <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%202.png" />
                        <p class="pt-2">Berperabot Separa</p>
                    </div>
                    <div class="col-6  py-3 d-flex flex-column align-items-center text-center">
                        <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%203.png" />
                        <p class="pt-2">Berpagar & Berpengawal</p>
                    </div>
                    <div class="col-6  py-3 d-flex flex-column align-items-center text-center">
                        <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%204.png" />
                        <p class="pt-2">5 km daripada Putrajaya</p>
                    </div>
                </div>
            </div>

        </div>


        <div class="col-12 col-md-12 d-flex flex-row   justify-content-end align-items-end ez_container_right py-5 white">
            *Lakaran Artis
        </div>



    </div>
</div>    </span>


    <!-- Pelan Tapak -->
    <span id="floor">
        <!-- desktop -->
<div class="container-fluid ez_container py-5 desktop_only">
    <div class="row pt-3">
        <div class="col col-md-6 d-flex flex-column justify-content-center align-items-start">
            <h2 class="title_02">Site Plan</h2>
            <span class="pb-5"><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>

            <ul class="numbered-list ">
                <li><span>Gim Luaran</span></li>
                <li><span>Buaian</span></li>
                <li><span>Surau</span></li>
                <li><span>Tadika</span></li>
                <li><span>Multipurpose Hall</span></li>
                <li><span>Gelanggang Serbaguna <br />(Badminton & Takraw)</span></li>
                <li><span>Taman Permainan <br />Kanak-Kanak</span></li>
                <li><span>Gim OKU</span></li>
                <li><span>Pavillion</span></li>
                <li><span>Management Office</span></li>
            </ul>
        </div>

        <div class="col col-md-6 px-5">
            <span class="">
                <a href="assets/ANGGERIK%20PARK/pelan_tapak.png" data-lightbox="location_unique">
                    <img class="img-fluid" src="assets/ANGGERIK%20PARK/pelan_tapak.png" />
                </a>
            </span>
        </div>
    </div>
</div>

<!-- mobile -->

<div class="container-fluid ez_container py-5 mobile_only">
    <div class="row pt-3 ps-1">
        <div class="col-12 col-md-12 d-flex flex-column justify-content-center align-items-start">
            <h2 class="title_02 ps-4">Site Plan</h2>
            <span class="pb-5 ps-4"><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>
            <span class="">
                <a href="assets/ANGGERIK%20PARK/pelan_tapak.png" data-lightbox="location_m_unique">
                    <img class="img-fluid" src="assets/ANGGERIK%20PARK/pelan_tapak.png" />
                </a>
            </span>
            <ul class="numbered-list pt-5">
                <li><span>Gim Luaran</span></li>
                <li><span>Buaian</span></li>
                <li><span>Surau</span></li>
                <li><span>Tadika</span></li>
                <li><span>Multipurpose Hall</span></li>
                <li><span>Gelanggang Serbaguna <br />(Badminton & Takraw)</span></li>
                <li><span>Taman Permainan <br />Kanak-Kanak</span></li>
                <li><span>Gim OKU</span></li>
                <li><span>Pavillion</span></li>
                <li><span>Management Office</span></li>
            </ul>
        </div>
        <div class="col col-md-6 px-5">

        </div>
    </div>
</div>

<!-- desktop gallery section -->
<div class="container-fluid  px-3 py-3 px-md-5 py-md-5" id="galeri">
    <div class="carousel-container">
        <button class="carousel-button prev-btn">&#10094;</button>
        <div class="carousel-track" id="carouselTrack">
            <div class="carousel-slide">
                <a href="assets/ANGGERIK%20PARK/gallery_bedroom_2_final_render-02_140525.jpg" data-fancybox="d-gallery"
                    data-caption="Bilik Utama">
                    <img src="assets/ANGGERIK%20PARK/gallery_bedroom_2_final_render-02_140525.jpg"
                        alt="masterbedroom image">
                </a>
            </div>
            <div class="carousel-slide">
                <a href="assets/ANGGERIK%20PARK/gallery_living_room_2_final_render-01_140525.jpg"
                    data-fancybox="d-gallery" data-caption="Ruang Tamu">
                    <img src="assets/ANGGERIK%20PARK/gallery_living_room_2_final_render-01_140525.jpg"
                        alt="living room">
                </a>
            </div>
            <div class="carousel-slide">
                <a href="assets/ANGGERIK%20PARK/gallery_kindergarten_2_final_render-03_140525.jpg"
                    data-fancybox="d-gallery" data-caption="Tadika">
                    <img src="assets/ANGGERIK%20PARK/gallery_kindergarten_2_final_render-03_140525.jpg"
                        alt="kindergarten">
                </a>
            </div>
            <div class="carousel-slide">
                <a href="assets/ANGGERIK%20PARK/gallery_playground_2_final_render-04_140525.jpg"
                    data-fancybox="d-gallery" data-caption="Taman Permainan">
                    <img src="assets/ANGGERIK%20PARK/gallery_playground_2_final_render-04_140525.jpg" alt="playground">
                </a>
            </div>
        </div>
        <button class="carousel-button next-btn">&#10095;</button>
    </div>
</div>

<!-- mobile gallery section -->
<!-- <div class="container-fluid py-3 px-3 mobile_only" id="galeri">
    <div class="carousel-container">
        <button class="carousel-button prev-btn">&#10094;</button>
        <div class="carousel-track" id="carouselTrack">
            <div class="carousel-slide">
                <a href="assets/ANGGERIK%20PARK/gallery_bedroom_2_final_render-02_140525.jpg" data-fancybox="d-gallery"
                    data-caption="Master Bedroom">
                    <img src="assets/ANGGERIK%20PARK/gallery_bedroom_2_final_render-02_140525.jpg"
                        alt="masterbedroom image">
                </a>
            </div>
            <div class="carousel-slide">
                <a href="assets/ANGGERIK%20PARK/gallery_living_room_2_final_render-01_140525.jpg"
                    data-fancybox="d-gallery" data-caption="Living Room">
                    <img src="assets/ANGGERIK%20PARK/gallery_living_room_2_final_render-01_140525.jpg"
                        alt="living room">
                </a>
            </div>
            <div class="carousel-slide">
                <a href="assets/ANGGERIK%20PARK/gallery_kindergarten_2_final_render-03_140525.jpg"
                    data-fancybox="d-gallery" data-caption="Kindergarten">
                    <img src="assets/ANGGERIK%20PARK/gallery_kindergarten_2_final_render-03_140525.jpg"
                        alt="kindergarten">
                </a>
            </div>
            <div class="carousel-slide">
                <a href="assets/ANGGERIK%20PARK/gallery_playground_2_final_render-04_140525.jpg"
                    data-fancybox="d-gallery" data-caption="Playground">
                    <img src="assets/ANGGERIK%20PARK/gallery_playground_2_final_render-04_140525.jpg" alt="playground">
                </a>
            </div>
        </div>
        <button class="carousel-button next-btn">&#10095;</button>
    </div>
</div> -->


<!-- desktop -->
<div class="container-fluid ez_container desktop_only">
    <div class="row pt-3 px-5">
        <div class="col col-md-6 px-5">
            <a href="assets/ANGGERIK%20PARK/Jenis_A.png" data-lightbox="jenis_a_unique">
                <img class="img-fluid px-5" src="assets/ANGGERIK%20PARK/Jenis_A.png" />
            </a>
        </div>
        <div class="col col-md-6 px-5 border-red-left">
            <a href="assets/ANGGERIK%20PARK/Jenis_A_oku.png" data-lightbox="jenis_a_oku_unique">
                <img class="img-fluid px-5" src="assets/ANGGERIK%20PARK/Jenis_A_oku.png" />
            </a>
        </div>
    </div>
</div>

<div class="container-fluid ez_container py-0 row_02_a position-relative desktop_only">
    <div class="row py-0 pb-3 position-absolute bottom-0 end-0 me-5">
        <div class="col-12 col-md-12 d-flex flex-row justify-content-end align-items-end py-3">
            <span class="title_07">*Lakaran Artis</span>
        </div>
    </div>
</div>

<div class="container-fluid ez_container py-0 row_02_a mobile_only_banner">
    <div class="row py-0 pb-5">
        <div class="col-12 col-md-12 d-flex flex-row   justify-content-end align-items-end  py-3">
            <span class="title_07">*Lakaran Artis</span>
        </div>
    </div>
</div>

<script>
    const track = document.getElementById("carouselTrack");
    const slides = document.querySelectorAll(".carousel-slide");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");

    let index = 0;

    function updateCarousel() {
        track.style.transform = `translateX(-${index * 100}%)`;
    }

    nextBtn.addEventListener("click", () => {
        if (index < slides.length - 1) {
            index++;
        } else {
            index = 0; // Loop back to first
        }
        updateCarousel();
    });

    prevBtn.addEventListener("click", () => {
        if (index > 0) {
            index--;
        } else {
            index = slides.length - 1; // Loop to last
        }
        updateCarousel();
    });

    // Optional: swipe gesture for mobile
    let startX = 0;
    track.addEventListener("touchstart", (e) => startX = e.touches[0].clientX);
    track.addEventListener("touchend", (e) => {
        let endX = e.changedTouches[0].clientX;
        if (startX - endX > 50) nextBtn.click();
        else if (endX - startX > 50) prevBtn.click();
    });
</script>    </span>
    

    <!-- Lokasi Strategik -->
    <span id="lokasi">
        <div class="container-fluid ez_container pt-5 pb-2 pt-md-5 pb-md-5 " >
    <div class="row pt-3 pb-4 lokasi-strategik-map ">
        <div class="col col-md-7 px-5 d-flex flex-column justify-content-center align-items-start desktop_only">
            <span class="">
                <a href="assets/ANGGERIK%20PARK/fancy_location_map_140525.jpg"  data-lightbox="location"><img
                        class="img-fluid" src="assets/MAWAR%20IDAMAN/location_map_transparent_140525.png"
                        alt="amenities map" /></a>
            </span>
        </div>
        <div class="col col-md-5 d-flex flex-column justify-content-center align-items-start">
            <h2 class="title_02 ps-3 ps-md-0">Strategic Location</h2>
            <span class="pb-4 ps-3 ps-md-0"><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>

            <span class="mobile_only pt-3">
                <a href="assets/ANGGERIK%20PARK/fancy_location_map_140525.jpg" data-lightbox="location_map_unique"><img
                        class="img-fluid" src="assets/MAWAR%20IDAMAN/location_map_transparent_140525.png"
                        alt="amenities map" /></a>
            </span>


            <!-- Desktop  -->

            <div class="row w-100 ps-2 py-2 desktop_only">
                <div class="col-3 col-md-3 px-0">
                    <div class="distance-item">
                        <div class="circle">5 <span>km</span></div>
                    </div>
                    <p class="px-2 text-wrap text-break" style="text-align: center;">Putrajaya</p>
                </div>

                <div class="col-3 col-md-3 px-0">
                    <div class="distance-item">
                        <div class="circle">13 <span>km</span></div>
                    </div>
                    <p class="px-2 text-wrap text-break" style="text-align: center;">Bangi</p>
                </div>

                <div class="col-3 col-md-3 px-0">
                    <div class="distance-item">
                        <div class="circle">14 <span>km</span></div>
                    </div>
                    <p class="px-2 text-wrap text-break" style="text-align: center;">Cyberjaya / Serdang / Dengkil</p>
                </div>




                <div class="col-3 col-md-3 px-0">
                    <div class="distance-item w-100" style="width: 4vw;height: 4vw;">&nbsp;</div>
                </div>
            </div>

            <div class="row w-100 ps-2 py-2 desktop_only">
                <div class="col-3 col-md-3 px-0">
                    <div class="distance-item w-100" style="width: 4vw;height: 4vw;">&nbsp;</div>
                </div>

                <div class="col-3 col-md-3 px-0">
                    <div class="distance-item">
                        <div class="circle">20 <span>km</span></div>
                    </div>
                    <p class="px-2 text-wrap text-break" style="text-align: center;">Kajang / Balakong / Seri Kembangan
                    </p>
                </div>

                <div class="col-3 col-md-3 px-0">
                    <div class="distance-item">
                        <div class="circle">31 <span>km</span></div>
                    </div>
                    <p class="px-2 text-wrap text-break" style="text-align: center;">Puchong</p>
                </div>

                <div class="col-3 col-md-3 px-0">
                    <div class="distance-item">
                        <div class="circle">33 <span>km</span></div>
                    </div>
                    <p class="px-2 text-wrap text-break" style="text-align: center;">KLIA / KLIA2 / Sepang</p>
                </div>
            </div>

            <div class="row desktop_only">
                <div class="col-12 col-md-12">
                    <h2 class="title_03 pt-3">Kemudahan Akses Lebuhraya</h2>
                </div>
                <div class="col-12 col-md-6">
                    <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                            class="ps-2 text-brand1">Projek Lebuhraya Utara Selatan (PLUS)</span></div>
                    <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                            class="ps-2 text-brand1">Lebuhraya Kuala Lumpur-Putrajaya (MEX)</span></div>
                    <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                            class="ps-2 text-brand1">Lebuhraya Kajang-Seremban (LEKAS)</span></div>
                </div>
                <div class="col-12 col-md-6">
                    <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                            class="ps-2 text-brand1">Expressway Lingkaran Tengah (ELITE)</span></div>
                    <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                            class="ps-2 text-brand1">Sistem Lingkaran Lebuhraya Kajang (SILK)</span></div>
                </div>
            </div>


        </div>
    </div>

</div>


<div class="container-fluid pb-5 mobile_only d-flex flex-column justify-content-center align-items-start mx-0">

    <!-- Mobile  -->
    <div class="row w-100 py-2 mx-0">
        <div class="col-1 col-md-1 px-0">
            <div class="distance-item w-100" style="height: 20vw;">&nbsp;</div>
        </div>
        <div class="col-3 col-md-3 px-0">
            <div class="distance-item">
                <div class="circle">5 <span>km</span></div>
            </div>
            <p class="px-2 text-wrap text-break" style="text-align: center; font-size: 0.65em;">Putrajaya</p>
        </div>

        <div class="col-3 col-md-3 px-0">
            <div class="distance-item">
                <div class="circle">13 <span>km</span></div>
            </div>
            <p class="px-2 text-wrap text-break" style="text-align: center; font-size: 0.65em;">Bangi</p>
        </div>

        <div class="col-3 col-md-3 px-0">
            <div class="distance-item">
                <div class="circle">14 <span>km</span></div>
            </div>
            <p class="px-2 text-wrap text-break" style="text-align: center; font-size: 0.65em;">Cyberjaya / Serdang /
                Dengkil</p>
        </div>
        <div class="col-2 col-md-2 px-0">
            <div class="distance-item w-100" style="height: 20vw;">&nbsp;</div>
        </div>
    </div>

    <div class="row w-100 py-2 mx-0">
        <div class="col-2 col-md-2 px-0">
            <div class="distance-item w-100" style="height: 20vw;">&nbsp;</div>
        </div>

        <div class="col-3 col-md-3 px-0">
            <div class="distance-item">
                <div class="circle">20 <span>km</span></div>
            </div>
            <p class="px-2 text-wrap text-break" style="text-align: center; font-size: 0.65em;">Kajang / Balakong / Seri
                Kembangan</p>
        </div>
        
        <div class="col-3 col-md-3 px-0">
            <div class="distance-item">
                <div class="circle">31 <span>km</span></div>
            </div>
            <p class="px-2 text-wrap text-break" style="text-align: center; font-size: 0.65em;">Puchong</p>
        </div>


        <div class="col-3 col-md-3 px-0">
            <div class="distance-item">
                <div class="circle">33 <span>km</span></div>
            </div>
            <p class="px-2 text-wrap text-break" style="text-align: center;  font-size: 0.65em;">KLIA / KLIA2 / Sepang
            </p>
        </div>
        <div class="col-1 col-md-1 px-0">
            <div class="distance-item w-100" style="height: 20vw;">&nbsp;</div>
        </div>
    </div>


    <div class="row px-4 pt-4">
        <div class="col-12 col-md-12">
            <h2 class="title_03 pt-3">Kemudahan Akses Lebuhraya</h2>
        </div>
        <div class="col-12 col-md-6">
            <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                    class="ps-2 text-brand1">Projek Lebuhraya Utara Selatan (PLUS)</span></div>
            <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                    class="ps-2 text-brand1">Lebuhraya Kuala Lumpur-Putrajaya (MEX)</span></div>
            <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                    class="ps-2 text-brand1">Lebuhraya Kajang-Seremban (LEKAS)</span></div>
        </div>
        <div class="col-12 col-md-6">
            <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                    class="ps-2 text-brand1">Expressway Lingkaran Tengah (ELITE)</span></div>
            <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                    class="ps-2 text-brand1">Sistem Lingkaran Lebuhraya Kajang (SILK)</span></div>
        </div>
    </div>
</div>    </span>

    <!-- Syarat Kelayakan -->
    <span id="syarat">
        <div class="container-fluid ">
    <div class="row">

        <div class="col-12 col-md-6 blue_bg ez_container_left px-5 py-5 ">

            <h2 class="title_02 white pt-5">Syarat Kelayakan Rumah Idaman</h2>
            <span class=""><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>

            <div class="row py-5">
                <div class="col-12 col-md-6 pe-4">
                    <div class="row py-3">
                        <div class="col-3 col-md-3 "><img class="img-fluid" src="assets/ANGGERIK%20PARK/icons/icon-warganegara.png" /></div>
                        <div class="col-9 col-md-9 white">Pemohon dan pasangan merupakan warganegara Malaysia</div>
                    </div>
                    <div class="row py-3">
                        <div class="col-3 col-md-3 "><img class="img-fluid" src="assets/ANGGERIK%20PARK/icons/icon-umur18.png" /></div>
                        <div class="col-9 col-md-9 white">Berumur 18 tahun ke atas</div>
                    </div>
                    <div class="row py-3">
                        <div class="col-3 col-md-3 "><img class="img-fluid" src="assets/ANGGERIK%20PARK/icons/icon-pendapatan.png" /></div>
                        <div class="col-9 col-md-9 white">Pendapatan isi rumah (suami dan isteri) tidak melebihi RM14,500</div>
                    </div>

                </div>
                <div class="col-12 col-md-6 ps-1 ps-md-4">
                    <div class="row py-3">
                        <div class="col-3 col-md-3 "><img class="img-fluid" src="assets/ANGGERIK%20PARK/icons/icon-kebenaran.png" /></div>
                        <div class="col-9 col-md-9 white">Moratorium 5 tahun dari Perjanjian Jual-Beli dengan kebenaran Pihak Berkuasa Negeri</div>
                    </div>
                    <div class="row py-3">
                        <div class="col-3 col-md-3 "><img class="img-fluid" src="assets/ANGGERIK%20PARK/icons/icon-kerajaan.png" /></div>
                        <div class="col-9 col-md-9 white">Pemohon atau pasangan belum memiliki rumah sama ada melalui projek kerajaan atau swasta di Selangor</div>
                    </div>
                </div>
            </div>

        </div>

        <div class="col-12 col-md-6 ez_container_right row_04 d-flex flex-row justify-content-end align-items-start pt-4">
            <span class="title_07 ">*Lakaran Artis</span>
        </div>

    </div>
</div>    </span>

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

<!-- Custom JS -->
<script src="<?= urh_v('assets/app.js') ?>"></script>
  <script src="<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="<?= urh_v('assets/js/urhome-session.js') ?>"></script>
</body>

</html>





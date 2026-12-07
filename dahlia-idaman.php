<?php
require_once __DIR__ . '/includes/session.php';
?>
﻿<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
  <?php urh_session_script(); ?>
    <title>Dahlia Idaman | URHOME URFUTURE</title>
    <link rel="icon" type="image/png" href="assets/logo/LOGO LATEST.png">
    <meta name="description"
        content="Discover Dahlia Idaman in Kundang, Rawang: comfortable homes with family facilities and easy access to the surrounding area.">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- start web metatag -->
    <meta name="title" content="Dahlia Idaman" />
    <meta name="description"
        content="Discover Dahlia Idaman in Kundang, Rawang: comfortable homes with family facilities and easy access to the surrounding area." />
    <meta name="keywords"
        content="idaman, idaman selangor, rumah idaman selangor, kediaman idaman, projek idaman, rumah, idaman, rsku, rumah selangorku, sepang, desa pinggiran putra, putrajaya, pangsapuri, apartment, apartmen, putra idaman, property, idaman property, idaman home, idaman house" />
    <!-- end web metatag -->

    <!-- start fb metatag -->
    <meta property="og:url" content="dahlia-idaman.php" />
    <meta property="og:locale" content="en_MY" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Dahlia Idaman" />
    <meta property="og:description"
        content="Discover Dahlia Idaman in Kundang, Rawang: comfortable homes with family facilities and easy access to the surrounding area." />
    <meta property="og:site_name" content="Dahlia Idaman" />
    <meta property="og:image"
        content="assets/DAHLIA%20IDAMAN/gardensidaman_metatag.jpg" />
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
<body class="property-detail-page garden-idaman-page urhome-brand">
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
<main class="garden-redesign">
    <section class="garden-hero" aria-labelledby="gardenHeroTitle">
        <img class="garden-hero-image"
            src="assets/DAHLIA%20IDAMAN/main-hero.jpg"
            alt="Artist&#x27;s impression of the Dahlia Idaman residences in Kundang, Rawang">
        <div class="garden-hero-shade"></div>
        <div class="garden-hero-copy">
            <p class="garden-eyebrow">Dahlia Idaman  ·  Kundang, Rawang</p>
            <h1 id="gardenHeroTitle">The pulse of nature.<br>The seed of the city.</h1>
            <p>Two worlds. Both ours.</p>
            <a class="garden-button garden-button-light" href="#garden-introduction">Discover Dahlia Idaman</a>
        </div>
        <span class="garden-image-note">*Artist's impression</span>
    </section>

    <section class="garden-introduction" id="garden-introduction">
        <div class="garden-intro-copy">
            <p class="garden-eyebrow">About Dahlia Idaman</p>
            <h2>Room to live.<br>Room to grow.</h2>
            <p>With the basics in place, facilities nearby and a strategic location, Dahlia Idaman offers a comfortable space for new families and first-time homeowners.</p>
        </div>
        <div class="garden-story-grid">
            <figure class="garden-story-photo garden-story-photo-large">
                <img src="assets/DAHLIA%20IDAMAN/family1.jpg"
                    alt="A family relaxing at home">
                <figcaption>Small moments, big memories.</figcaption>
            </figure>
            <p class="garden-story-note">Life closer to nature, with room for every moment together.</p>
            <figure class="garden-story-photo garden-story-photo-small">
                <img src="assets/DAHLIA%20IDAMAN/garden.png"
                    alt="Green park area at Dahlia Idaman">
            </figure>
            <figure class="garden-story-photo garden-story-photo-medium">
                <img src="assets/DAHLIA%20IDAMAN/interior.png"
                    alt="Inside a Dahlia Idaman unit">
            </figure>
        </div>
    </section>

    <section class="garden-section garden-unit" id="garden-unit">
        <div class="garden-section-heading">
            <p class="garden-eyebrow">Partly furnished homes</p>
            <h2>Simple and complete</h2>
            <p>A practical layout with the basic furnishings to start life in a new home.</p>
        </div>
        <div class="garden-unit-layout">
            <a class="garden-floorplan" href="assets/DAHLIA%20IDAMAN/floorplan-2.png"
                data-lightbox="garden-plan" aria-label="Enlarge the Type A floor plan">
                <img src="assets/DAHLIA%20IDAMAN/floorplan-2.png"
                    alt="Dahlia Idaman Type A floor plan, 1,002 sq ft">
            </a>
            <div class="garden-unit-details">
                <p class="garden-eyebrow">Type A  ·  Standard</p>
                <h3>Designed for everyday living</h3>
                <p class="garden-unit-size">1,002 <span>sq ft</span></p>
                <div class="garden-unit-facts">
                    <span><strong>3</strong>Bedrooms</span>
                    <span><strong>2</strong>Bathrooms</span>
                    <span><strong>2</strong>Car parks</span>
                </div>
                <p class="garden-note">*Plan image for illustration only.</p>
            </div>
        </div>
        <div class="garden-inclusions">
            <h3>Furniture provided</h3>
            <ul>
                <li>TV and TV cabinet</li>
                <li>Kitchen cabinet</li>
                <li>Refrigerator</li>
                <li>Wardrobe</li>
                <li>Water heater</li>
                <li>Air conditioner</li>
            </ul>
        </div>
        <div class="garden-stats" aria-label="Dahlia Idaman highlights">
            <div><strong>616</strong><span>Total units</span></div>
            <div><strong>1,002</strong><span>Square feet</span></div>
            <div><span>Starting from</span><strong>RM250K*</strong></div>
            <div><strong>3</strong><span>Bedrooms</span></div>
            <div><strong>2</strong><span>Bathrooms</span></div>
            <div><strong>2</strong><span>Car parks</span></div>
        </div>
        <p class="garden-note">*Prices include SST: RM250,000 for early booking (during construction) and RM300,000 for booking after completion. Terms and conditions apply.</p>
    </section>

    <section class="garden-section garden-siteplan" id="garden-siteplan">
        <div class="garden-siteplan-layout">
            <div class="garden-siteplan-visual">
                <h2>Site Plan</h2>
                <a class="garden-siteplan-image" href="assets/DAHLIA%20IDAMAN/siteplan-2.png"
                    data-lightbox="garden-siteplan" aria-label="Enlarge the Dahlia Idaman site plan">
                    <img src="assets/DAHLIA%20IDAMAN/siteplan-2.png"
                        alt="11-acre Dahlia Idaman site plan">
                </a>
            </div>
            <div class="garden-siteplan-details">
                <ol class="garden-facilities">
                    <li>Guardhouse</li>
                    <li>Surau</li>
                    <li>Senior citizens' room*</li>
                    <li>Lift lobby</li>
                    <li>Mail room</li>
                    <li>Management office</li>
                    <li>Pickleball / badminton court</li>
                    <li>Kindergarten*</li>
                    <li>Shops*</li>
                    <li>Central Park</li>
                </ol>
                <p class="garden-note">*Space allocated</p>
                <p class="garden-siteplan-description">Spread over 11 acres, Dahlia Idaman offers nature-inspired facilities: a place to unwind.</p>
            </div>
        </div>
        <div class="garden-siteplan-bottom">
            <h2>Facilities that lift your everyday life.</h2>
            <a class="garden-button" href="#garden-gallery">View gallery</a>
        </div>
    </section>

    <section class="garden-section garden-park" id="garden-park">
        <div class="garden-section-heading garden-park-heading">
            <p class="garden-eyebrow">Green spaces to enjoy</p>
            <h2>Central Park</h2>
        </div>
        <a class="garden-park-image" href="assets/DAHLIA%20IDAMAN/central_park.png"
            data-lightbox="garden-park" aria-label="Enlarge the Central Park layout">
            <img src="assets/DAHLIA%20IDAMAN/central_park.png"
                alt="Dahlia Idaman Central Park layout">
        </a>
    </section>

    <section class="garden-section garden-location" id="garden-location">
        <div class="garden-section-heading garden-location-heading">
            <p class="garden-eyebrow">Kundang, Rawang</p>
            <h2>Between nature and the city</h2>
            <p>A location that keeps the beauty of nature, with daily conveniences and easy highway access.</p>
        </div>
        <div class="garden-location-layout">
            <a class="garden-location-map" href="assets/DAHLIA%20IDAMAN/location-map.png"
                data-lightbox="garden-location" aria-label="Enlarge the Dahlia Idaman location map">
                <img src="assets/DAHLIA%20IDAMAN/location-map.png"
                    alt="Dahlia Idaman location map in Kundang, Rawang near the LATAR Expressway">
            </a>
            <div>
                <h3>Highway access</h3>
                <dl class="garden-distance-list">
                    <div><dt>LATAR Expressway</dt><dd>2 km</dd></div>
                    <div><dt>Guthrie Corridor Expressway</dt><dd>6.7 km</dd></div>
                    <div><dt>North–South Expressway</dt><dd>8.3 km</dd></div>
                </dl>
            </div>
        </div>
        <div class="garden-nearby">
            <h3>Nearby amenities</h3>
            <div class="garden-nearby-grid">
                <p><span>SK Seri Kundang</span><strong>0.85 km</strong></p>
                <p><span>SMK Seri Kundang</span><strong>0.85 km</strong></p>
                <p><span>Tasik Puteri Golf &amp; Country Club</span><strong>7.9 km</strong></p>
                <p><span>Star Market</span><strong>10 km</strong></p>
                <p><span>MRT &amp; KTM Sungai Buloh</span><strong>10.5 km</strong></p>
                <p><span>Selgate Hospital</span><strong>11 km</strong></p>
                <p><span>AEON Rawang</span><strong>12.5 km</strong></p>
                <p><span>Hospital Sungai Buloh</span><strong>17.4 km</strong></p>
            </div>
        </div>
    </section>

    <section class="garden-section garden-gallery" id="garden-gallery">
        <div class="garden-section-heading garden-gallery-heading">
            <p class="garden-eyebrow">Take a closer look</p>
            <h2>Gallery</h2>
        </div>
        <div class="garden-gallery-carousel" aria-label="Dahlia Idaman gallery">
            <div class="garden-gallery-viewport">
                <div class="garden-gallery-track" id="gardenGalleryTrack" tabindex="0" aria-label="Dahlia Idaman photos">
                    <a href="assets/DAHLIA%20IDAMAN/lakeview-2.png" data-lightbox="garden-gallery" data-title="Lake view at Dahlia Idaman">
                        <img src="assets/DAHLIA%20IDAMAN/lakeview-2.png" alt="Lake view at Dahlia Idaman">
                    </a>
                    <a href="assets/DAHLIA%20IDAMAN/playground-2.png" data-lightbox="garden-gallery" data-title="Children&#x27;s playground">
                        <img src="assets/DAHLIA%20IDAMAN/playground-2.png" alt="Children&#x27;s playground">
                    </a>
                    <a href="assets/DAHLIA%20IDAMAN/guard-2.png" data-lightbox="garden-gallery" data-title="Guardhouse at the entrance">
                        <img src="assets/DAHLIA%20IDAMAN/guard-2.png" alt="Guardhouse at the entrance">
                    </a>
                    <a href="assets/DAHLIA%20IDAMAN/interior1-2.png" data-lightbox="garden-gallery" data-title="Living room of a partly furnished unit">
                        <img src="assets/DAHLIA%20IDAMAN/interior1-2.png" alt="Living room of a partly furnished unit">
                    </a>
                </div>
            </div>
            <div class="garden-gallery-controls">
                <button type="button" class="garden-gallery-arrow" id="gardenGalleryPrevious" aria-label="Previous photo" aria-controls="gardenGalleryTrack" disabled><span class="garden-chevron garden-chevron-left" aria-hidden="true"></span></button>
                <button type="button" class="garden-gallery-arrow" id="gardenGalleryNext" aria-label="Next photo" aria-controls="gardenGalleryTrack"><span class="garden-chevron garden-chevron-right" aria-hidden="true"></span></button>
            </div>
        </div>
    </section>

</main>
<script>
    const gardenGalleryTrack = document.getElementById("gardenGalleryTrack");
    const gardenGalleryPrevious = document.getElementById("gardenGalleryPrevious");
    const gardenGalleryNext = document.getElementById("gardenGalleryNext");

    if (gardenGalleryTrack && gardenGalleryPrevious && gardenGalleryNext) {
        const updateGardenGalleryControls = () => {
            const maxScroll = gardenGalleryTrack.scrollWidth - gardenGalleryTrack.clientWidth;
            gardenGalleryPrevious.disabled = gardenGalleryTrack.scrollLeft <= 1;
            gardenGalleryNext.disabled = gardenGalleryTrack.scrollLeft >= maxScroll - 1;
        };

        const scrollGardenGallery = (direction) => {
            const slide = gardenGalleryTrack.querySelector("a");
            if (!slide) return;
            const gap = parseFloat(getComputedStyle(gardenGalleryTrack).gap) || 0;
            gardenGalleryTrack.scrollBy({
                left: direction * (slide.getBoundingClientRect().width + gap),
                behavior: "smooth"
            });
        };

        gardenGalleryPrevious.addEventListener("click", () => scrollGardenGallery(-1));
        gardenGalleryNext.addEventListener("click", () => scrollGardenGallery(1));
        gardenGalleryTrack.addEventListener("scroll", updateGardenGalleryControls, { passive: true });
        window.addEventListener("resize", updateGardenGalleryControls);

        let dragStartX = 0;
        let dragStartScroll = 0;
        let isDragging = false;
        let dragged = false;

        gardenGalleryTrack.addEventListener("pointerdown", (event) => {
            if (event.pointerType !== "mouse" || event.button !== 0) return;
            dragStartX = event.clientX;
            dragStartScroll = gardenGalleryTrack.scrollLeft;
            isDragging = true;
            dragged = false;
            gardenGalleryTrack.setPointerCapture(event.pointerId);
            gardenGalleryTrack.classList.add("is-dragging");
        });

        gardenGalleryTrack.addEventListener("pointermove", (event) => {
            if (!isDragging) return;
            const distance = event.clientX - dragStartX;
            if (Math.abs(distance) > 4) dragged = true;
            gardenGalleryTrack.scrollLeft = dragStartScroll - distance;
        });

        const stopGardenGalleryDrag = () => {
            if (!isDragging) return;
            isDragging = false;
            gardenGalleryTrack.classList.remove("is-dragging");
        };

        gardenGalleryTrack.addEventListener("pointerup", stopGardenGalleryDrag);
        gardenGalleryTrack.addEventListener("pointercancel", stopGardenGalleryDrag);
        gardenGalleryTrack.addEventListener("lostpointercapture", stopGardenGalleryDrag);
        gardenGalleryTrack.addEventListener("click", (event) => {
            if (!dragged) return;
            event.preventDefault();
            event.stopPropagation();
            dragged = false;
        }, true);
        updateGardenGalleryControls();
    }
</script>
<header class="header01 d-flex flex-column  justify-content-between">

    <div class="container-fluid ez_container h01 d-flex flex-column justify-content-around pb-0 pb-md-5">
        <div class="row h-100 justify-content-center align-items-middle ">
            <div
                class="col-12 col-md-12 d-flex flex-column pt-3 pt-md-2 ps-3 ps-md-5 justify-content-center align-items-start">
                <h1 class="title_01 ps-0 ps-md-5">Dekat dengan alam,</h1>
                <h1 class="title_01 ps-0 ps-md-5">lengkap untuk keluarga</h1>
                <span class="ps-0 ps-md-5"><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>
                <p class="ps-0 ps-md-5 pt-3 slider_text_size ">Temui ruang kediaman yang selesa, kemudahan untuk
                    seisi keluarga dan akses mudah ke kawasan sekitar di Kundang, Rawang.</p>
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
            <img class="logo " src="assets/DAHLIA IDAMAN/DAHLIA IDAMAN LOGO.png" alt="Dahlia Idaman" />
        </div>
        <div class="loading"></div>

    </div>
</div>    </span>


    <!-- Intro 01 plan -->
    <span id="intro">
        <div class="container-fluid ">
    <div class="row">
        <div class="col-12 col-lg-6 ez_container_left d-flex flex-column flex-lg-row justify-content-center align-items-center py-5">

            <img class="p-1" height="123px" src="assets/DAHLIA IDAMAN/DAHLIA IDAMAN LOGO.png" alt="Dahlia Idaman" />

            <div class="justify-content-center align-items-center px-3 pb-2">
                <h2 class="title_02 desktop_only">Ruang untuk</h2>
                <h2 class="title_02 desktop_only">kehidupan seharian</h2>
                <h2 class="title_02 mobile_only text-center align-items-center pt-2">Ruang untuk kehidupan seharian</h2>
                <a class="nav-link-deskop_btn desktop_only " href="#pelan-unit">Lihat pelan unit</a>
            </div>
        </div>
        <div class="col-12 col-lg-6 blue_bg  ez_container_right px-5 py-5 ">
            <p class="white">Setiap kediaman direka dengan susun atur praktikal dan kelengkapan asas untuk memudahkan kehidupan harian.</p>
            <div class="row d-flex flex-row pt-4 pt-md-5 pb-3 pe-0 pe-md-5 ">
                <div class="col-4 py-3 py-md-0 col-md-2 d-flex justify-content-center align-items-center">
                    <img style="height:100px" src="assets/DAHLIA%20IDAMAN/icons/tv.png" />
                </div>
                <div class="col-4 py-3 py-md-0 col-md-2 d-flex justify-content-center align-items-center">
                    <img style="height:100px" src="assets/DAHLIA%20IDAMAN/icons/kitchen.png" />
                </div>
                <div class="col-4 py-3 py-md-0 col-md-2 d-flex justify-content-center align-items-center">
                    <img style="height:100px" src="assets/DAHLIA%20IDAMAN/icons/fridge.png" />
                </div>
                <div class="col-4 py-3 py-md-0 col-md-2 d-flex justify-content-center align-items-center">
                    <img style="height:100px" src="assets/DAHLIA%20IDAMAN/icons/heater.png" />
                </div>
                <div class="col-4 py-3 py-md-0 col-md-2 d-flex justify-content-center align-items-center">
                    <img style="height:100px" src="assets/DAHLIA%20IDAMAN/icons/wardrobe.png" />
                </div>
                <div class="col-4 py-3 py-md-0 col-md-2 d-flex justify-content-center align-items-center">
                    <img style="height:100px" src="assets/DAHLIA%20IDAMAN/icons/ac.png" />
                </div>
            </div>
            <a class="nav-link-deskop_btn mobile_only justify-content-center align-items-center" href="#pelan-unit">Lihat pelan unit</a>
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
                        <h2 class="title_02 white">Dahlia Idaman highlights</h2>
                        <span class=""><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>
                        <div class="row pt-4">
                            <div class="col-3 col-md-3 d-flex flex-column align-items-center text-center">
                                <img width="66px" height="64px" src="assets/DAHLIA%20IDAMAN/bed.png" />
                                <p class="white pt-2">616 unit kediaman</p>
                            </div>
                            <div class="col-3 col-md-3 d-flex flex-column align-items-center text-center">
                                <img width="66px" height="64px" src="assets/DAHLIA%20IDAMAN/park.png" />
                                <p class="white pt-2">1,002 kaki persegi</p>
                            </div>
                            <div class="col-3 col-md-3 d-flex flex-column align-items-center text-center">
                                <img width="66px" height="64px" src="assets/DAHLIA%20IDAMAN/icons/tv.png" />
                                <p class="white pt-2">3 bilik tidur</p>
                            </div>
                            <div class="col-3 col-md-3 d-flex flex-column align-items-center text-center">
                                <img width="66px" height="64px" src="assets/DAHLIA%20IDAMAN/icons/ac.png" />
                                <p class="white pt-2">2 bilik mandi</p>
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
                <h2 class="title_02 ps-4">Dahlia Idaman highlights</h2>
                <span class="ps-4"><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>
                <div class="row pt-3">
                    <div class="col-6  py-3 d-flex flex-column align-items-center text-center">
                        <img width="66px" height="64px" src="assets/DAHLIA%20IDAMAN/bed.png" />
                        <p class="pt-2">616 unit kediaman</p>
                    </div>
                    <div class="col-6  py-3 d-flex flex-column align-items-center text-center">
                        <img width="66px" height="64px" src="assets/DAHLIA%20IDAMAN/park.png" />
                        <p class="pt-2">1,002 kaki persegi</p>
                    </div>
                    <div class="col-6  py-3 d-flex flex-column align-items-center text-center">
                        <img width="66px" height="64px" src="assets/DAHLIA%20IDAMAN/icons/tv.png" />
                        <p class="pt-2">3 bilik tidur</p>
                    </div>
                    <div class="col-6  py-3 d-flex flex-column align-items-center text-center">
                        <img width="66px" height="64px" src="assets/DAHLIA%20IDAMAN/icons/ac.png" />
                        <p class="pt-2">2 bilik mandi</p>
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
    <span id="pelan-unit">
        <!-- desktop -->
<div class="container-fluid ez_container py-5 desktop_only">
    <div class="row pt-3">
        <div class="col col-md-6 d-flex flex-column justify-content-center align-items-start">
            <h2 class="title_02">Site Plan</h2>
            <span class="pb-5"><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>

            <ul class="numbered-list ">
                <li><span>Pondok Pengawal</span></li>
                <li><span>Surau</span></li>
                <li><span>Bilik Warga Emas</span></li>
                <li><span>Lobi Lif</span></li>
                <li><span>Bilik Surat</span></li>
                <li><span>Management Office</span></li>
                <li><span>Gelanggang Pickleball / Badminton</span></li>
                <li><span>Tadika</span></li>
                <li><span>Kedai</span></li>
                <li><span>Central Park</span></li>
            </ul>
        </div>

        <div class="col col-md-6 px-5">
            <span class="">
                <a href="assets/DAHLIA%20IDAMAN/siteplan.png" data-lightbox="location_unique">
                    <img class="img-fluid" src="assets/DAHLIA%20IDAMAN/siteplan.png" />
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
                <a href="assets/DAHLIA%20IDAMAN/siteplan.png" data-lightbox="location_m_unique">
                    <img class="img-fluid" src="assets/DAHLIA%20IDAMAN/siteplan.png" />
                </a>
            </span>
            <ul class="numbered-list pt-5">
                <li><span>Pondok Pengawal</span></li>
                <li><span>Surau</span></li>
                <li><span>Bilik Warga Emas</span></li>
                <li><span>Lobi Lif</span></li>
                <li><span>Bilik Surat</span></li>
                <li><span>Management Office</span></li>
                <li><span>Gelanggang Pickleball / Badminton</span></li>
                <li><span>Tadika</span></li>
                <li><span>Kedai</span></li>
                <li><span>Central Park</span></li>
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
                <a href="assets/DAHLIA%20IDAMAN/lakeview.png" data-fancybox="d-gallery"
                    data-caption="Bilik Utama">
                    <img src="assets/DAHLIA%20IDAMAN/lakeview.png"
                        alt="masterbedroom image">
                </a>
            </div>
            <div class="carousel-slide">
                <a href="assets/DAHLIA%20IDAMAN/interior1.png"
                    data-fancybox="d-gallery" data-caption="Ruang Tamu">
                    <img src="assets/DAHLIA%20IDAMAN/interior1.png"
                        alt="living room">
                </a>
            </div>
            <div class="carousel-slide">
                <a href="assets/DAHLIA%20IDAMAN/guard.png"
                    data-fancybox="d-gallery" data-caption="Tadika">
                    <img src="assets/DAHLIA%20IDAMAN/guard.png"
                        alt="kindergarten">
                </a>
            </div>
            <div class="carousel-slide">
                <a href="assets/DAHLIA%20IDAMAN/playground.png"
                    data-fancybox="d-gallery" data-caption="Taman Permainan">
                    <img src="assets/DAHLIA%20IDAMAN/playground.png" alt="playground">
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
                <a href="assets/DAHLIA%20IDAMAN/lakeview.png" data-fancybox="d-gallery"
                    data-caption="Master Bedroom">
                    <img src="assets/DAHLIA%20IDAMAN/lakeview.png"
                        alt="masterbedroom image">
                </a>
            </div>
            <div class="carousel-slide">
                <a href="assets/DAHLIA%20IDAMAN/interior1.png"
                    data-fancybox="d-gallery" data-caption="Living Room">
                    <img src="assets/DAHLIA%20IDAMAN/interior1.png"
                        alt="living room">
                </a>
            </div>
            <div class="carousel-slide">
                <a href="assets/DAHLIA%20IDAMAN/guard.png"
                    data-fancybox="d-gallery" data-caption="Kindergarten">
                    <img src="assets/DAHLIA%20IDAMAN/guard.png"
                        alt="kindergarten">
                </a>
            </div>
            <div class="carousel-slide">
                <a href="assets/DAHLIA%20IDAMAN/playground.png"
                    data-fancybox="d-gallery" data-caption="Playground">
                    <img src="assets/DAHLIA%20IDAMAN/playground.png" alt="playground">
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
            <a href="assets/DAHLIA%20IDAMAN/floorplan.png" data-lightbox="jenis_a_unique">
                <img class="img-fluid px-5" src="assets/DAHLIA%20IDAMAN/floorplan.png" />
            </a>
        </div>
        <div class="col col-md-6 px-5 border-red-left">
            <a href="assets/DAHLIA%20IDAMAN/floorplan-fancybox.png" data-lightbox="jenis_a_oku_unique">
                <img class="img-fluid px-5" src="assets/DAHLIA%20IDAMAN/floorplan-fancybox.png" />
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
                <a href="assets/DAHLIA%20IDAMAN/lightboxes-locationmap-mobile.jpg"  data-lightbox="location"><img
                        class="img-fluid" src="assets/DAHLIA%20IDAMAN/location-map.svg"
                        alt="amenities map" /></a>
            </span>
        </div>
        <div class="col col-md-5 d-flex flex-column justify-content-center align-items-start">
            <h2 class="title_02 ps-3 ps-md-0">Strategic Location</h2>
            <span class="pb-4 ps-3 ps-md-0"><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>

            <span class="mobile_only pt-3">
                <a href="assets/DAHLIA%20IDAMAN/lightboxes-locationmap-mobile.jpg" data-lightbox="location_map_unique"><img
                        class="img-fluid" src="assets/DAHLIA%20IDAMAN/location-map.svg"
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
                    <div class="py-2"><span><img border=0 height="10px" src="assets/DAHLIA%20IDAMAN/Vector.svg" /></span><span
                            class="ps-2 text-brand1">Projek Lebuhraya Utara Selatan (PLUS)</span></div>
                    <div class="py-2"><span><img border=0 height="10px" src="assets/DAHLIA%20IDAMAN/Vector.svg" /></span><span
                            class="ps-2 text-brand1">Lebuhraya Kuala Lumpur-Putrajaya (MEX)</span></div>
                    <div class="py-2"><span><img border=0 height="10px" src="assets/DAHLIA%20IDAMAN/Vector.svg" /></span><span
                            class="ps-2 text-brand1">Lebuhraya Kajang-Seremban (LEKAS)</span></div>
                </div>
                <div class="col-12 col-md-6">
                    <div class="py-2"><span><img border=0 height="10px" src="assets/DAHLIA%20IDAMAN/Vector.svg" /></span><span
                            class="ps-2 text-brand1">Expressway Lingkaran Tengah (ELITE)</span></div>
                    <div class="py-2"><span><img border=0 height="10px" src="assets/DAHLIA%20IDAMAN/Vector.svg" /></span><span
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
            <div class="py-2"><span><img border=0 height="10px" src="assets/DAHLIA%20IDAMAN/Vector.svg" /></span><span
                    class="ps-2 text-brand1">Projek Lebuhraya Utara Selatan (PLUS)</span></div>
            <div class="py-2"><span><img border=0 height="10px" src="assets/DAHLIA%20IDAMAN/Vector.svg" /></span><span
                    class="ps-2 text-brand1">Lebuhraya Kuala Lumpur-Putrajaya (MEX)</span></div>
            <div class="py-2"><span><img border=0 height="10px" src="assets/DAHLIA%20IDAMAN/Vector.svg" /></span><span
                    class="ps-2 text-brand1">Lebuhraya Kajang-Seremban (LEKAS)</span></div>
        </div>
        <div class="col-12 col-md-6">
            <div class="py-2"><span><img border=0 height="10px" src="assets/DAHLIA%20IDAMAN/Vector.svg" /></span><span
                    class="ps-2 text-brand1">Expressway Lingkaran Tengah (ELITE)</span></div>
            <div class="py-2"><span><img border=0 height="10px" src="assets/DAHLIA%20IDAMAN/Vector.svg" /></span><span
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
                        <div class="col-3 col-md-3 "><img class="img-fluid" src="assets/DAHLIA%20IDAMAN/icons/citizen.svg" /></div>
                        <div class="col-9 col-md-9 white">Pemohon dan pasangan merupakan warganegara Malaysia</div>
                    </div>
                    <div class="row py-3">
                        <div class="col-3 col-md-3 "><img class="img-fluid" src="assets/DAHLIA%20IDAMAN/icons/18.svg" /></div>
                        <div class="col-9 col-md-9 white">Berumur 18 tahun ke atas</div>
                    </div>
                    <div class="row py-3">
                        <div class="col-3 col-md-3 "><img class="img-fluid" src="assets/DAHLIA%20IDAMAN/icons/finance.svg" /></div>
                        <div class="col-9 col-md-9 white">Pendapatan isi rumah (suami dan isteri) tidak melebihi RM14,500</div>
                    </div>

                </div>
                <div class="col-12 col-md-6 ps-1 ps-md-4">
                    <div class="row py-3">
                        <div class="col-3 col-md-3 "><img class="img-fluid" src="assets/DAHLIA%20IDAMAN/icons/contract.svg" /></div>
                        <div class="col-9 col-md-9 white">Moratorium 5 tahun dari Perjanjian Jual-Beli dengan kebenaran Pihak Berkuasa Negeri</div>
                    </div>
                    <div class="row py-3">
                        <div class="col-3 col-md-3 "><img class="img-fluid" src="assets/DAHLIA%20IDAMAN/icons/first-home.svg" /></div>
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
<script src="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.min.js"></script>

<!-- Bootstrap JS -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.min.js" crossorigin="anonymous"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/lightbox2/2.11.3/js/lightbox.min.js"></script>

<!-- FANCYBOX -->
<script src="https://cdn.jsdelivr.net/npm/@fancyapps/ui@5.0/dist/fancybox/fancybox.umd.js"></script>



<!-- Custom JS -->

<script>
    if (window.Fancybox) {
        Fancybox.bind("[data-fancybox='d-gallery']");
    }

    if (window.lightbox) {
        lightbox.option({
            resizeDuration: 200,
            wrapAround: true,
            disableScrolling: true,
            fitImagesInViewport: true
        });
    }
</script>

<script src="<?= urh_v('assets/app.js') ?>"></script>
  <script src="<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="<?= urh_v('assets/js/urhome-session.js') ?>"></script>
</body>

</html>





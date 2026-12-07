<?php
require_once __DIR__ . '/includes/session.php';
?>
﻿<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
  <?php urh_session_script(); ?>
    <title>Orchid Park | URHOME URFUTURE</title>
    <link rel="icon" type="image/png" href="assets/logo/LOGO LATEST.png">
    <meta name="description"
        content="Orchid Park is the perfect choice for individuals and families who want an urban lifestyle away from the hustle and bustle of the city.">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- start web metatag -->
    <meta name="title" content="Orchid Park" />
    <meta name="description"
        content="Orchid Park is the perfect choice for individuals and families who want an urban lifestyle away from the hustle and bustle of the city." />
    <meta name="keywords"
        content="idaman, idaman selangor, rumah idaman selangor, kediaman idaman, projek idaman, rumah, idaman, rsku, rumah selangorku, sepang, desa pinggiran putra, putrajaya, pangsapuri, apartment, apartmen, putra idaman, property, idaman property, idaman home, idaman house" />
    <!-- end web metatag -->

    <!-- start fb metatag -->
    <meta property="og:url" content="orchid-park.php" />
    <meta property="og:locale" content="en_MY" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Orchid Park" />
    <meta property="og:description"
        content="Orchid Park is the perfect choice for individuals and families who want an urban lifestyle away from the hustle and bustle of the city." />
    <meta property="og:site_name" content="Orchid Park" />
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
<body class="property-detail-page orchid-park-page urhome-brand">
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
<header class="header01 d-flex flex-column  justify-content-between">

    <div class="container-fluid ez_container h01 d-flex flex-column justify-content-around pb-0 pb-md-5">
        <div class="row h-100 justify-content-center align-items-middle ">
            <div
                class="col-12 col-md-12 d-flex flex-column pt-3 pt-md-2 ps-3 ps-md-5 justify-content-center align-items-start">
                <h1 class="title_01 ps-0 ps-md-5">Your Dream Home for</h1>
                <h1 class="title_01 ps-0 ps-md-5">Your Ideal Life</h1>
                <span class="ps-0 ps-md-5"><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>
                <p class="ps-0 ps-md-5 pt-3 slider_text_size ">Sheltered by green hills, Orchid Park offers the peace and quiet you want. With a strategic location next to Putrajaya and amenities all around, a complete lifestyle is yours!</p>
            </div>
        </div>
    </div>
    <div
        class="container-fluid ez_container h02 header02  pt-1 pt-md-0 pb-1 pb-md-0 d-flex flex-row   justify-content-end align-items-end">
        <div class="row">
            <div class="col-12 col-md-12 pb-3 ">
                <span class="title_07 white">*Artist's Impression</span>
            </div>
        </div>
    </div>



</header>
    <!-- Loader -->
    <span id="loader">
        <div id="modal" class="modal-loader">
    <div class="modal-loader-content">
        <div class="img-wrapper">
            <img class="logo " src="assets/ORCHID PARK/ORCHID PARK LOGO TRANSPARENT.png" alt="Orchid Park" />
        </div>
        <div class="loading"></div>

    </div>
</div>    </span>


    <!-- Intro 01 plan -->
    <span id="intro">
        <div class="container-fluid ">
    <div class="row">
        <div class="col-12 col-md-6 ez_container_left d-flex flex-column flex-md-row justify-content-center align-items-center py-5">

            <img class="orchid-park-property-logo p-1" src="assets/ORCHID PARK/ORCHID PARK LOGO TRANSPARENT.png" alt="Orchid Park" />

            <div class="justify-content-center align-items-center px-3 pb-2">
                <h2 class="title_02 desktop_only">Rumah Idaman,</h2>
                <h2 class="title_02 desktop_only">A Home for Every Family</h2>
                <h2 class="title_02 mobile_only text-center align-items-center pt-2">Rumah Idaman, Milik Setiap Keluarga</h2>
                <a class="nav-link-deskop_btn desktop_only " href="#syarat">Check Eligibility</a>
            </div>
        </div>
        <div class="col-12 col-md-6 blue_bg  ez_container_right px-5 py-5 ">
            <p class="white">Rumah Idaman is a Selangor government initiative to help Selangor residents own their first home. Rumah Idaman homes come with:</p>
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
            <a class="nav-link-deskop_btn mobile_only justify-content-center align-items-center" href="#syarat">Check Eligibility</a>
        </div>
    </div>
</div>    </span>

    <!-- Intro 02 plan -->
    <span id="intro2">
        <!-- desktop -->

<div class="container-fluid row_01_a desktop_only">
    <div class="row d-flex flex-column justify-content-between h-100">

        <div class="col-12 col-md-12 d-flex flex-row   justify-content-end align-items-end ez_container_right py-5">
            <span class="title_07 ">*Artist's Impression</span>
        </div>

        <div class="col-12 col-md-12 ez_container_right d-flex flex-row justify-content-end align-items-center py-5  ">

            <div class="row d-flex w-100">
                <div class="col-6 col-md-7"></div>
                <div class="col-6 col-md-5 ps-4">
                    <div class="justify-content-center align-items-center  pb-2 ">
                        <h2 class="title_02 white">Orchid Park Highlights</h2>
                        <span class=""><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>
                        <div class="row pt-4">
                            <div class="col-3 col-md-3 d-flex flex-column align-items-center text-center">
                                <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%201.png" />
                                <p class="white pt-2">Malay Reserve Land</p>
                            </div>
                            <div class="col-3 col-md-3 d-flex flex-column align-items-center text-center">
                                <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%202.png" />
                                <p class="white pt-2">Partly Furnished</p>
                            </div>
                            <div class="col-3 col-md-3 d-flex flex-column align-items-center text-center">
                                <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%203.png" />
                                <p class="white pt-2">Gated & Guarded</p>
                            </div>
                            <div class="col-3 col-md-3 d-flex flex-column align-items-center text-center">
                                <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%204.png" />
                                <p class="white pt-2">5 km from Putrajaya</p>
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
                <h2 class="title_02 ps-4">Orchid Park Highlights</h2>
                <span class="ps-4"><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>
                <div class="row pt-3">
                    <div class="col-6  py-3 d-flex flex-column align-items-center text-center">
                        <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%201.png" />
                        <p class="pt-2">Malay Reserve Land</p>
                    </div>
                    <div class="col-6  py-3 d-flex flex-column align-items-center text-center">
                        <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%202.png" />
                        <p class="pt-2">Partly Furnished</p>
                    </div>
                    <div class="col-6  py-3 d-flex flex-column align-items-center text-center">
                        <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%203.png" />
                        <p class="pt-2">Gated & Guarded</p>
                    </div>
                    <div class="col-6  py-3 d-flex flex-column align-items-center text-center">
                        <img width="66px" height="64px" src="assets/ANGGERIK%20PARK/icons/icon-leasehold-10%204.png" />
                        <p class="pt-2">5 km from Putrajaya</p>
                    </div>
                </div>
            </div>

        </div>


        <div class="col-12 col-md-12 d-flex flex-row   justify-content-end align-items-end ez_container_right py-5 white">
            *Artist's Impression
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
                <li><span>Outdoor Gym</span></li>
                <li><span>Swings</span></li>
                <li><span>Surau</span></li>
                <li><span>Kindergarten</span></li>
                <li><span>Multipurpose Hall</span></li>
                <li><span>Multipurpose Court <br />(Badminton & Takraw)</span></li>
                <li><span>Children's <br />Playground</span></li>
                <li><span>Accessible Gym (OKU)</span></li>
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
                <li><span>Outdoor Gym</span></li>
                <li><span>Swings</span></li>
                <li><span>Surau</span></li>
                <li><span>Kindergarten</span></li>
                <li><span>Multipurpose Hall</span></li>
                <li><span>Multipurpose Court <br />(Badminton & Takraw)</span></li>
                <li><span>Children's <br />Playground</span></li>
                <li><span>Accessible Gym (OKU)</span></li>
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
                    data-fancybox="d-gallery" data-caption="Kindergarten">
                    <img src="assets/ANGGERIK%20PARK/gallery_kindergarten_2_final_render-03_140525.jpg"
                        alt="kindergarten">
                </a>
            </div>
            <div class="carousel-slide">
                <a href="assets/ANGGERIK%20PARK/gallery_playground_2_final_render-04_140525.jpg"
                    data-fancybox="d-gallery" data-caption="Children&#x27;s">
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
            <a href="assets/ORCHID%20PARK/type-a-en.png" data-lightbox="jenis_a_unique">
                <img class="img-fluid px-5" src="assets/ORCHID%20PARK/type-a-en.png" alt="Orchid Park Type A floor plan, 1,002 sq ft, 3 bedrooms, 2 bathrooms" />
            </a>
        </div>
        <div class="col col-md-6 px-5 border-red-left">
            <a href="assets/ORCHID%20PARK/type-a1-oku-en.png" data-lightbox="jenis_a_oku_unique">
                <img class="img-fluid px-5" src="assets/ORCHID%20PARK/type-a1-oku-en.png" alt="Orchid Park Type A1 (OKU unit) floor plan, 1,002 sq ft, 3 bedrooms, 2 bathrooms" />
            </a>
        </div>
    </div>
</div>

<div class="container-fluid ez_container py-0 row_02_a position-relative desktop_only">
    <div class="row py-0 pb-3 position-absolute bottom-0 end-0 me-5">
        <div class="col-12 col-md-12 d-flex flex-row justify-content-end align-items-end py-3">
            <span class="title_07">*Artist's Impression</span>
        </div>
    </div>
</div>

<div class="container-fluid ez_container py-0 row_02_a mobile_only_banner">
    <div class="row py-0 pb-5">
        <div class="col-12 col-md-12 d-flex flex-row   justify-content-end align-items-end  py-3">
            <span class="title_07">*Artist's Impression</span>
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
                        class="img-fluid" src="assets/ORCHID%20PARK/location_map_transparent_140525.png"
                        alt="amenities map" /></a>
            </span>
        </div>
        <div class="col col-md-5 d-flex flex-column justify-content-center align-items-start">
            <h2 class="title_02 ps-3 ps-md-0">Strategic Location</h2>
            <span class="pb-4 ps-3 ps-md-0"><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>

            <span class="mobile_only pt-3">
                <a href="assets/ANGGERIK%20PARK/fancy_location_map_140525.jpg" data-lightbox="location_map_unique"><img
                        class="img-fluid" src="assets/ORCHID%20PARK/location_map_transparent_140525.png"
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
                    <h2 class="title_03 pt-3">Easy Highway Access</h2>
                </div>
                <div class="col-12 col-md-6">
                    <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                            class="ps-2 text-brand1">North–South Expressway (PLUS)</span></div>
                    <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                            class="ps-2 text-brand1">Kuala Lumpur–Putrajaya Expressway (MEX)</span></div>
                    <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                            class="ps-2 text-brand1">Kajang–Seremban Highway (LEKAS)</span></div>
                </div>
                <div class="col-12 col-md-6">
                    <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                            class="ps-2 text-brand1">North–South Expressway Central Link (ELITE)</span></div>
                    <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                            class="ps-2 text-brand1">Kajang Dispersal Link Expressway (SILK)</span></div>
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
            <h2 class="title_03 pt-3">Easy Highway Access</h2>
        </div>
        <div class="col-12 col-md-6">
            <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                    class="ps-2 text-brand1">North–South Expressway (PLUS)</span></div>
            <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                    class="ps-2 text-brand1">Kuala Lumpur–Putrajaya Expressway (MEX)</span></div>
            <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                    class="ps-2 text-brand1">Kajang–Seremban Highway (LEKAS)</span></div>
        </div>
        <div class="col-12 col-md-6">
            <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                    class="ps-2 text-brand1">North–South Expressway Central Link (ELITE)</span></div>
            <div class="py-2"><span><img border=0 height="10px" src="assets/ANGGERIK%20PARK/icons/icon_arrow.png" /></span><span
                    class="ps-2 text-brand1">Kajang Dispersal Link Expressway (SILK)</span></div>
        </div>
    </div>
</div>    </span>

    <!-- Syarat Kelayakan -->
    <span id="syarat">
        <div class="container-fluid ">
    <div class="row">

        <div class="col-12 col-md-6 blue_bg ez_container_left px-5 py-5 ">

            <h2 class="title_02 white pt-5">Rumah Idaman Eligibility</h2>
            <span class=""><img src="assets/ANGGERIK%20PARK/title_seperator.jpg" /></span>

            <div class="row py-5">
                <div class="col-12 col-md-6 pe-4">
                    <div class="row py-3">
                        <div class="col-3 col-md-3 "><img class="img-fluid" src="assets/ANGGERIK%20PARK/icons/icon-warganegara.png" /></div>
                        <div class="col-9 col-md-9 white">The applicant and spouse are Malaysian citizens</div>
                    </div>
                    <div class="row py-3">
                        <div class="col-3 col-md-3 "><img class="img-fluid" src="assets/ANGGERIK%20PARK/icons/icon-umur18.png" /></div>
                        <div class="col-9 col-md-9 white">Aged 18 and above</div>
                    </div>
                    <div class="row py-3">
                        <div class="col-3 col-md-3 "><img class="img-fluid" src="assets/ANGGERIK%20PARK/icons/icon-pendapatan.png" /></div>
                        <div class="col-9 col-md-9 white">Household income (husband and wife) does not exceed RM14,500</div>
                    </div>

                </div>
                <div class="col-12 col-md-6 ps-1 ps-md-4">
                    <div class="row py-3">
                        <div class="col-3 col-md-3 "><img class="img-fluid" src="assets/ANGGERIK%20PARK/icons/icon-kebenaran.png" /></div>
                        <div class="col-9 col-md-9 white">5-year moratorium from the Sale and Purchase Agreement, subject to State Authority approval</div>
                    </div>
                    <div class="row py-3">
                        <div class="col-3 col-md-3 "><img class="img-fluid" src="assets/ANGGERIK%20PARK/icons/icon-kerajaan.png" /></div>
                        <div class="col-9 col-md-9 white">The applicant or spouse does not yet own a home in Selangor, through either a government or private project</div>
                    </div>
                </div>
            </div>

        </div>

        <div class="col-12 col-md-6 ez_container_right row_04 d-flex flex-row justify-content-end align-items-start pt-4">
            <span class="title_07 ">*Artist's Impression</span>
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

<script src="<?= urh_v('assets/property-theme/js/loader.js') ?>"></script>
<script src="<?= urh_v('assets/property-theme/js/slick.js') ?>"></script>
<script src="<?= urh_v('assets/property-theme/js/lightbox.js') ?>"></script>
<script src="<?= urh_v('assets/property-theme/js/popup.js') ?>"></script>

<script src="<?= urh_v('assets/app.js') ?>"></script>
  <script src="<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="<?= urh_v('assets/js/urhome-session.js') ?>"></script>
</body>

</html>





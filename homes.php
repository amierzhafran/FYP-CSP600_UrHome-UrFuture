<?php
require_once __DIR__ . '/includes/session.php';
?>
﻿<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <?php urh_session_script(); ?>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Our Homes | URHOME URFUTURE</title>
  <meta name="description" content="Explore homes and find the right place for your future with URHOME URFUTURE.">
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
<main class="inner-page">
  <section class="homes-banner" id="homesHero" aria-label="Featured homes">
    <div class="homes-banner-slides" id="homesBannerSlides">
      <article class="homes-banner-slide is-active" aria-hidden="false">
        <img src="assets/ANGGERIK%20PARK/galeri1.jpg" alt="Anggerik Park residences">
        <h1>ANGGERIK PARK</h1>
      </article>
      <article class="homes-banner-slide" aria-hidden="true">
        <img src="assets/ANGSANA%20PARK/myrapark.jpg" alt="Angsana Park">
        <h1>ANGSANA PARK</h1>
      </article>
      <article class="homes-banner-slide" aria-hidden="true">
        <img src="assets/DAHLIA%20IDAMAN/main-hero.jpg" alt="Dahlia Idaman residences" style="object-position: center 75%;">
        <h1>DAHLIA IDAMAN</h1>
      </article>
      <article class="homes-banner-slide" aria-hidden="true">
        <img src="assets/MAWAR%20IDAMAN/myragardens.png" alt="Mawar Idaman residences">
        <h1>MAWAR IDAMAN</h1>
      </article>
      <article class="homes-banner-slide" aria-hidden="true">
        <img src="assets/MELATI%20IDAMAN/myraputri.jpg" alt="Melati Idaman residences">
        <h1>MELATI IDAMAN</h1>
      </article>
      <article class="homes-banner-slide" aria-hidden="true">
        <img src="assets/MELUR%20IDAMAN/main.jpg" alt="Melur Idaman residences">
        <h1>MELUR IDAMAN</h1>
      </article>
      <article class="homes-banner-slide" aria-hidden="true">
        <img src="assets/ORCHID%20PARK/putraidaman.jpg" alt="Orchid Park residences">
        <h1>ORCHID PARK</h1>
      </article>
      <article class="homes-banner-slide" aria-hidden="true">
        <img src="assets/SEROJA%20PARK/main.jpg" alt="Seroja Park residences">
        <h1>SEROJA PARK</h1>
      </article>
    </div>
    <div class="homes-banner-progress" aria-label="Slide 1 of 8">
      <span class="homes-banner-current" id="homesBannerCurrent">01</span>
      <div class="homes-banner-track" aria-hidden="true">
        <span class="homes-banner-fill" id="homesBannerFill"></span>
      </div>
      <span class="homes-banner-total" id="homesBannerTotal">08</span>
    </div>
  </section>
  <section class="page-content-section homes-listing-section">
    <div class="container">
      <h1 class="homes-listing-title">Our Homes</h1>
      <div class="home-filter-bar" aria-label="Filter homes">
        <div class="home-filter" data-filter-group="status">
          <button class="home-filter-toggle" type="button" aria-expanded="false" aria-haspopup="true">
            <span>Status</span><i class="fas fa-caret-down" aria-hidden="true"></i>
          </button>
          <div class="home-filter-menu" role="group" aria-label="Filter by status" hidden>
            <button type="button" class="home-filter-option is-selected" data-value="all">All</button>
            <button type="button" class="home-filter-option" data-value="development">In Development</button>
            <button type="button" class="home-filter-option" data-value="completed">Completed</button>
            <button type="button" class="home-filter-option" data-value="sold-out">Sold Out</button>
          </div>
        </div>
        <div class="home-filter" data-filter-group="location">
          <button class="home-filter-toggle" type="button" aria-expanded="false" aria-haspopup="true">
            <span>Location</span><i class="fas fa-caret-down" aria-hidden="true"></i>
          </button>
          <div class="home-filter-menu" role="group" aria-label="Filter by location" hidden>
            <button type="button" class="home-filter-option is-selected" data-value="all">All</button>
            <button type="button" class="home-filter-option" data-value="desa-pinggiran-putra">Desa Pinggiran Putra</button>
            <button type="button" class="home-filter-option" data-value="kundang">Kundang, Rawang</button>
            <button type="button" class="home-filter-option" data-value="dengkil">Dengkil</button>
            <button type="button" class="home-filter-option" data-value="nilai">Nilai Impian</button>
            <button type="button" class="home-filter-option" data-value="puchong">Pulau Meranti, Puchong</button>
          </div>
        </div>
      </div>
      <p class="urh-sst-banner"><i class="fas fa-receipt" aria-hidden="true"></i> All prices include SST.</p>
      <div class="home-project-grid">
<article class="home-project-card" data-status="completed" data-id="P001" data-location="dengkil">
          <div class="home-project-media">
            <img class="home-project-image" src="assets/ANGGERIK%20PARK/galeri1.jpg" alt="Anggerik Park homes in Dengkil">
            <div class="home-project-logo"><img src="assets/ANGGERIK PARK/ANGGERIK PARK LOGO.png" alt="Anggerik Park"></div>
          </div>
          <div class="home-project-copy">
            <div class="home-project-info">
              <h2>Anggerik Park</h2>
              <p class="home-project-location">Dengkil, Selangor</p>
              <p class="home-project-type">Townhouse</p>
              <p class="home-project-detail">Tenure: Freehold<br>Family residence</p>
              <div data-price-for="P001"></div>
            </div>
            <div class="home-project-actions">
              <a class="home-project-icon" href="https://maps.google.com/?q=Saujana+Idaman+Dengkil" target="_blank" rel="noopener noreferrer" aria-label="View Anggerik Park on Google Maps"><i class="fas fa-map-marked-alt"></i></a>
              <a class="home-project-icon" href="https://wa.me/60108676714?text=Hi%21%20I%27m%20interested%20in%20Anggerik%20Park%20on%20UrHome%20UrFuture." target="_blank" rel="noopener noreferrer" aria-label="Ask about Anggerik Park on WhatsApp"><i class="fas fa-face-smile"></i></a>
            </div>
            <a class="home-project-button" href="anggerik-park.php">View Property</a>
          </div>
        </article>
<article class="home-project-card" data-status="completed" data-id="P002" data-location="nilai">
          <div class="home-project-media">
            <img class="home-project-image" src="assets/ANGSANA%20PARK/myrapark.jpg" alt="Angsana Park in Nilai Impian">
            <div class="home-project-logo"><img src="assets/ANGSANA PARK/ANGSANA PARK LOGO.png" alt="Angsana Park"></div>
          </div>
          <div class="home-project-copy">
            <div class="home-project-info">
              <h2>Angsana Park</h2>
              <p class="home-project-location">Nilai Impian, Negeri Sembilan</p>
              <p class="home-project-type">Serviced Apartment</p>
              <p class="home-project-detail">Tenure: Freehold<br>New township living</p>
              <div data-price-for="P002"></div>
            </div>
            <div class="home-project-actions">
              <a class="home-project-icon" href="https://maps.google.com/?q=Myra+Park+Nilai+Impian" target="_blank" rel="noopener noreferrer" aria-label="View Angsana Park on Google Maps"><i class="fas fa-map-marked-alt"></i></a>
              <a class="home-project-icon" href="https://wa.me/60108676714?text=Hi%21%20I%27m%20interested%20in%20Angsana%20Park%20on%20UrHome%20UrFuture." target="_blank" rel="noopener noreferrer" aria-label="Ask about Angsana Park on WhatsApp"><i class="fas fa-face-smile"></i></a>
            </div>
            <a class="home-project-button" href="angsana-park.php">View Property</a>
          </div>
        </article>
<article class="home-project-card" data-status="development" data-id="P003" data-location="kundang">
          <div class="home-project-media">
            <img class="home-project-image" src="assets/DAHLIA%20IDAMAN/main-hero.jpg" alt="Dahlia Idaman residences">
            <div class="home-project-logo"><img src="assets/DAHLIA IDAMAN/DAHLIA IDAMAN LOGO.png" alt="Dahlia Idaman"></div>
          </div>
          <div class="home-project-copy">
            <div class="home-project-info">
              <h2>Dahlia Idaman</h2>
              <p class="home-project-location">Kundang, Rawang</p>
              <p class="home-project-type">Township Residence</p>
              <p class="home-project-detail">Tenure: Leasehold<br>Green surroundings</p>
              <div data-price-for="P003"></div>
            </div>
            <div class="home-project-actions">
              <a class="home-project-icon" href="https://maps.google.com/?q=Garden+Idaman+Kundang+Rawang" target="_blank" rel="noopener noreferrer" aria-label="View Dahlia Idaman on Google Maps"><i class="fas fa-map-marked-alt"></i></a>
              <a class="home-project-icon" href="https://wa.me/60108676714?text=Hi%21%20I%27m%20interested%20in%20Dahlia%20Idaman%20on%20UrHome%20UrFuture." target="_blank" rel="noopener noreferrer" aria-label="Ask about Dahlia Idaman on WhatsApp"><i class="fas fa-face-smile"></i></a>
            </div>
            <a class="home-project-button" href="dahlia-idaman.php">View Property</a>
          </div>
        </article>
<article class="home-project-card" data-status="completed" data-id="P004" data-location="kundang">
          <div class="home-project-media">
            <img class="home-project-image" src="assets/MAWAR%20IDAMAN/myragardens.png" alt="Mawar Idaman homes in Kundang, Rawang">
            <div class="home-project-logo"><img src="assets/MAWAR IDAMAN/MAWAR IDAMAN LOGO.png" alt="Mawar Idaman"></div>
          </div>
          <div class="home-project-copy">
            <div class="home-project-info">
              <h2>Mawar Idaman</h2>
              <p class="home-project-location">Kundang, Rawang</p>
              <p class="home-project-type">Township Residence</p>
              <p class="home-project-detail">Tenure: Leasehold<br>Clubhouse &amp; Scenic Lake</p>
              <div data-price-for="P004"></div>
            </div>
            <div class="home-project-actions">
              <a class="home-project-icon" href="https://maps.google.com/?q=Myra+Gardens+Kundang+Rawang" target="_blank" rel="noopener noreferrer" aria-label="View Mawar Idaman on Google Maps"><i class="fas fa-map-marked-alt"></i></a>
              <a class="home-project-icon" href="https://wa.me/60108676714?text=Hi%21%20I%27m%20interested%20in%20Mawar%20Idaman%20on%20UrHome%20UrFuture." target="_blank" rel="noopener noreferrer" aria-label="Ask about Mawar Idaman on WhatsApp"><i class="fas fa-face-smile"></i></a>
            </div>
            <a class="home-project-button" href="mawar-idaman.php">View Property</a>
          </div>
        </article>
<article class="home-project-card" data-status="completed" data-id="P005" data-location="desa-pinggiran-putra">
          <div class="home-project-media">
            <img class="home-project-image" src="assets/MELATI%20IDAMAN/myraputri.jpg" alt="Melati Idaman residences in Desa Pinggiran Putra, Dengkil">
            <div class="home-project-logo"><img src="assets/MELATI IDAMAN/MELATI IDAMAN LOGO.png" alt="Melati Idaman"></div>
          </div>
          <div class="home-project-copy">
            <div class="home-project-info">
              <h2>Melati Idaman</h2>
              <p class="home-project-location">Desa Pinggiran Putra, Dengkil, Selangor</p>
              <p class="home-project-type">Apartment</p>
              <p class="home-project-detail">904 sq. ft.<br>3 Bedrooms  ·  2 Bathrooms</p>
              <div data-price-for="P005"></div>
            </div>
            <div class="home-project-actions">
              <a class="home-project-icon" href="https://maps.google.com/?q=Myra+Putri+Desa+Pinggiran+Putra" target="_blank" rel="noopener noreferrer" aria-label="View Melati Idaman on Google Maps"><i class="fas fa-map-marked-alt"></i></a>
              <a class="home-project-icon" href="https://wa.me/60108676714?text=Hi%21%20I%27m%20interested%20in%20Melati%20Idaman%20on%20UrHome%20UrFuture." target="_blank" rel="noopener noreferrer" aria-label="Ask about Melati Idaman on WhatsApp"><i class="fas fa-face-smile"></i></a>
            </div>
            <a class="home-project-button" href="melati-idaman.php">View Property</a>
          </div>
        </article>
<article class="home-project-card" data-status="development" data-id="P006" data-location="puchong">
          <div class="home-project-media">
            <img class="home-project-image" src="assets/MELUR%20IDAMAN/main.jpg" alt="Melur Idaman homes in Pulau Meranti, Puchong">
            <div class="home-project-logo"><img src="assets/MELUR IDAMAN/MELUR IDAMAN LOGO.png" alt="Melur Idaman"></div>
          </div>
          <div class="home-project-copy">
            <div class="home-project-info">
              <h2>Melur Idaman</h2>
              <p class="home-project-location">Kampung Pulau Meranti, Puchong</p>
              <p class="home-project-type">3-Storey Terrace</p>
              <p class="home-project-detail">Tenure: Freehold<br>5 Bedrooms  ·  5 Bathrooms</p>
              <div data-price-for="P006"></div>
            </div>
            <div class="home-project-actions">
              <a class="home-project-icon" href="https://maps.google.com/?q=Myra+Meranti+Puchong" target="_blank" rel="noopener noreferrer" aria-label="View Melur Idaman on Google Maps"><i class="fas fa-map-marked-alt"></i></a>
              <a class="home-project-icon" href="https://wa.me/60108676714?text=Hi%21%20I%27m%20interested%20in%20Melur%20Idaman%20on%20UrHome%20UrFuture." target="_blank" rel="noopener noreferrer" aria-label="Ask about Melur Idaman on WhatsApp"><i class="fas fa-face-smile"></i></a>
            </div>
            <a class="home-project-button" href="melur-idaman.php">View Property</a>
          </div>
        </article>
<article class="home-project-card" data-status="completed" data-id="P007" data-location="desa-pinggiran-putra">
          <div class="home-project-media">
            <img class="home-project-image" src="assets/ORCHID%20PARK/putraidaman.jpg" alt="Orchid Park residences in Desa Pinggiran Putra">
            <div class="home-project-logo"><img src="assets/ORCHID PARK/ORCHID PARK LOGO.png" alt="Orchid Park"></div>
          </div>
          <div class="home-project-copy">
            <div class="home-project-info">
              <h2>Orchid Park</h2>
              <p class="home-project-location">Desa Pinggiran Putra, Selangor</p>
              <p class="home-project-type">Apartment</p>
              <p class="home-project-detail">Tenure: Leasehold<br>Near Putrajaya</p>
              <div data-price-for="P007"></div>
            </div>
            <div class="home-project-actions">
              <a class="home-project-icon" href="https://maps.google.com/?q=Putra+Idaman+Desa+Pinggiran+Putra" target="_blank" rel="noopener noreferrer" aria-label="View Orchid Park on Google Maps"><i class="fas fa-map-marked-alt"></i></a>
              <a class="home-project-icon" href="https://wa.me/60108676714?text=Hi%21%20I%27m%20interested%20in%20Orchid%20Park%20on%20UrHome%20UrFuture." target="_blank" rel="noopener noreferrer" aria-label="Ask about Orchid Park on WhatsApp"><i class="fas fa-face-smile"></i></a>
            </div>
            <a class="home-project-button" href="orchid-park.php">View Property</a>
          </div>
        </article>
<article class="home-project-card" data-status="sold-out" data-id="P008" data-location="desa-pinggiran-putra">
          <div class="home-project-media">
            <img class="home-project-image" src="assets/SEROJA%20PARK/main.jpg" alt="Seroja Park homes in Desa Pinggiran Putra">
            <div class="home-project-logo"><img src="assets/SEROJA PARK/SEROJA PARK LOGO.png" alt="Seroja Park"></div>
          </div>
          <div class="home-project-copy">
            <div class="home-project-info">
              <h2>Seroja Park</h2>
              <p class="home-project-location">Desa Pinggiran Putra</p>
              <p class="home-project-type">Double-Storey Homes</p>
              <p class="home-project-detail">Tenure: Leasehold<br>Limited to 18 homes</p>
              <div data-price-for="P008"></div>
            </div>
            <div class="home-project-actions">
              <a class="home-project-icon" href="https://maps.google.com/?q=DPP+18+Desa+Pinggiran+Putra" target="_blank" rel="noopener noreferrer" aria-label="View Seroja Park on Google Maps"><i class="fas fa-map-marked-alt"></i></a>
              <a class="home-project-icon" href="https://wa.me/60108676714?text=Hi%21%20I%27m%20interested%20in%20Seroja%20Park%20on%20UrHome%20UrFuture." target="_blank" rel="noopener noreferrer" aria-label="Ask about Seroja Park on WhatsApp"><i class="fas fa-face-smile"></i></a>
            </div>
            <a class="home-project-button" href="seroja-park.php">View Property</a>
          </div>
        </article>
        
        
        
        
        
        
        
        
      </div>
      <p class="home-filter-empty" hidden>No homes match these filters.</p>
    </div>
  </section>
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
            <!-- Live Form Feedback Toast -->
            <div class="form-feedback" id="formFeedback"></div>
          </form>
        </div>
      </div>

      <!-- Social Media & Brand Disclaimer -->
      <div class="footer-center">
        <div class="footer-brand-logo">
          <img src="assets/logo/LOGO LATEST.png" alt="URHOME URFUTURE logo" class="f-logo">
        </div>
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
<script src="<?= urh_v('assets/app.js') ?>"></script>
  <script src="<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="<?= urh_v('assets/js/property-content.js') ?>"></script>
  <script src="<?= urh_v('assets/js/urhome-session.js') ?>"></script>
  <script>
    /* Live prices, units and stage from the property data (admin edits show here too) */
    (function () {
      "use strict";
      document.querySelectorAll("[data-price-for]").forEach(function (slot) {
        var p = URH_DB.getProperty(slot.getAttribute("data-price-for"));
        if (!p) return;
        slot.outerHTML = URH_PROPERTY.cardPriceHtml(p);
        var card = document.querySelector('.home-project-card[data-id="' + p.propertyID + '"]');
        if (card) card.setAttribute("data-status", URH_PROPERTY.statusKey(p));
      });
    })();
  </script>
</body>
</html>






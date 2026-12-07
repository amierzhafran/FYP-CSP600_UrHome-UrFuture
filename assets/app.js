/**
 * MYRA OFFICIAL REPLICATION SCRIPT
 * Native Vanilla JavaScript interactions, animations, and sliders
 */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  /* ==========================================================================
     SHARED FOOTER
     ========================================================================== */
  const existingFooter = document.querySelector("footer");
  if (existingFooter) {
    const footer = document.createElement("footer");
    footer.className = "footer site-footer";
    footer.id = "siteFooter";
    footer.innerHTML = `
      <div class="footer-container footer-main">
        <div class="footer-brand">
          <div class="footer-brand-row">
            <img src="assets/logo/LOGO LATEST TRANSPARENT.png" alt="URHOME URFUTURE" class="footer-logo">
            <div class="footer-brand-name">URHOME URFUTURE</div>
          </div>
          <div class="footer-project-logos">
            <img src="assets/logo/Logo UiTM TRANSPARENT.png" alt="UiTM" class="footer-uitm-logo">
            <div class="footer-project-text">FINAL<br>YEAR PROJECT</div>
          </div>
        </div>

        <div class="footer-center">
          <div class="footer-socials" aria-label="Social media">
            <a href="https://wa.me/60108676714?text=Hi%21%20I%27d%20like%20to%20inquire%20about%20a%20property%20on%20UrHome%20UrFuture." target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
            <a href="https://www.facebook.com/amierzhafran" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
            <a href="https://x.com/amier_zhafran" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)"><i class="fab fa-x-twitter"></i></a>
            <a href="https://www.instagram.com/ame_zafre/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
            <a href="https://www.tiktok.com/@amierzhafran" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><i class="fab fa-tiktok"></i></a>
          </div>
          <p class="footer-bottom">&copy; 2026 URHOME URFUTURE. Built for final year project, Malaysia. All Rights Reserved.</p>
        </div>

        <nav class="policy-container" aria-label="Policy links">
          <div class="policy-links">
            <a href="story.php" class="policy-item">Terms of Use</a>
            <a href="story.php" class="policy-item">PDPA</a>
            <a href="story.php" class="policy-item">Corporate Info</a>
          </div>
        </nav>
      </div>
    `;
    existingFooter.replaceWith(footer);
  }

  /* ==========================================================================
     1. NOTICE TO PURCHASERS POPUP
     ========================================================================== */
  const noticePopup = document.getElementById("noticePopup");
  const popupCloseBtn = document.getElementById("popupCloseBtn");
  const popupAckBtn = document.getElementById("popupAcknowledgeBtn");
  const reopenNoticeBtn = document.getElementById("reopenNotice");

  function closeNotice() {
    if (noticePopup) {
      noticePopup.classList.add("hidden");
      document.body.style.overflow = "";
    }
  }

  function openNotice() {
    if (noticePopup) {
      noticePopup.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    }
  }

  if (popupCloseBtn) {
    popupCloseBtn.addEventListener("click", closeNotice);
  }

  if (popupAckBtn) {
    popupAckBtn.addEventListener("click", closeNotice);
  }

  if (reopenNoticeBtn) {
    reopenNoticeBtn.addEventListener("click", function (e) {
      if (noticePopup) {
        e.preventDefault();
        openNotice();
      }
    });
  }

  // Dismiss popup with ESC key or outside click
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && noticePopup && !noticePopup.classList.contains("hidden")) {
      closeNotice();
    }
  });

  if (noticePopup) {
    noticePopup.addEventListener("click", function (e) {
      if (e.target === noticePopup) {
        closeNotice();
      }
    });
  }

  /* ==========================================================================
     2. NAVIGATION SCROLL EFFECT & MOBILE DRAWER
     ========================================================================== */
  const desktopNavWrapper = document.getElementById("desktopNavWrapper");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const sideNav = document.getElementById("sideNav");
  const sideNavCloseBtn = document.getElementById("sideNavCloseBtn");
  const navOverlay = document.getElementById("navOverlay");
  const sideLinks = document.querySelectorAll(".side-link");

  // Sticky nav header on scroll
  window.addEventListener("scroll", function () {
    if (window.scrollY > 40) {
      if (desktopNavWrapper) desktopNavWrapper.classList.add("scrolled");
    } else {
      if (desktopNavWrapper) desktopNavWrapper.classList.remove("scrolled");
    }
  }, { passive: true });

  // Mobile Hamburger Toggle
  function openMobileMenu() {
    if (hamburgerBtn) hamburgerBtn.classList.add("is-active");
    if (sideNav) {
      sideNav.classList.add("open");
      sideNav.setAttribute("aria-hidden", "false");
    }
    if (navOverlay) navOverlay.classList.add("show");
    document.body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    if (hamburgerBtn) hamburgerBtn.classList.remove("is-active");
    if (sideNav) {
      sideNav.classList.remove("open");
      sideNav.setAttribute("aria-hidden", "true");
    }
    if (navOverlay) navOverlay.classList.remove("show");
    document.body.style.overflow = "";
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", function () {
      if (sideNav && sideNav.classList.contains("open")) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (sideNavCloseBtn) {
    sideNavCloseBtn.addEventListener("click", closeMobileMenu);
  }

  if (navOverlay) {
    navOverlay.addEventListener("click", closeMobileMenu);
  }

  sideLinks.forEach(function (link) {
    link.addEventListener("click", closeMobileMenu);
  });

  /* ==========================================================================
     3. HERO INTERACTIVE SLIDER
     ========================================================================== */
  const slidesWrapper = document.getElementById("slidesWrapper");
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const sliderSection = document.getElementById("heroSliderSection");

  const totalSlides = slides.length;
  const activeSlideIndex = Array.from(slides).findIndex(function (slide) {
    return slide.classList.contains("current");
  });
  let currentIndex = activeSlideIndex >= 0 ? activeSlideIndex : 0;
  let autoplayInterval = null;
  const autoplayDuration = 5500;

  function goToSlide(index) {
    if (!slidesWrapper || totalSlides === 0) return;
    
    // Normalize index
    if (index >= totalSlides) {
      currentIndex = 0;
    } else if (index < 0) {
      currentIndex = totalSlides - 1;
    } else {
      currentIndex = index;
    }

    // Apply smooth sliding translation
    slidesWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Update active class for slide animations
    slides.forEach(function (slide, idx) {
      slide.classList.toggle("current", idx === currentIndex);
    });

    // Update pagination dots
    dots.forEach(function (dot, idx) {
      dot.classList.toggle("active", idx === currentIndex);
    });
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  function startAutoplay() {
    if (!slidesWrapper || totalSlides === 0 || slidesWrapper.dataset.autoplay === "false") return;
    stopAutoplay();
    autoplayInterval = setInterval(nextSlide, autoplayDuration);
  }

  function stopAutoplay() {
    if (autoplayInterval) {
      clearInterval(autoplayInterval);
      autoplayInterval = null;
    }
  }

  // Event Listeners for Controls
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      stopAutoplay();
      nextSlide();
      startAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      stopAutoplay();
      prevSlide();
      startAutoplay();
    });
  }

  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      const targetIndex = parseInt(this.getAttribute("data-index"), 10);
      stopAutoplay();
      goToSlide(targetIndex);
      startAutoplay();
    });
  });

  // Pause on hover
  if (sliderSection) {
    sliderSection.addEventListener("mouseenter", stopAutoplay);
    sliderSection.addEventListener("mouseleave", startAutoplay);
  }

  // Keyboard Navigation
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") {
      stopAutoplay();
      nextSlide();
      startAutoplay();
    } else if (e.key === "ArrowLeft") {
      stopAutoplay();
      prevSlide();
      startAutoplay();
    }
  });

  // Mobile Touch Swipe Handling
  let touchStartX = 0;
  let touchEndX = 0;

  if (slidesWrapper) {
    slidesWrapper.addEventListener("touchstart", function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    slidesWrapper.addEventListener("touchend", function (e) {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipeGesture();
    }, { passive: true });
  }

  function handleSwipeGesture() {
    const swipeThreshold = 50;
    if (touchEndX < touchStartX - swipeThreshold) {
      // Swiped Left -> Next Slide
      stopAutoplay();
      nextSlide();
      startAutoplay();
    } else if (touchEndX > touchStartX + swipeThreshold) {
      // Swiped Right -> Previous Slide
      stopAutoplay();
      prevSlide();
      startAutoplay();
    }
  }

  // Initialize Slider
  goToSlide(currentIndex);
  startAutoplay();

  /* ==========================================================================
     3A. HOMES PAGE FEATURED PROPERTY ROTATION
     ========================================================================== */
  const homesHero = document.getElementById("homesHero");
  const homesBannerSlides = homesHero
    ? homesHero.querySelectorAll(".homes-banner-slide")
    : [];
  const homesBannerCurrent = document.getElementById("homesBannerCurrent");
  const homesBannerTotal = document.getElementById("homesBannerTotal");
  const homesBannerFill = document.getElementById("homesBannerFill");
  let homesBannerIndex = 0;

  function showHomesBannerSlide(index) {
    if (homesBannerSlides.length === 0) return;

    homesBannerIndex = (index + homesBannerSlides.length) % homesBannerSlides.length;
    homesBannerSlides.forEach(function (slide, slideIndex) {
      const isActive = slideIndex === homesBannerIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
    });

    if (homesBannerCurrent) {
      homesBannerCurrent.textContent = String(homesBannerIndex + 1).padStart(2, "0");
    }
    if (homesBannerTotal) {
      homesBannerTotal.textContent = String(homesBannerSlides.length).padStart(2, "0");
    }
    if (homesHero) {
      homesHero.setAttribute(
        "aria-label",
        `Featured Myra homes, slide ${homesBannerIndex + 1} of ${homesBannerSlides.length}`
      );
    }
    const homesBannerProgress = homesHero
      ? homesHero.querySelector(".homes-banner-progress")
      : null;
    if (homesBannerProgress) {
      homesBannerProgress.setAttribute(
        "aria-label",
        `Slide ${homesBannerIndex + 1} of ${homesBannerSlides.length}`
      );
    }
    if (homesBannerFill) {
      homesBannerFill.style.width = `${((homesBannerIndex + 1) / homesBannerSlides.length) * 100}%`;
    }
  }

  if (homesBannerSlides.length > 1) {
    showHomesBannerSlide(0);
    setInterval(function () {
      showHomesBannerSlide(homesBannerIndex + 1);
    }, 5500);
  }

  /* ==========================================================================
     4. PROPERTY PORTFOLIO FILTERING
     ========================================================================== */
  const filterButtons = document.querySelectorAll(".filter-tab");
  const propertyCards = document.querySelectorAll(".property-card");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      filterButtons.forEach(function (btn) { btn.classList.remove("active"); });
      this.classList.add("active");

      const filterVal = this.getAttribute("data-filter");

      propertyCards.forEach(function (card) {
        const categories = card.getAttribute("data-category") || "";
        if (filterVal === "all" || categories.includes(filterVal)) {
          card.style.display = "flex";
          card.style.opacity = "0";
          card.style.transform = "scale(0.96)";
          setTimeout(function () {
            card.style.transition = "opacity 0.4s ease, transform 0.4s ease";
            card.style.opacity = "1";
            card.style.transform = "scale(1)";
          }, 30);
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  /* ==========================================================================
     5. HOMES PAGE FILTER MENUS
     ========================================================================== */
  const homeFilterGroups = document.querySelectorAll(".home-filter");
  const homeProjectCards = document.querySelectorAll(".home-project-card");
  const homeFilterEmpty = document.querySelector(".home-filter-empty");
  const selectedHomeFilters = {
    status: "all",
    location: "all"
  };

  function updateHomeProjectFilters() {
    let visibleProjects = 0;

    homeProjectCards.forEach(function (card) {
      const matchesStatus = selectedHomeFilters.status === "all" ||
        card.getAttribute("data-status") === selectedHomeFilters.status;
      const matchesLocation = selectedHomeFilters.location === "all" ||
        card.getAttribute("data-location") === selectedHomeFilters.location;
      const isVisible = matchesStatus && matchesLocation;

      card.hidden = !isVisible;
      if (isVisible) visibleProjects += 1;
    });

    if (homeFilterEmpty) {
      homeFilterEmpty.hidden = visibleProjects > 0;
    }
  }

  function closeHomeFilterMenus(exceptGroup) {
    homeFilterGroups.forEach(function (group) {
      if (group === exceptGroup) return;

      const toggle = group.querySelector(".home-filter-toggle");
      const menu = group.querySelector(".home-filter-menu");
      const icon = toggle ? toggle.querySelector("i") : null;
      group.classList.remove("is-open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
      if (menu) menu.hidden = true;
      if (icon) {
        icon.classList.remove("fa-caret-up");
        icon.classList.add("fa-caret-down");
      }
    });
  }

  homeFilterGroups.forEach(function (group) {
    const filterName = group.getAttribute("data-filter-group");
    const toggle = group.querySelector(".home-filter-toggle");
    const label = toggle ? toggle.querySelector("span") : null;
    const menu = group.querySelector(".home-filter-menu");
    const icon = toggle ? toggle.querySelector("i") : null;

    if (!filterName || !toggle || !menu || !label) return;

    toggle.addEventListener("click", function () {
      const shouldOpen = menu.hidden;
      closeHomeFilterMenus(group);
      menu.hidden = !shouldOpen;
      group.classList.toggle("is-open", shouldOpen);
      toggle.setAttribute("aria-expanded", String(shouldOpen));
      if (icon) {
        icon.classList.toggle("fa-caret-up", shouldOpen);
        icon.classList.toggle("fa-caret-down", !shouldOpen);
      }
    });

    group.querySelectorAll(".home-filter-option").forEach(function (option) {
      option.addEventListener("click", function () {
        selectedHomeFilters[filterName] = option.getAttribute("data-value") || "all";
        group.querySelectorAll(".home-filter-option").forEach(function (item) {
          const isSelected = item === option;
          item.classList.toggle("is-selected", isSelected);
          item.setAttribute("aria-pressed", String(isSelected));
        });
        label.textContent = option.getAttribute("data-value") === "all"
          ? filterName.charAt(0).toUpperCase() + filterName.slice(1)
          : option.textContent.trim();
        menu.hidden = true;
        group.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        if (icon) {
          icon.classList.remove("fa-caret-up");
          icon.classList.add("fa-caret-down");
        }
        updateHomeProjectFilters();
      });
    });
  });

  document.addEventListener("click", function (event) {
    if (event.target instanceof Element && !event.target.closest(".home-filter")) {
      closeHomeFilterMenus();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeHomeFilterMenus();
  });

  /* ==========================================================================
     6. NEWSLETTER SUBSCRIPTION INTERACTION
     ========================================================================== */
  const subscribeForm = document.getElementById("subscribeForm");
  const contactEmail = document.getElementById("contactEmail");
  const formFeedback = document.getElementById("formFeedback");

  if (subscribeForm) {
    subscribeForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const emailVal = contactEmail ? contactEmail.value.trim() : "";
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailVal || !emailRegex.test(emailVal)) {
        if (formFeedback) {
          formFeedback.textContent = "Please provide a valid email address.";
          formFeedback.className = "form-feedback error";
        }
        return;
      }

      // Simulate network request
      const submitBtn = subscribeForm.querySelector(".subscribe-submit-btn");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
      }

      setTimeout(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i class="far fa-paper-plane"></i> <span class="btn-text">Subscribed!</span>';
        }

        if (formFeedback) {
          formFeedback.textContent = "Thanks for subscribing! Sit tight, we'll keep you updated with the latest launches.";
          formFeedback.className = "form-feedback success";
        }

        if (contactEmail) {
          contactEmail.value = "";
        }

        setTimeout(function () {
          if (submitBtn) {
            submitBtn.innerHTML = '<i class="far fa-paper-plane"></i> <span class="btn-text">Subscribe</span>';
          }
        }, 4000);
      }, 900);
    });
  }

  /* ==========================================================================
     7. ACTIVE PAGE NAVIGATION
     ========================================================================== */
  const navLinks = document.querySelectorAll(".nav-content .nav-button");
  const currentPage = window.location.pathname.split("/").pop() || "index.php";

  navLinks.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === currentPage);
  });

  console.log("MYRA Frontend Clone successfully initialized.");
});


// Liencon landing page scripts (no libraries)

/** Toggle the mobile menu (Bulma burger). */
function setupNavbarBurger() {
  const burgerButton = document.getElementById("navbar-burger");
  const navbarMenu = document.getElementById("navbar-menu");

  burgerButton.addEventListener("click", () => {
    const isOpen = burgerButton.classList.toggle("is-active");
    navbarMenu.classList.toggle("is-active");
    burgerButton.setAttribute("aria-expanded", isOpen);
  });

  // Close the menu after clicking a link
  navbarMenu.querySelectorAll("a").forEach((menuLink) => {
    menuLink.addEventListener("click", () => {
      burgerButton.classList.remove("is-active");
      navbarMenu.classList.remove("is-active");
    });
  });
}

/** Add a stronger shadow to the navbar when the page scrolls. */
function setupNavbarShadow() {
  const navbar = document.getElementById("main-navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 40);
  });
}

/** Simple auto-playing hero slider with arrows and dots. */
function setupHeroSlider() {
  const slideElements = document.querySelectorAll(".hero-slider .slide");
  const dotsContainer = document.querySelector(".slider-dots");
  const slideIntervalMs = 6000;
  let currentSlideIndex = 0;
  let autoplayTimer;

  // Create one dot per slide
  slideElements.forEach((_, slideIndex) => {
    const dotButton = document.createElement("button");
    dotButton.setAttribute("aria-label", `Ir a la diapositiva ${slideIndex + 1}`);
    dotButton.addEventListener("click", () => showSlide(slideIndex));
    dotsContainer.appendChild(dotButton);
  });
  const dotButtons = dotsContainer.querySelectorAll("button");

  function showSlide(newSlideIndex) {
    slideElements[currentSlideIndex].classList.remove("is-active");
    dotButtons[currentSlideIndex].classList.remove("is-active");
    currentSlideIndex = (newSlideIndex + slideElements.length) % slideElements.length;
    slideElements[currentSlideIndex].classList.add("is-active");
    dotButtons[currentSlideIndex].classList.add("is-active");
    restartAutoplay();
  }

  function restartAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => showSlide(currentSlideIndex + 1), slideIntervalMs);
  }

  document.querySelector(".slider-arrow.prev").addEventListener("click", () => showSlide(currentSlideIndex - 1));
  document.querySelector(".slider-arrow.next").addEventListener("click", () => showSlide(currentSlideIndex + 1));

  showSlide(0);
}

/** Open gallery images in a Bulma modal. */
function setupGalleryLightbox() {
  const lightboxModal = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-img");

  document.querySelectorAll(".gallery-item").forEach((galleryLink) => {
    galleryLink.addEventListener("click", (clickEvent) => {
      clickEvent.preventDefault();
      lightboxImage.src = galleryLink.href;
      lightboxImage.alt = galleryLink.querySelector("img").alt;
      lightboxModal.classList.add("is-active");
    });
  });

  const closeLightbox = () => lightboxModal.classList.remove("is-active");
  lightboxModal.querySelector(".modal-background").addEventListener("click", closeLightbox);
  lightboxModal.querySelector(".modal-close").addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (keyEvent) => {
    if (keyEvent.key === "Escape") closeLightbox();
  });
}

/** Fade in cards and features when they enter the screen. */
function setupRevealOnScroll() {
  const revealElements = document.querySelectorAll(".service-card, .feature, .gallery-item, .section-head");
  revealElements.forEach((element) => element.classList.add("reveal"));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach((element) => revealObserver.observe(element));
}

document.addEventListener("DOMContentLoaded", () => {
  setupNavbarBurger();
  setupNavbarShadow();
  setupHeroSlider();
  setupGalleryLightbox();
  setupRevealOnScroll();
  document.getElementById("current-year").textContent = new Date().getFullYear();
  console.log("Liencon landing page loaded");
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-navigation");
const navTriggers = document.querySelectorAll(".nav-trigger");
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".slider-dots span");
const prevSlide = document.querySelector(".hero-arrow--prev");
const nextSlide = document.querySelector(".hero-arrow--next");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      navTriggers.forEach((trigger) => {
        trigger.closest(".nav-item")?.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
      });
    }
  });
}

navTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.closest(".nav-item");
    const isOpen = item?.classList.toggle("is-open") ?? false;
    trigger.setAttribute("aria-expanded", String(isOpen));

    navTriggers.forEach((otherTrigger) => {
      if (otherTrigger !== trigger) {
        otherTrigger.closest(".nav-item")?.classList.remove("is-open");
        otherTrigger.setAttribute("aria-expanded", "false");
      }
    });
  });
});

if (slides.length > 1) {
  let currentSlide = 0;
  let slideTimer;

  const showSlide = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === currentSlide);
    });
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === currentSlide);
    });
  };

  const startSlider = () => {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => showSlide(currentSlide + 1), 3000);
  };

  prevSlide?.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    startSlider();
  });

  nextSlide?.addEventListener("click", () => {
    showSlide(currentSlide + 1);
    startSlider();
  });

  startSlider();
}

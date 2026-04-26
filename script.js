const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const currentYear = document.querySelector("#current-year");
const formFeedback = document.querySelector("#form-feedback");
const enrollmentForm = document.querySelector("#enrollment-form");
const courseGalleries = document.querySelectorAll(".course-media-grid");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("is-open");
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    });
  });
}

if (enrollmentForm && formFeedback) {
  enrollmentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formFeedback.textContent =
      "Seu interesse foi registrado. Para agilizar o atendimento, você também pode falar com a equipe pelo WhatsApp.";
  });
}

courseGalleries.forEach((gallery, galleryIndex) => {
  const items = Array.from(gallery.children);

  if (!items.length) {
    return;
  }

  gallery.classList.add("is-carousel");
  gallery.classList.toggle("is-single-slide", items.length === 1);

  const track = document.createElement("div");
  track.className = "course-carousel-track";

  items.forEach((item, itemIndex) => {
    item.classList.add("course-carousel-slide");
    item.dataset.slideIndex = String(itemIndex);
    track.appendChild(item);
  });

  gallery.innerHTML = "";

  const viewport = document.createElement("div");
  viewport.className = "course-carousel-viewport";
  viewport.appendChild(track);
  gallery.appendChild(viewport);

  const controls = document.createElement("div");
  controls.className = "course-carousel-controls";

  const prevButton = document.createElement("button");
  prevButton.type = "button";
  prevButton.className = "course-carousel-button";
  prevButton.setAttribute("aria-label", "Imagem anterior");
  prevButton.textContent = "<";

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "course-carousel-button";
  nextButton.setAttribute("aria-label", "Proxima imagem");
  nextButton.textContent = ">";

  const dots = document.createElement("div");
  dots.className = "course-carousel-dots";

  let currentIndex = 0;
  let autoplayId = null;

  const dotButtons = items.map((_, itemIndex) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "course-carousel-dot";
    dot.setAttribute("aria-label", `Ir para imagem ${itemIndex + 1}`);

    dot.addEventListener("click", () => {
      currentIndex = itemIndex;
      updateCarousel();
      startAutoplay();
    });

    dots.appendChild(dot);
    return dot;
  });

  function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dotButtons.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === currentIndex);
    });

    prevButton.disabled = items.length <= 1;
    nextButton.disabled = items.length <= 1;
  }

  function goToSlide(nextIndex) {
    currentIndex = (nextIndex + items.length) % items.length;
    updateCarousel();
  }

  function stopAutoplay() {
    if (autoplayId) {
      clearInterval(autoplayId);
      autoplayId = null;
    }
  }

  function startAutoplay() {
    stopAutoplay();

    if (items.length <= 1) {
      return;
    }

    autoplayId = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 4200);
  }

  prevButton.addEventListener("click", () => {
    goToSlide(currentIndex - 1);
    startAutoplay();
  });

  nextButton.addEventListener("click", () => {
    goToSlide(currentIndex + 1);
    startAutoplay();
  });

  gallery.addEventListener("mouseenter", stopAutoplay);
  gallery.addEventListener("mouseleave", startAutoplay);
  gallery.addEventListener("focusin", stopAutoplay);
  gallery.addEventListener("focusout", startAutoplay);

  controls.appendChild(prevButton);
  controls.appendChild(dots);
  controls.appendChild(nextButton);
  gallery.appendChild(controls);
  gallery.dataset.galleryIndex = String(galleryIndex);

  updateCarousel();
  startAutoplay();
});

import { appConfig } from "./src/config/app-config.js";
import { blogPosts } from "./src/data/blog-posts.js";
import { createWebSocketBridge } from "./src/services/websocket-service.js";

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const currentYear = document.querySelector("#current-year");
const blogFeed = document.querySelector("#blog-feed");
const formFeedback = document.querySelector("#form-feedback");
const enrollmentForm = document.querySelector("#enrollment-form");
const socketStatusDot = document.querySelector("#socket-status-dot");
const socketStatusLabel = document.querySelector("#socket-status-label");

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

if (blogFeed) {
  const postsMarkup = blogPosts
    .map((post) => {
      const pointsMarkup = post.highlights.map((item) => `<li>${item}</li>`).join("");

      return `
        <article class="blog-post-card">
          <div class="blog-post-meta">
            <span class="blog-post-tag">${post.tag}</span>
            <span>${post.dateLabel}</span>
          </div>
          <h3>${post.title}</h3>
          <p>${post.summary}</p>
          <ul class="blog-post-points">${pointsMarkup}</ul>
        </article>
      `;
    })
    .join("");

  blogFeed.innerHTML = postsMarkup;
}

if (enrollmentForm && formFeedback) {
  enrollmentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formFeedback.textContent =
      "Fluxo de pré-matrícula registrado só no front por enquanto. Próximo passo: enviar para API/CRM/WhatsApp.";
  });
}

const websocketBridge = createWebSocketBridge(appConfig.websocket);

if (socketStatusDot && socketStatusLabel) {
  if (websocketBridge.mode === "standby") {
    socketStatusDot.style.background = "var(--yellow)";
    socketStatusLabel.textContent = "Canal em modo de preparação";
  }

  if (websocketBridge.mode === "enabled") {
    socketStatusDot.style.background = "var(--green)";
    socketStatusLabel.textContent = "Canal pronto para conexão em tempo real";
  }
}

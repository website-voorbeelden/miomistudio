(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.getElementById("main-menu");

  if (menuButton && menu) {
    const closeMenu = () => {
      menu.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      const label = menuButton.querySelector(".sr-only");
      if (label) label.textContent = "Menu openen";
    };

    menuButton.addEventListener("click", () => {
      const willOpen = !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", willOpen);
      menuButton.setAttribute("aria-expanded", String(willOpen));
      const label = menuButton.querySelector(".sr-only");
      if (label) label.textContent = willOpen ? "Menu sluiten" : "Menu openen";
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 860) closeMenu();
    });
  }

  const form = document.getElementById("whatsapp-form");
  const error = document.getElementById("form-error");

  if (form && error) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameField = form.elements.namedItem("name");
      const messageField = form.elements.namedItem("message");
      const name = nameField instanceof HTMLInputElement ? nameField.value.trim() : "";
      const message = messageField instanceof HTMLTextAreaElement ? messageField.value.trim() : "";

      if (!name || !message) {
        error.textContent = "Vul je naam en bericht in.";
        if (!name && nameField instanceof HTMLElement) nameField.focus();
        else if (messageField instanceof HTMLElement) messageField.focus();
        return;
      }

      error.textContent = "";
      const whatsappMessage = `Hey, mijn naam is ${name} en ik had een vraag: ${message}`;
      const url = `https://wa.me/31629487081?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });

    form.querySelectorAll("input, textarea").forEach((field) => {
      field.addEventListener("input", () => {
        if (error.textContent) error.textContent = "";
      });
    });
  }

  const carousel = document.getElementById("review-carousel");
  const previousButton = document.getElementById("reviews-prev");
  const nextButton = document.getElementById("reviews-next");

  if (carousel && previousButton && nextButton) {
    const getStep = () => {
      const card = carousel.querySelector(".review-card");
      if (!(card instanceof HTMLElement)) return 320;
      const styles = window.getComputedStyle(carousel);
      const gap = Number.parseFloat(styles.columnGap || styles.gap) || 14;
      return card.getBoundingClientRect().width + gap;
    };

    previousButton.addEventListener("click", () => {
      carousel.scrollBy({ left: -getStep(), behavior: "auto" });
    });

    nextButton.addEventListener("click", () => {
      carousel.scrollBy({ left: getStep(), behavior: "auto" });
    });
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

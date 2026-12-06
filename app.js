(function () {
  "use strict";

  const VALID_ROUTES = ["home", "services", "portfolio", "contact"];
  const views = document.querySelectorAll(".spa-view");
  const navLinks = document.querySelectorAll("[data-route]");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Client-Side SPA Router (Instant, Non-Animated) ---------- */
  function getRouteFromHash() {
    const raw = window.location.hash.replace(/^#/, "").trim().toLowerCase();
    return VALID_ROUTES.includes(raw) ? raw : "home";
  }

  function renderRoute(route) {
    views.forEach((view) => {
      const isMatch = view.dataset.view === route;
      view.hidden = !isMatch;
      view.classList.toggle("is-active", isMatch);
    });

    navLinks.forEach((link) => {
      if (link.classList.contains("nav-link") || link.classList.contains("mobile-nav-link")) {
        link.classList.toggle("is-active", link.dataset.route === route);
      }
    });

    if (mobileNav && !mobileNav.hidden) {
      mobileNav.hidden = true;
      if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    }

    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", function () {
    renderRoute(getRouteFromHash());
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
      const targetRoute = link.dataset.route;
      if (!targetRoute || !VALID_ROUTES.includes(targetRoute)) return;
      event.preventDefault();
      if (window.location.hash !== "#" + targetRoute) {
        window.location.hash = targetRoute;
      } else {
        renderRoute(targetRoute);
      }
    });
  });

  if (menuToggle && mobileNav) {
    function closeMobileNav() {
      if (!mobileNav.hidden) {
        mobileNav.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      }
    }

    menuToggle.addEventListener("click", function (event) {
      event.stopPropagation();
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    document.addEventListener("click", function (event) {
      if (!mobileNav.hidden && !mobileNav.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMobileNav();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMobileNav();
      }
    });
  }

  /* ---------- Portfolio Filter ---------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const category = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));

      portfolioItems.forEach((item) => {
        const show = category === "all" || item.dataset.category === category;
        item.hidden = !show;
      });
    });
  });

  /* ---------- Contact Form Handling ---------- */
  const consultationForm = document.getElementById("consultationForm");
  const formFeedback = document.getElementById("formFeedback");

  if (consultationForm && formFeedback) {
    consultationForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("clientName").value.trim();
      const phone = document.getElementById("clientPhone").value.trim();
      const location = document.getElementById("clientLocation").value.trim();

      if (!name || !phone || !location) {
        formFeedback.hidden = false;
        formFeedback.className = "form-feedback is-error";
        formFeedback.textContent = "Please fill in your name, phone number, and Chennai locality to request a consultation.";
        return;
      }

      formFeedback.hidden = false;
      formFeedback.className = "form-feedback is-success";
      formFeedback.textContent =
        "Thank you, " + name + ". Your consultation request for " + location +
        " has been recorded. Our Kovilambakkam team will call " + phone + " shortly, or you can reach us directly at +91 91766 75500.";

      consultationForm.reset();
    });
  }

  /* ---------- Initialize ---------- */
  renderRoute(getRouteFromHash());
})();

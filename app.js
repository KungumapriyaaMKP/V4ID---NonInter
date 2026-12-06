(function () {
  "use strict";

  const VALID_ROUTES = ["home", "services", "portfolio", "estimator", "contact"];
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

  /* ---------- Interior Budget Cost Guide ---------- */
  const estimatorForm = document.getElementById("estimatorForm");
  const estimateOutput = document.getElementById("estimateOutput");
  const estimateTimeline = document.getElementById("estimateTimeline");
  const estimateBreakdown = document.getElementById("estimateBreakdown");
  const bookEstimateBtn = document.getElementById("bookEstimateBtn");

  const PROPERTY_LABELS = {
    "2bhk": "2 BHK Apartment",
    "3bhk": "3 BHK Apartment",
    villa: "Independent House / Villa",
    office: "Commercial Office / Showroom"
  };

  const PROPERTY_MULTIPLIER = {
    "2bhk": 0.8,
    "3bhk": 1.0,
    villa: 1.55,
    office: 1.25
  };

  const TIER_LABELS = {
    essential: "Essential",
    signature: "Signature",
    luxury: "Luxury"
  };

  const TIER_MULTIPLIER = {
    essential: 0.82,
    signature: 1.0,
    luxury: 1.38
  };

  const SCOPE_BASE_LAKHS = {
    kitchen: { label: "Modular Kitchen", min: 2.1, max: 2.8 },
    wardrobes: { label: "Wardrobes & Lofts", min: 2.5, max: 3.3 },
    living: { label: "Living & TV Unit", min: 1.6, max: 2.2 },
    ceiling: { label: "False Ceiling & Lights", min: 1.2, max: 1.7 },
    painting: { label: "Painting & Civil Work", min: 0.9, max: 1.4 },
    pooja: { label: "Pooja & Crockery Unit", min: 0.8, max: 1.2 }
  };

  let latestEstimateSummary = "";

  function updateEstimate() {
    if (!estimatorForm || !estimateOutput) return;

    const property = document.getElementById("estProperty").value;
    const tier = document.getElementById("estTier").value;
    const checked = Array.from(estimatorForm.querySelectorAll('input[name="scope"]:checked')).map(
      (input) => input.value
    );

    if (checked.length === 0) {
      estimateOutput.textContent = "Select scope items";
      estimateTimeline.textContent = "Choose at least one work item to calculate.";
      estimateBreakdown.innerHTML =
        "<li>Property: " + PROPERTY_LABELS[property] + "</li>" +
        "<li>Finish Tier: " + TIER_LABELS[tier] + "</li>" +
        "<li>Included: None selected</li>";
      latestEstimateSummary = "";
      return;
    }

    const factor = PROPERTY_MULTIPLIER[property] * TIER_MULTIPLIER[tier];
    let minTotal = 0;
    let maxTotal = 0;
    const labels = [];

    checked.forEach((key) => {
      const item = SCOPE_BASE_LAKHS[key];
      if (!item) return;
      minTotal += item.min * factor;
      maxTotal += item.max * factor;
      labels.push(item.label);
    });

    const minStr = minTotal.toFixed(1);
    const maxStr = maxTotal.toFixed(1);
    const daysMin = Math.max(25, Math.round(20 + checked.length * 8 * PROPERTY_MULTIPLIER[property]));
    const daysMax = daysMin + 15;

    estimateOutput.textContent = "₹" + minStr + "L – ₹" + maxStr + "L";
    estimateTimeline.textContent = "Estimated execution timeline: " + daysMin + " – " + daysMax + " days";

    estimateBreakdown.innerHTML =
      "<li>Property: " + PROPERTY_LABELS[property] + "</li>" +
      "<li>Finish Tier: " + TIER_LABELS[tier] + "</li>" +
      "<li>Included: " + labels.join(", ") + "</li>";

    latestEstimateSummary =
      "Indicative Estimate: ₹" + minStr + "L – ₹" + maxStr + "L (" +
      PROPERTY_LABELS[property] + ", " + TIER_LABELS[tier] + " tier; Scope: " + labels.join(", ") + ")";
  }

  if (estimatorForm) {
    estimatorForm.addEventListener("change", updateEstimate);
    updateEstimate();
  }

  if (bookEstimateBtn) {
    bookEstimateBtn.addEventListener("click", function () {
      const notesField = document.getElementById("clientNotes");
      if (notesField && latestEstimateSummary) {
        notesField.value = latestEstimateSummary + "\nPreferred visit date: ";
      }
    });
  }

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

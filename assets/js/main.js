      // Year
      document.getElementById("year").textContent = new Date().getFullYear();

      // Modal openers
      const modal = document.getElementById("auditModal");
      const openers = [
        "openAuditTop",
        "openAuditHero",
        "openAuditWhat",
        "openAuditShowcase",
        "openAuditOffer",
        "openAuditBottom",
        "openAuditFooter",
        "openAuditMobile",
      ]
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      function openModal() {
        modal.setAttribute("aria-hidden", "false");
        modal.classList.add("is-open");
      }
      function closeModal() {
        modal.setAttribute("aria-hidden", "true");
        modal.classList.remove("is-open");
      }

      openers.forEach((btn) => btn.addEventListener("click", openModal));
      modal.addEventListener("click", (e) => {
        if (e.target?.dataset?.close) closeModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
      });

      // /assets/js/main.js

(() => {
  const toggle = document.querySelector(".nav-toggle");
  const mobileNav = document.querySelector(".mobile-nav");

  if (!toggle || !mobileNav) return;

  // Ensure closed on load
  toggle.setAttribute("aria-expanded", "false");
  mobileNav.classList.remove("is-open");
  mobileNav.hidden = true;

  const openMobile = () => {
    // Make it measurable so CSS can animate
    mobileNav.hidden = false;

    // Next paint → add class so transition triggers
    requestAnimationFrame(() => {
      mobileNav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
    });
  };

  const closeMobile = () => {
    mobileNav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");

    // After animation finishes, truly hide it
    const onDone = (e) => {
      if (e.propertyName !== "max-height") return;
      mobileNav.hidden = true;
      mobileNav.removeEventListener("transitionend", onDone);
    };

    mobileNav.addEventListener("transitionend", onDone);
  };

  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

  toggle.addEventListener("click", () => {
    isOpen() ? closeMobile() : openMobile();
  });

  // Close when tapping a link
  mobileNav.addEventListener("click", (e) => {
    const target = e.target;
    if (target && target.tagName === "A") closeMobile();
  });

  // Escape closes
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) closeMobile();
  });

  // If resizing up to desktop, force-close
  window.addEventListener("resize", () => {
    if (window.innerWidth > 720 && isOpen()) closeMobile();
  });
})();
const setMobileOpenState = (open) => {
  if (!toggle || !mobileNav) return;

  toggle.setAttribute("aria-expanded", open ? "true" : "false");
  toggle.classList.toggle("is-open", open);

  if (open) {
    // Prevent layout shift when scrollbar disappears
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.setProperty(
      "--scrollbar-comp",
      `${scrollbarWidth}px`
    );
    document.body.classList.add("no-scroll");

    mobileNav.hidden = false;
    requestAnimationFrame(() => {
      mobileNav.classList.add("is-open");
    });
  } else {
    mobileNav.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    document.body.style.removeProperty("--scrollbar-comp");

    const onDone = (e) => {
      if (e.propertyName !== "max-height") return;
      mobileNav.hidden = true;
      mobileNav.removeEventListener("transitionend", onDone);
    };

    mobileNav.addEventListener("transitionend", onDone);
  }
};

/* global document, IntersectionObserver, requestAnimationFrame */

/* ============================================================
   Be Ar Pneus · interactions
   ============================================================ */

(function () {
  "use strict";

  // Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Reveal on scroll with optional stagger via data-delay
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = parseInt(entry.target.dataset.delay || "0", 10);
            window.setTimeout(() => {
              entry.target.classList.add("is-visible");
            }, delay);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Smooth scroll offset for sticky topbar
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  // Hide floating call button when CTA-final is on screen (avoid overlap)
  const floatingCall = document.querySelector(".floating-call");
  const ctaFinal = document.querySelector(".cta-final");
  if (floatingCall && ctaFinal && "IntersectionObserver" in window) {
    const ioCta = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            floatingCall.style.opacity = "0";
            floatingCall.style.pointerEvents = "none";
          } else {
            floatingCall.style.opacity = "";
            floatingCall.style.pointerEvents = "";
          }
        });
      },
      { threshold: 0.3 }
    );
    ioCta.observe(ctaFinal);
  }
})();

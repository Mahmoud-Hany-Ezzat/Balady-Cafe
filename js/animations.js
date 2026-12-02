"use strict";

/* =========================================================
   SCROLL REVEAL
   Every [data-reveal] element fades/slides in the first time it
   enters the viewport, then stays put. An optional
   [data-reveal-delay="150"] (ms) staggers groups of elements.
   ========================================================= */

const revealItems = document.querySelectorAll("[data-reveal]");

if (revealItems.length && "IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const delay = entry.target.dataset.revealDelay;

            if (delay) {
                entry.target.style.transitionDelay = `${delay}ms`;
            }

            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -30px 0px"
    });

    revealItems.forEach((item) => revealObserver.observe(item));
} else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
}

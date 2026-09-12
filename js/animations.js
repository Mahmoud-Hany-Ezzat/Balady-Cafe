"use strict";

/* =========================================================
   SCROLL PROGRESS BAR
   A thin bar under the header that fills left-to-right as the
   page is scrolled, giving continuous feedback while scrolling
   (rather than the one-shot reveals below).
   ========================================================= */

const progressBar = document.getElementById("scroll-progress");

function updateScrollProgress() {
    if (!progressBar) return;

    const scrollTop = window.scrollY;
    const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

    progressBar.style.transform = `scaleX(${progress})`;
}

if (progressBar) {
    let ticking = false;

    window.addEventListener("scroll", () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateScrollProgress();
                ticking = false;
            });

            ticking = true;
        }
    }, { passive: true });

    window.addEventListener("resize", updateScrollProgress);

    updateScrollProgress();
}


/* =========================================================
   SCROLL REVEAL
   Every [data-reveal] element fades/slides in the first time it
   enters the viewport, then stays put — this now covers every
   section (story, experience, menu, visit, social), not just the
   hero. An optional [data-reveal-delay="150"] (ms) staggers
   groups of elements, e.g. the three experience cards.
   ========================================================= */

const revealItems = document.querySelectorAll("[data-reveal]");

if (revealItems.length) {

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
        threshold: 0.18,
        rootMargin: "0px 0px -30px 0px"
    });

    revealItems.forEach((item) => revealObserver.observe(item));
}

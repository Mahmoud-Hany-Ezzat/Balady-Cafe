"use strict";

const header = document.getElementById("site-header");
const menuButton = document.getElementById("menu-button");
const mobileNav = document.getElementById("mobile-nav");
const heroVideo = document.querySelector(".hero-video");
const revealItems = document.querySelectorAll("[data-reveal]");


/* =========================================================
   HEADER SCROLL
   ========================================================= */

function updateHeader() {
    if (!header) return;

    header.classList.toggle(
        "scrolled",
        window.scrollY > 35
    );
}

window.addEventListener(
    "scroll",
    updateHeader,
    { passive: true }
);

updateHeader();


/* =========================================================
   VIDEO
   ========================================================= */

if (heroVideo) {

    heroVideo.play().catch(() => {
        // Poster/frame stays visible if autoplay is blocked.
    });

}


/* =========================================================
   MOBILE MENU
   ========================================================= */

function setMenuState(isOpen) {
    if (!menuButton || !mobileNav) return;

    menuButton.setAttribute("aria-expanded", String(isOpen));
    mobileNav.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    header?.classList.toggle("menu-active", isOpen);
}

if (menuButton) {
    menuButton.addEventListener("click", () => {
        const expanded = menuButton.getAttribute("aria-expanded") === "true";
        setMenuState(!expanded);
    });
}

if (mobileNav) {
    mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuState(false));
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        setMenuState(false);
    }
});


/* =========================================================
   SCROLL REVEAL
   ========================================================= */

if (revealItems.length) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.18,
        rootMargin: "0px 0px -30px 0px"
    });

    revealItems.forEach((item) => revealObserver.observe(item));
}

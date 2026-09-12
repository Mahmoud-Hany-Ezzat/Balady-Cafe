"use strict";

const header = document.getElementById("site-header");
const menuButton = document.getElementById("menu-button");
const mobileNav = document.getElementById("mobile-nav");
const lazyVideos = document.querySelectorAll("video[data-lazy]");
const currentYear = document.getElementById("current-year");
const mapContainer = document.getElementById("visit-map");
const mapLoadButton = document.getElementById("visit-map-load");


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

/*
 * Both background videos ship with `preload="none"` and no `src` on their
 * <source> (it lives in `data-src`). Nothing is downloaded until this code
 * decides it's worth it, and only for the video that's actually on screen:
 *  - Respects prefers-reduced-motion and Data Saver / slow connections —
 *    in either case the poster image is the final experience, zero video
 *    bytes are ever requested.
 *  - Otherwise, an IntersectionObserver fetches + plays a video only once
 *    it's about to enter the viewport, and pauses (without re-fetching)
 *    the moment it scrolls out, so an off-screen video never burns battery
 *    or bandwidth.
 *  - Playback also pauses whenever the tab is hidden.
 */
if (lazyVideos.length) {

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const connection =
        navigator.connection ||
        navigator.webkitConnection ||
        navigator.mozConnection;

    const isSlowConnection = Boolean(
        connection &&
        (connection.saveData ||
            /^(slow-2g|2g)$/.test(connection.effectiveType || ""))
    );

    if (!prefersReducedMotion && !isSlowConnection) {

        const visibleVideos = new Set();

        function loadVideoSource(video) {
            if (video.dataset.loaded) return;

            const source = video.querySelector("source[data-src]");

            if (source) {
                source.src = source.dataset.src;
                video.load();
            }

            video.dataset.loaded = "true";
        }

        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                const video = entry.target;

                if (entry.isIntersecting) {
                    visibleVideos.add(video);
                    loadVideoSource(video);

                    video.play().catch(() => {
                        // Poster stays visible if autoplay is blocked.
                    });
                } else {
                    visibleVideos.delete(video);
                    video.pause();
                }
            });
        }, {
            threshold: 0.25,
            rootMargin: "200px 0px"
        });

        lazyVideos.forEach((video) => videoObserver.observe(video));

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                visibleVideos.forEach((video) => video.pause());
            } else {
                visibleVideos.forEach((video) => {
                    video.play().catch(() => {});
                });
            }
        });
    }
    // Reduced motion / Save-Data: leave every video on its poster frame.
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
   FOOTER YEAR
   ========================================================= */

if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
}


/* =========================================================
   MAPS EMBED (click-to-load)
   ========================================================= */

/*
 * The Maps embed ships its own JS payload the moment the iframe exists in
 * the DOM, whether or not anyone scrolls to it or interacts with it. Since
 * it's below the fold and not needed for the page to be useful, it's only
 * created on demand: a plain button sits in its place until clicked.
 */
if (mapContainer && mapLoadButton) {
    mapLoadButton.addEventListener("click", () => {
        const iframe = document.createElement("iframe");

        iframe.src =
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3526.627739130982!2d34.30279780000001!3d27.882703499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1453492c233a1301%3A0x772f29b98a10455e!2z2YLZh9mI2Ycg2KjZhNiv2Yo!5e0!3m2!1sen!2seg!4v1787737317384!5m2!1sen!2seg";
        iframe.title = "Balady Cafe location in Sharm El Sheikh";
        iframe.loading = "lazy";
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = "strict-origin-when-cross-origin";

        mapContainer.replaceChildren(iframe);
    });
}

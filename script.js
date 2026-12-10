"use strict";

const year = document.querySelector("#year");
year.textContent = new Date().getFullYear();

const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#primary-navigation");
const desktop = window.matchMedia("(min-width: 46rem)");

function setMenuOpen(open) {
    nav.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

navToggle.addEventListener("click", () => {
    setMenuOpen(navToggle.getAttribute("aria-expanded") === "false");
});

document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !navToggle.contains(event.target)) {
        setMenuOpen(false);
    }
});

nav.addEventListener("click", (event) => {
    const link = event.target.closest(".nav-link");
    if (link && !desktop.matches) {
        const section = document.querySelector(link.hash);
        setMenuOpen(false);
        section.focus({ preventScroll: true });
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenuOpen(false);
        navToggle.focus();
    }
});

desktop.addEventListener("change", () => setMenuOpen(false));
document.documentElement.classList.add("js");

"use strict";

const year = document.querySelector("#year");
year.textContent = new Date().getFullYear();

const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#primary-navigation");
const desktop = window.matchMedia("(min-width: 56rem)");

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

const theme = document.querySelector(".theme");
function applyTheme(mode) {
    document.documentElement.dataset.theme = mode;
    theme.setAttribute("aria-label", mode === "light" ? "Switch to dark theme" : "Switch to light theme");
    document.querySelector('meta[name="theme-color"]').content = mode === "light" ? "#ffffff" : "#090f14";
}
applyTheme(document.documentElement.dataset.theme || "dark");
theme.addEventListener("click", () => {
    const mode = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(mode);
    try { localStorage.setItem("theme", mode); } catch {}
});

const links = [...nav.querySelectorAll("a")];
const sections = links.map(link => document.querySelector(link.hash));
function highlightSection() {
    const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const active = atBottom ? sections.length - 1 : sections.findLastIndex(section =>
        section.getBoundingClientRect().top <= Math.max(96, innerHeight * 0.28));
    links.forEach((link, i) => {
        if (i === active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
    });
}
highlightSection();
window.addEventListener("scroll", highlightSection, { passive: true });
window.addEventListener("resize", highlightSection);

const copy = document.querySelector(".copy");
copy.addEventListener("click", async () => {
    const address = document.querySelector(".contact-address");
    const label = copy.querySelector("span");
    try {
        await navigator.clipboard.writeText(address.textContent);
        label.textContent = "Copied!";
    } catch {
        window.getSelection().selectAllChildren(address);
        label.textContent = "Email selected";
    }
    setTimeout(() => label.textContent = "Copy email", 2500);
});

const example = document.querySelector(".example");
example.addEventListener("click", () => {
    const details = example.closest("article").querySelector("details");
    details.open = true;
    const request = details.querySelector("pre");
    request.tabIndex = -1;
    request.focus();
    request.scrollIntoView({ block: "center" });
});

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("reveal");
            observer.unobserve(entry.target);
        }
    });
    document.querySelectorAll(".section:not(.hero) > .container").forEach(item => observer.observe(item));
}

// Keep the visible chips on one line and preserve access to every technology.
if ("ResizeObserver" in window && "showPopover" in HTMLElement.prototype) {
    document.querySelectorAll(".project-tags").forEach(row => {
        const tags = [...row.children];
        const extra = document.createElement("div");
        extra.id = row.closest("article").id + "-tags";
        extra.className = "tag-popover";
        extra.popover = "auto";
        const more = document.createElement("button");
        more.className = "more-tags";
        more.popoverTargetElement = extra;
        const count = document.createElement("span");
        more.append(count);
        row.append(more, extra);
        row.classList.add("compact");

        let lastWidth;
        new ResizeObserver(([entry]) => {
            const width = entry.contentRect.width;
            if (width === lastWidth) return;
            lastWidth = width;
            extra.hidePopover();
            more.hidden = true;
            row.prepend(...tags);
            let visible = tags.length;
            while (visible > 4 || (visible && row.scrollWidth > row.clientWidth)) {
                extra.prepend(tags[--visible]);
                more.hidden = false;
                count.textContent = "+" + (tags.length - visible);
                more.setAttribute("aria-label", "Show " + (tags.length - visible) + " more technologies");
            }
        }).observe(row);
    });
}

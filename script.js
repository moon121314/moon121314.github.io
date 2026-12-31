"use strict";

function initializeFeature(name, initialize) {
    try {
        initialize();
    } catch (error) {
        console.error(`[portfolio] ${name} initialization failed.`, error);
    }
}

function findLastMatchingIndex(items, predicate) {
    for (let index = items.length - 1; index >= 0; index--) {
        if (predicate(items[index], index, items)) return index;
    }
    return -1;
}

initializeFeature("footer year", () => {
    const year = document.querySelector("#year");
    if (!year) throw new Error("The footer year element was not found.");
    year.textContent = new Date().getFullYear();
});

initializeFeature("mobile navigation", () => {
    const navToggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector("#primary-navigation");
    if (!navToggle || !nav) throw new Error("The navigation controls were not found.");

    let desktopQuery = null;
    try {
        if (typeof window.matchMedia === "function") {
            desktopQuery = window.matchMedia("(min-width: 56rem)");
        }
    } catch (error) {
        console.warn("[portfolio] Media query detection failed; using viewport width for navigation.", error);
    }
    const isDesktop = () => desktopQuery ? desktopQuery.matches : window.innerWidth >= 896;
    const setMenuOpen = open => {
        nav.classList.toggle("open", open);
        navToggle.setAttribute("aria-expanded", String(open));
        navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    };

    navToggle.addEventListener("click", () => {
        setMenuOpen(navToggle.getAttribute("aria-expanded") === "false");
    });

    document.addEventListener("click", event => {
        if (!nav.contains(event.target) && !navToggle.contains(event.target)) setMenuOpen(false);
    });

    nav.addEventListener("click", event => {
        const link = event.target.closest(".nav-link");
        if (!link || isDesktop()) return;
        const section = document.querySelector(link.hash);
        setMenuOpen(false);
        if (!section) return;
        try {
            section.focus({ preventScroll: true });
        } catch (error) {
            console.warn("[portfolio] Focus options are unavailable; using standard focus.", error);
            try {
                section.focus();
            } catch (focusError) {
                console.error("[portfolio] Could not move focus to the selected section.", focusError);
            }
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && nav.classList.contains("open")) {
            setMenuOpen(false);
            navToggle.focus();
        }
    });

    if (desktopQuery) {
        const closeOnBreakpointChange = () => setMenuOpen(false);
        if (typeof desktopQuery.addEventListener === "function") {
            desktopQuery.addEventListener("change", closeOnBreakpointChange);
        } else if (typeof desktopQuery.addListener === "function") {
            desktopQuery.addListener(closeOnBreakpointChange);
        } else {
            window.addEventListener("resize", closeOnBreakpointChange);
        }
    } else {
        window.addEventListener("resize", () => {
            if (isDesktop()) setMenuOpen(false);
        });
    }

    // Hide the mobile menu behind its toggle only after the menu handlers exist.
    document.documentElement.classList.add("js");
});

initializeFeature("theme toggle", () => {
    const theme = document.querySelector(".theme");
    if (!theme) throw new Error("The theme toggle was not found.");
    const themeColor = document.querySelector('meta[name="theme-color"]');

    function applyTheme(mode) {
        document.documentElement.dataset.theme = mode;
        theme.setAttribute("aria-label", mode === "light" ? "Switch to dark theme" : "Switch to light theme");
        if (themeColor) themeColor.content = mode === "light" ? "#ffffff" : "#090f14";
    }

    applyTheme(document.documentElement.dataset.theme || "dark");
    theme.addEventListener("click", () => {
        const mode = document.documentElement.dataset.theme === "light" ? "dark" : "light";
        applyTheme(mode);
        try {
            window.localStorage.setItem("theme", mode);
        } catch (error) {
            console.warn("[portfolio] Theme changed for this visit, but the preference could not be saved.", error);
        }
    });
});

initializeFeature("active navigation highlighting", () => {
    const nav = document.querySelector("#primary-navigation");
    if (!nav) throw new Error("The primary navigation was not found.");
    const links = [...nav.querySelectorAll("a")];
    const sections = links.map(link => document.querySelector(link.hash));

    function highlightSection() {
        const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        const active = atBottom ? sections.length - 1 : findLastMatchingIndex(sections, section =>
            section && section.getBoundingClientRect().top <= Math.max(96, window.innerHeight * 0.28));
        links.forEach((link, index) => {
            if (index === active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
        });
    }

    highlightSection();
    window.addEventListener("scroll", highlightSection, { passive: true });
    window.addEventListener("resize", highlightSection);
});

initializeFeature("email copying", () => {
    const copy = document.querySelector(".copy");
    const address = document.querySelector(".contact-address");
    if (!copy || !address) throw new Error("The email copy controls were not found.");
    const label = copy.querySelector("span");
    if (!label) throw new Error("The email copy status label was not found.");

    copy.addEventListener("click", async () => {
        try {
            if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
                throw new Error("Clipboard access is unavailable in this browser or context.");
            }
            await navigator.clipboard.writeText(address.textContent);
            label.textContent = "Copied!";
        } catch (clipboardError) {
            console.warn("[portfolio] Clipboard copy failed; selecting the email for manual copying.", clipboardError);
            try {
                const selection = window.getSelection();
                if (!selection) throw new Error("Text selection is unavailable.");
                selection.selectAllChildren(address);
                label.textContent = "Email selected";
            } catch (selectionError) {
                label.textContent = "Copy unavailable";
                console.error("[portfolio] Could not copy or select the email address.", selectionError);
            }
        }
        setTimeout(() => { label.textContent = "Copy email"; }, 2500);
    });
});

initializeFeature("project examples", () => {
    const example = document.querySelector(".example");
    if (!example) throw new Error("The project example button was not found.");
    example.addEventListener("click", () => {
        const article = example.closest("article");
        const details = article && article.querySelector("details");
        const request = details && details.querySelector("pre");
        if (!details || !request) {
            console.error("[portfolio] The project example details or request were not found.");
            return;
        }
        details.open = true;
        request.tabIndex = -1;
        request.focus();
        request.scrollIntoView({ block: "center" });
    });
});

initializeFeature("scroll reveal animations", () => {
    if (typeof window.IntersectionObserver !== "function") return;
    const observer = new window.IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("reveal");
            observer.unobserve(entry.target);
        }
    });
    document.querySelectorAll(".section:not(.hero) > .container").forEach(item => observer.observe(item));
});

// Keep the visible chips on one line and preserve access to every technology.
initializeFeature("project tag interactions", () => {
    if (typeof window.ResizeObserver !== "function" ||
        typeof HTMLElement === "undefined" ||
        typeof HTMLElement.prototype.showPopover !== "function") return;

    document.querySelectorAll(".project-tags").forEach(row => {
        const article = row.closest("article");
        const featureName = `project tags for ${article ? article.id : "unnamed project"}`;
        initializeFeature(featureName, () => {
            if (!article) throw new Error("The project card was not found.");
            const tags = [...row.children];
            const extra = document.createElement("div");
            extra.id = `${article.id}-tags`;
            extra.className = "tag-popover";
            extra.popover = "auto";
            const more = document.createElement("button");
            more.className = "more-tags";
            const count = document.createElement("span");
            more.append(count);
            more.setAttribute("aria-label", "Show more technologies");
            more.addEventListener("click", () => {
                if (extra.matches(":popover-open")) extra.hidePopover();
                else extra.showPopover();
            });
            row.append(more, extra);
            row.classList.add("compact");

            let lastWidth;
            new window.ResizeObserver(([entry]) => {
                try {
                    const width = entry.contentRect.width;
                    if (width === lastWidth) return;
                    lastWidth = width;
                    if (extra.matches(":popover-open")) extra.hidePopover();
                    more.hidden = true;
                    row.prepend(...tags);
                    let visible = tags.length;
                    while (visible > 4 || (visible && row.scrollWidth > row.clientWidth)) {
                        extra.prepend(tags[--visible]);
                        more.hidden = false;
                        count.textContent = `+${tags.length - visible}`;
                        more.setAttribute("aria-label", `Show ${tags.length - visible} more technologies`);
                    }
                } catch (error) {
                    console.error(`[portfolio] ${featureName} could not be updated after resize.`, error);
                }
            }).observe(row);
        });
    });
});

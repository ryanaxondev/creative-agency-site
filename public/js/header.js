// ==========================================================
// HEADER SCRIPT
// (Navigation Toggle, Scroll Behavior, Theme Management)
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header");
    const menuToggle = document.querySelector(".menu-toggle");
    const navWrapper = document.querySelector(".nav-links-wrapper");
    const themeToggle = document.querySelector(".theme-toggle");
    const body = document.body;

    if (!header) return;

    // ==========================================================
    // Mobile Navigation Toggle
    // ==========================================================
    if (menuToggle && navWrapper) {
        menuToggle.addEventListener("click", () => {
            const isOpen = header.classList.toggle("nav-open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));

            // Sync body class for styling and scroll lock
            body.classList.toggle("menu-open", isOpen);

            // Lock/unlock page scroll when menu is open
            body.style.overflow = isOpen ? "hidden" : "";
        });

        // Close menu when any nav link is clicked
        navWrapper.querySelectorAll(".nav-link").forEach((link) => {
            link.addEventListener("click", () => {
                header.classList.remove("nav-open");
                menuToggle.setAttribute("aria-expanded", "false");
                body.classList.remove("menu-open");
                body.style.overflow = "";
            });
        });

        // Close menu when clicking outside the nav
        document.addEventListener("click", (e) => {
            if (
                header.classList.contains("nav-open") &&
                !navWrapper.contains(e.target) &&
                !menuToggle.contains(e.target)
            ) {
                header.classList.remove("nav-open");
                menuToggle.setAttribute("aria-expanded", "false");
                body.classList.remove("menu-open");
                body.style.overflow = "";
            }
        });

        // Automatically close mobile menu on desktop resize
        window.addEventListener("resize", () => {
            if (window.innerWidth > 992 && header.classList.contains("nav-open")) {
                header.classList.remove("nav-open");
                menuToggle.setAttribute("aria-expanded", "false");
                body.classList.remove("menu-open");
                body.style.overflow = "";
            }
        });
    }

    // ==========================================================
    // Header Scroll Behavior
    // (Add shadow or style change after scrolling)
    // ==========================================================
    let lastScrollY = 0;
    function handleHeaderScroll() {
        const currentY = window.scrollY;
        if (currentY > 50 && lastScrollY <= 50) {
            header.classList.add("scrolled");
        } else if (currentY <= 50 && lastScrollY > 50) {
            header.classList.remove("scrolled");
        }
        lastScrollY = currentY;
    }

    window.addEventListener("scroll", handleHeaderScroll, { passive: true });
    handleHeaderScroll();

    // ==========================================================
    // Theme Toggle (Light / Dark)
    // ==========================================================
    const THEME_KEY = "theme";

    /**
     * Apply dark or light theme and update UI state.
     * @param {boolean} isDark - True for dark mode, false for light mode.
     */
    function applyTheme(isDark) {
        const theme = isDark ? "dark" : "light";
        body.classList.toggle("dark-mode", isDark);

        if (themeToggle) {
            themeToggle.setAttribute(
                "aria-label",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );
            themeToggle.setAttribute("aria-pressed", String(isDark));
        }

        try {
            localStorage.setItem(THEME_KEY, theme);
        } catch (err) {
            console.warn("Could not access localStorage:", err);
        }
    }

    // Initialize theme from localStorage or system preference
    const savedTheme = (() => {
        try {
            return localStorage.getItem(THEME_KEY);
        } catch {
            return null;
        }
    })();

    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
    const startDark = savedTheme ? savedTheme === "dark" : prefersDark;
    applyTheme(startDark);

    // Listen for manual theme toggle
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const isDarkNow = body.classList.contains("dark-mode");
            applyTheme(!isDarkNow);
        });
    }

    // Sync with system-level theme preference (if not manually overridden)
    if (window.matchMedia) {
        window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
            const stored = localStorage.getItem(THEME_KEY);
            if (!stored) applyTheme(e.matches);
        });
    }
});

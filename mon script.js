const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
const homeMenu = document.querySelector(".home-menu-toggle");
const homeNav = document.querySelector(".home-nav-links");
const homeTicker = document.querySelector(".home-ticker");

if (menu && nav) {
    menu.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("active");
        menu.setAttribute("aria-expanded", String(isOpen));
        menu.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("active");
            menu.setAttribute("aria-expanded", "false");
            menu.setAttribute("aria-label", "Ouvrir le menu");
        });
    });
}

if (homeMenu && homeNav) {
    homeMenu.addEventListener("click", () => {
        const isOpen = homeNav.classList.toggle("active");
        homeMenu.classList.toggle("active", isOpen);
        homeMenu.setAttribute("aria-expanded", String(isOpen));
        homeMenu.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
    });

    homeNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            homeNav.classList.remove("active");
            homeMenu.classList.remove("active");
            homeMenu.setAttribute("aria-expanded", "false");
            homeMenu.setAttribute("aria-label", "Ouvrir le menu");
        });
    });
}

if (homeTicker) {
    const dismissTicker = () => homeTicker.classList.add("is-hidden");

    homeTicker.addEventListener("click", dismissTicker);
    homeTicker.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            dismissTicker();
        }
    });
}
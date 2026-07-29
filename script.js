// ==========================
// SELECT ELEMENTS
// ==========================

const openMenu = document.querySelector(".open-menu");
const closeMenu = document.querySelector(".close-menu");
const mobileMenu = document.querySelector(".mobile-ul");
const overlay = document.querySelector(".overlay");

const desktopDropdowns = document.querySelectorAll(".nav-link.dropdown");
const mobileDropdowns = document.querySelectorAll(".mobile-dropdown");

// ==========================
// MOBILE MENU
// ==========================

function openNavigation() {
    mobileMenu.classList.add("active");
    overlay.classList.add("active");

    openMenu.classList.add("hidden");
    closeMenu.classList.remove("hidden");
    closeMenu.classList.add("active");
}

function closeNavigation() {
    mobileMenu.classList.remove("active");
    overlay.classList.remove("active");

    closeMenu.classList.remove("active");
    closeMenu.classList.add("hidden");

    openMenu.classList.remove("hidden");
}

openMenu.addEventListener("click", openNavigation);
closeMenu.addEventListener("click", closeNavigation);
overlay.addEventListener("click", closeNavigation);

// ==========================
// DESKTOP DROPDOWN
// ==========================

desktopDropdowns.forEach((item) => {

    const button = item.querySelector(".dropbtn");
    const menu = item.querySelector(".dropdown-list");
    const arrow = button.querySelector("img");

    button.addEventListener("click", (e) => {

        e.preventDefault();

        const isOpen = item.classList.contains("link-open");

        desktopDropdowns.forEach((dropdown) => {

            dropdown.classList.remove("link-open");

            const list = dropdown.querySelector(".dropdown-list");
            list.classList.remove("show");

            const img = dropdown.querySelector(".dropbtn img");
            img.src = "./assets/images/icon-arrow-down.svg";

        });

        if (!isOpen) {

            item.classList.add("link-open");
            menu.classList.add("show");
            arrow.src = "./assets/images/icon-arrow-up.svg";

        }

    });

});

// ==========================
// MOBILE DROPDOWN
// ==========================

mobileDropdowns.forEach((item) => {

    const button = item.querySelector(".mobile-dropbtn");
    const menu = item.querySelector(".mobile-dropdown-content");
    const arrow = button.querySelector("img");

    button.addEventListener("click", () => {

        const isOpen = menu.classList.contains("show");

        mobileDropdowns.forEach((dropdown) => {

            dropdown
                .querySelector(".mobile-dropdown-content")
                .classList.remove("show");

            dropdown
                .querySelector(".mobile-dropbtn img")
                .src = "./assets/images/icon-arrow-down.svg";

        });

        if (!isOpen) {

            menu.classList.add("show");
            arrow.src = "./assets/images/icon-arrow-up.svg";

        }

    });

});

// ==========================
// CLICK OUTSIDE
// ==========================

document.addEventListener("click", (e) => {

    if (!e.target.closest(".dropdown")) {

        desktopDropdowns.forEach((dropdown) => {

            dropdown.classList.remove("link-open");

            dropdown
                .querySelector(".dropdown-list")
                .classList.remove("show");

            dropdown
                .querySelector(".dropbtn img")
                .src = "./assets/images/icon-arrow-down.svg";

        });

    }

});

// ==========================
// ESC KEY
// ==========================

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        closeNavigation();

        desktopDropdowns.forEach((dropdown) => {

            dropdown.classList.remove("link-open");

            dropdown
                .querySelector(".dropdown-list")
                .classList.remove("show");

            dropdown
                .querySelector(".dropbtn img")
                .src = "./assets/images/icon-arrow-down.svg";

        });

        mobileDropdowns.forEach((dropdown) => {

            dropdown
                .querySelector(".mobile-dropdown-content")
                .classList.remove("show");

            dropdown
                .querySelector(".mobile-dropbtn img")
                .src = "./assets/images/icon-arrow-down.svg";

        });

    }

});

// ==========================
// WINDOW RESIZE
// ==========================

window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {
        closeNavigation();
    }

});

// ==========================
// INITIAL STATE
// ==========================

closeNavigation();